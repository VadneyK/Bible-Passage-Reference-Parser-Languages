import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/god.js";

describe("Localized book Rev (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (god)", () => {
		assert.equal(p.parse("'Yii Ghlä‑wälɩ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ghlä 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (god)", () => {
		const samples = [
			"'Yii Ghlä‑wälɩ 1:1",
			"Ghlä 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (god)", () => {
		assert.equal(p.parse("Matie 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (god)", () => {
		const samples = [
			"Matie 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (god)", () => {
		assert.equal(p.parse("Makö 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (god)", () => {
		const samples = [
			"Makö 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (god)", () => {
		assert.equal(p.parse("Lukö 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (god)", () => {
		const samples = [
			"Lukö 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (god)", () => {
		assert.equal(p.parse("1 Zään 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zään 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (god)", () => {
		const samples = [
			"1 Zään 1:1",
			"1. Zään 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (god)", () => {
		assert.equal(p.parse("2 Zään 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zään 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (god)", () => {
		const samples = [
			"2 Zään 1:1",
			"2. Zään 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (god)", () => {
		assert.equal(p.parse("3 Zään 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Zään 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (god)", () => {
		const samples = [
			"3 Zään 1:1",
			"3. Zään 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (god)", () => {
		assert.equal(p.parse("Zään 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (god)", () => {
		const samples = [
			"Zään 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (god)", () => {
		assert.equal(p.parse("Nʋnʋgbɩɩ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Nʋnʋ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (god)", () => {
		const samples = [
			"Nʋnʋgbɩɩ 1:1",
			"Nʋnʋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (god)", () => {
		assert.equal(p.parse("Wlɔmʋ‑dunyʋä 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Wlɔmʋ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (god)", () => {
		const samples = [
			"Wlɔmʋ‑dunyʋä 1:1",
			"Wlɔmʋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (god)", () => {
		assert.equal(p.parse("1 Kolɛtɩ‑dunyʋä 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kolɛ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kolɛtɩ‑dunyʋä 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kolɛ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (god)", () => {
		const samples = [
			"1 Kolɛtɩ‑dunyʋä 1:1",
			"1 Kolɛ 1:1",
			"1. Kolɛtɩ‑dunyʋä 1:1",
			"1. Kolɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (god)", () => {
		assert.equal(p.parse("2 Kolɛtɩ‑dunyʋä 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kolɛ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kolɛtɩ‑dunyʋä 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kolɛ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (god)", () => {
		const samples = [
			"2 Kolɛtɩ‑dunyʋä 1:1",
			"2 Kolɛ 1:1",
			"2. Kolɛtɩ‑dunyʋä 1:1",
			"2. Kolɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (god)", () => {
		assert.equal(p.parse("Kolɔsʋ‑dunyʋä 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolɔ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (god)", () => {
		const samples = [
			"Kolɔsʋ‑dunyʋä 1:1",
			"Kolɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (god)", () => {
		assert.equal(p.parse("Galatɩnyʋä 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gala 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (god)", () => {
		const samples = [
			"Galatɩnyʋä 1:1",
			"Gala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (god)", () => {
		assert.equal(p.parse("Efɛzɩ‑dunyʋä 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (god)", () => {
		const samples = [
			"Efɛzɩ‑dunyʋä 1:1",
			"Efɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (god)", () => {
		assert.equal(p.parse("Filipʋ‑dunyʋä 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fili 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (god)", () => {
		const samples = [
			"Filipʋ‑dunyʋä 1:1",
			"Fili 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (god)", () => {
		assert.equal(p.parse("1 Tesalonikö‑dunyʋä 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonikö‑dunyʋä 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesa 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (god)", () => {
		const samples = [
			"1 Tesalonikö‑dunyʋä 1:1",
			"1 Tesa 1:1",
			"1. Tesalonikö‑dunyʋä 1:1",
			"1. Tesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (god)", () => {
		assert.equal(p.parse("2 Tesalonikö‑dunyʋä 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonikö‑dunyʋä 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesa 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (god)", () => {
		const samples = [
			"2 Tesalonikö‑dunyʋä 1:1",
			"2 Tesa 1:1",
			"2. Tesalonikö‑dunyʋä 1:1",
			"2. Tesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (god)", () => {
		assert.equal(p.parse("1 Timotee 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotee 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (god)", () => {
		const samples = [
			"1 Timotee 1:1",
			"1 Timo 1:1",
			"1. Timotee 1:1",
			"1. Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (god)", () => {
		assert.equal(p.parse("2 Timotee 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotee 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (god)", () => {
		const samples = [
			"2 Timotee 1:1",
			"2 Timo 1:1",
			"2. Timotee 1:1",
			"2. Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (god)", () => {
		assert.equal(p.parse("Titö 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (god)", () => {
		const samples = [
			"Titö 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (god)", () => {
		assert.equal(p.parse("Filemɔɔ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (god)", () => {
		const samples = [
			"Filemɔɔ 1:1",
			"File 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (god)", () => {
		assert.equal(p.parse("Eblëënyʋä 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eblëë 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (god)", () => {
		const samples = [
			"Eblëënyʋä 1:1",
			"Eblëë 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (god)", () => {
		assert.equal(p.parse("Zakö 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (god)", () => {
		const samples = [
			"Zakö 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (god)", () => {
		assert.equal(p.parse("1 Pɩɛlö 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pɩɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pɩɛlö 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pɩɛ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (god)", () => {
		const samples = [
			"1 Pɩɛlö 1:1",
			"1 Pɩɛ 1:1",
			"1. Pɩɛlö 1:1",
			"1. Pɩɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (god)", () => {
		assert.equal(p.parse("2 Pɩɛlö 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pɩɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pɩɛlö 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pɩɛ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (god)", () => {
		const samples = [
			"2 Pɩɛlö 1:1",
			"2 Pɩɛ 1:1",
			"2. Pɩɛlö 1:1",
			"2. Pɩɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (god)", () => {
		assert.equal(p.parse("Zudö 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (god)", () => {
		const samples = [
			"Zudö 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (god)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (god)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zään - 3 Zään").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zään – 3 Zään").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zään — 3 Zään").osis(), "1John.1-3John.1");
	});
});
