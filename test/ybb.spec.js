import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ybb.js";

describe("Localized book Rev (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ybb)", () => {
		assert.equal(p.parse("Menjʉɔ te lí 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Mtl 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ybb)", () => {
		const samples = [
			"Menjʉɔ te lí 1:1",
			"Mtl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ybb)", () => {
		assert.equal(p.parse("Matío 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ybb)", () => {
		const samples = [
			"Matío 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ybb)", () => {
		assert.equal(p.parse("Málkúsi 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mlk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ybb)", () => {
		const samples = [
			"Málkúsi 1:1",
			"Mlk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ybb)", () => {
		assert.equal(p.parse("Lúkási 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lúk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ybb)", () => {
		const samples = [
			"Lúkási 1:1",
			"Lúk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ybb)", () => {
		assert.equal(p.parse("1Jŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jáaŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jáaŋ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ybb)", () => {
		const samples = [
			"1Jŋ 1:1",
			"1 Jáaŋ 1:1",
			"1. Jáaŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ybb)", () => {
		assert.equal(p.parse("2Jŋ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jáaŋ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jáaŋ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ybb)", () => {
		const samples = [
			"2Jŋ 1:1",
			"2 Jáaŋ 1:1",
			"2. Jáaŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ybb)", () => {
		assert.equal(p.parse("3 Jáaŋ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jŋ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ybb)", () => {
		const samples = [
			"3 Jáaŋ 1:1",
			"3Jŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ybb)", () => {
		assert.equal(p.parse("Jáaŋ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jáŋ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ybb)", () => {
		const samples = [
			"Jáaŋ 1:1",
			"Jáŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ybb)", () => {
		assert.equal(p.parse("Mefaʼ Meziŋ-ntō 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("MeM 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ybb)", () => {
		const samples = [
			"Mefaʼ Meziŋ-ntō 1:1",
			"MeM 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ybb)", () => {
		assert.equal(p.parse("Lomɛŋ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Lóm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ybb)", () => {
		const samples = [
			"Lomɛŋ 1:1",
			"Lóm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ybb)", () => {
		assert.equal(p.parse("1 Kɔlɛŋte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔlɛŋte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kl 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ybb)", () => {
		const samples = [
			"1 Kɔlɛŋte 1:1",
			"1. Kɔlɛŋte 1:1",
			"1Kl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ybb)", () => {
		assert.equal(p.parse("2 Kɔlɛŋte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔlɛŋte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kl 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ybb)", () => {
		const samples = [
			"2 Kɔlɛŋte 1:1",
			"2. Kɔlɛŋte 1:1",
			"2Kl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ybb)", () => {
		assert.equal(p.parse("Kɔlɔs 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kɔl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ybb)", () => {
		const samples = [
			"Kɔlɔs 1:1",
			"Kɔl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ybb)", () => {
		assert.equal(p.parse("Galat 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ybb)", () => {
		const samples = [
			"Galat 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ybb)", () => {
		assert.equal(p.parse("Efɛze 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ybb)", () => {
		const samples = [
			"Efɛze 1:1",
			"Efɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ybb)", () => {
		assert.equal(p.parse("Fílíip 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ybb)", () => {
		const samples = [
			"Fílíip 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ybb)", () => {
		assert.equal(p.parse("1 Tesalonik 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonik 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ybb)", () => {
		const samples = [
			"1 Tesalonik 1:1",
			"1. Tesalonik 1:1",
			"1Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ybb)", () => {
		assert.equal(p.parse("2 Tesalonik 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonik 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ybb)", () => {
		const samples = [
			"2 Tesalonik 1:1",
			"2. Tesalonik 1:1",
			"2Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ybb)", () => {
		assert.equal(p.parse("1 Timotɛ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotɛ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tm 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ybb)", () => {
		const samples = [
			"1 Timotɛ 1:1",
			"1. Timotɛ 1:1",
			"1Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ybb)", () => {
		assert.equal(p.parse("2 Timotɛ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotɛ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tm 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ybb)", () => {
		const samples = [
			"2 Timotɛ 1:1",
			"2. Timotɛ 1:1",
			"2Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ybb)", () => {
		assert.equal(p.parse("Tíit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tít 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ybb)", () => {
		const samples = [
			"Tíit 1:1",
			"Tít 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ybb)", () => {
		assert.equal(p.parse("Filemɔŋ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ybb)", () => {
		const samples = [
			"Filemɔŋ 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ybb)", () => {
		assert.equal(p.parse("Eble 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebl 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ybb)", () => {
		const samples = [
			"Eble 1:1",
			"Ebl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ybb)", () => {
		assert.equal(p.parse("Jáak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ják 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ybb)", () => {
		const samples = [
			"Jáak 1:1",
			"Ják 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ybb)", () => {
		assert.equal(p.parse("1 Piɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ybb)", () => {
		const samples = [
			"1 Piɛ 1:1",
			"1. Piɛ 1:1",
			"1Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ybb)", () => {
		assert.equal(p.parse("2 Piɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ybb)", () => {
		const samples = [
			"2 Piɛ 1:1",
			"2. Piɛ 1:1",
			"2Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ybb)", () => {
		assert.equal(p.parse("Zwide 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Zde 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ybb)", () => {
		const samples = [
			"Zwide 1:1",
			"Zde 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ybb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ybb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jŋ - 3 Jáaŋ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jŋ – 3 Jáaŋ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jŋ — 3 Jáaŋ").osis(), "1John.1-3John.1");
	});
});
