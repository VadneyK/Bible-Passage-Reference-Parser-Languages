import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/num.js";

describe("Localized book Rev (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (num)", () => {
		assert.equal(p.parse("Fakahā 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Fkhā 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (num)", () => {
		const samples = [
			"Fakahā 1:1",
			"Fkhā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (num)", () => {
		assert.equal(p.parse("Mātiu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Māt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (num)", () => {
		const samples = [
			"Mātiu 1:1",
			"Māt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (num)", () => {
		assert.equal(p.parse("Ma'ake 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (num)", () => {
		const samples = [
			"Ma'ake 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (num)", () => {
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (num)", () => {
		const samples = [
			"Luke 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (num)", () => {
		assert.equal(p.parse("1 Sione 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Sio 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Sione 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Sio 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (num)", () => {
		const samples = [
			"1 Sione 1:1",
			"1 Sio 1:1",
			"1. Sione 1:1",
			"1. Sio 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (num)", () => {
		assert.equal(p.parse("2 Sione 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Sio 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Sione 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Sio 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (num)", () => {
		const samples = [
			"2 Sione 1:1",
			"2 Sio 1:1",
			"2. Sione 1:1",
			"2. Sio 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (num)", () => {
		assert.equal(p.parse("3 Sione 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Sio 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Sione 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Sio 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (num)", () => {
		const samples = [
			"3 Sione 1:1",
			"3 Sio 1:1",
			"3. Sione 1:1",
			"3. Sio 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (num)", () => {
		assert.equal(p.parse("Sione 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (num)", () => {
		const samples = [
			"Sione 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (num)", () => {
		assert.equal(p.parse("Ngāue 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ngā 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (num)", () => {
		const samples = [
			"Ngāue 1:1",
			"Ngā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (num)", () => {
		assert.equal(p.parse("Loma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (num)", () => {
		const samples = [
			"Loma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (num)", () => {
		assert.equal(p.parse("1 Kolinitō 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kol 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kolinitō 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kol 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (num)", () => {
		const samples = [
			"1 Kolinitō 1:1",
			"1 Kol 1:1",
			"1. Kolinitō 1:1",
			"1. Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (num)", () => {
		assert.equal(p.parse("2 Kolinitō 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kol 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kolinitō 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kol 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (num)", () => {
		const samples = [
			"2 Kolinitō 1:1",
			"2 Kol 1:1",
			"2. Kolinitō 1:1",
			"2. Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (num)", () => {
		assert.equal(p.parse("Kolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (num)", () => {
		const samples = [
			"Kolose 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (num)", () => {
		assert.equal(p.parse("Kalētia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (num)", () => {
		const samples = [
			"Kalētia 1:1",
			"Kal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (num)", () => {
		assert.equal(p.parse("'Efesō 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("'Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (num)", () => {
		const samples = [
			"'Efesō 1:1",
			"'Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (num)", () => {
		assert.equal(p.parse("Filipai 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (num)", () => {
		const samples = [
			"Filipai 1:1",
			"Filip 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (num)", () => {
		assert.equal(p.parse("1 Tesalonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (num)", () => {
		const samples = [
			"1 Tesalonaika 1:1",
			"1 Tes 1:1",
			"1. Tesalonaika 1:1",
			"1. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (num)", () => {
		assert.equal(p.parse("2 Tesalonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (num)", () => {
		const samples = [
			"2 Tesalonaika 1:1",
			"2 Tes 1:1",
			"2. Tesalonaika 1:1",
			"2. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (num)", () => {
		assert.equal(p.parse("1 Tīmote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tīm 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tīmote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tīm 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (num)", () => {
		const samples = [
			"1 Tīmote 1:1",
			"1 Tīm 1:1",
			"1. Tīmote 1:1",
			"1. Tīm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (num)", () => {
		assert.equal(p.parse("2 Tīmote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tīm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tīmote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tīm 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (num)", () => {
		const samples = [
			"2 Tīmote 1:1",
			"2 Tīm 1:1",
			"2. Tīmote 1:1",
			"2. Tīm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (num)", () => {
		assert.equal(p.parse("Taitusi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tait 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (num)", () => {
		const samples = [
			"Taitusi 1:1",
			"Tait 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (num)", () => {
		assert.equal(p.parse("Filimone 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filim 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (num)", () => {
		const samples = [
			"Filimone 1:1",
			"Filim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (num)", () => {
		assert.equal(p.parse("Hepelū 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hep 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (num)", () => {
		const samples = [
			"Hepelū 1:1",
			"Hep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (num)", () => {
		assert.equal(p.parse("Sēmisi 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Sēm 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (num)", () => {
		const samples = [
			"Sēmisi 1:1",
			"Sēm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (num)", () => {
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (num)", () => {
		const samples = [
			"1 Pita 1:1",
			"1. Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (num)", () => {
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (num)", () => {
		const samples = [
			"2 Pita 1:1",
			"2. Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (num)", () => {
		assert.equal(p.parse("Siuta 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (num)", () => {
		const samples = [
			"Siuta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (num)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (num)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Sione - 3 Sione").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Sione – 3 Sione").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Sione — 3 Sione").osis(), "1John.1-3John.1");
	});
});
