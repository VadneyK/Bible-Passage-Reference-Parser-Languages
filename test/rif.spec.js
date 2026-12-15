import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/rif.js";

describe("Localized book Rev (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (rif)", () => {
		assert.equal(p.parse("لواحي ن يوحنا 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Lwaḥi 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Waḥ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("واح 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (rif)", () => {
		const samples = [
			"لواحي ن يوحنا 1:1",
			"Lwaḥi 1:1",
			"Waḥ 1:1",
			"واح 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (rif)", () => {
		assert.equal(p.parse("Matta 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("متى 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("مت 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (rif)", () => {
		const samples = [
			"Matta 1:1",
			"متى 1:1",
			"Mt 1:1",
			"مت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (rif)", () => {
		assert.equal(p.parse("Marqus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مرقس 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrq 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مرق 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (rif)", () => {
		const samples = [
			"Marqus 1:1",
			"مرقس 1:1",
			"Mrq 1:1",
			"مرق 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (rif)", () => {
		assert.equal(p.parse("Luqa 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لوقا 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luq 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لوق 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (rif)", () => {
		const samples = [
			"Luqa 1:1",
			"لوقا 1:1",
			"Luq 1:1",
			"لوق 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (rif)", () => {
		assert.equal(p.parse("1Yuḥ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1يوح 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yuḥanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 يوحنا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuḥanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. يوحنا 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (rif)", () => {
		const samples = [
			"1Yuḥ 1:1",
			"1يوح 1:1",
			"1 Yuḥanna 1:1",
			"1 يوحنا 1:1",
			"1. Yuḥanna 1:1",
			"1. يوحنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (rif)", () => {
		assert.equal(p.parse("2Yuḥ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2يوح 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yuḥanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 يوحنا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yuḥanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. يوحنا 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (rif)", () => {
		const samples = [
			"2Yuḥ 1:1",
			"2يوح 1:1",
			"2 Yuḥanna 1:1",
			"2 يوحنا 1:1",
			"2. Yuḥanna 1:1",
			"2. يوحنا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (rif)", () => {
		assert.equal(p.parse("3 Yuḥanna 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 يوحنا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yuḥ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3يوح 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (rif)", () => {
		const samples = [
			"3 Yuḥanna 1:1",
			"3 يوحنا 1:1",
			"3Yuḥ 1:1",
			"3يوح 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (rif)", () => {
		assert.equal(p.parse("Yuḥanna 1:1").osis(), "John.1.1");
		assert.equal(p.parse("يوحنا 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yuḥ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("يوح 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (rif)", () => {
		const samples = [
			"Yuḥanna 1:1",
			"يوحنا 1:1",
			"Yuḥ 1:1",
			"يوح 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (rif)", () => {
		assert.equal(p.parse("Ȓexḏayem 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ڒخذايم 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ȓx 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ڒخ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (rif)", () => {
		const samples = [
			"Ȓexḏayem 1:1",
			"ڒخذايم 1:1",
			"Ȓx 1:1",
			"ڒخ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (rif)", () => {
		assert.equal(p.parse("Ayṯ-Ruma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("أيث-روما 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rum 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("روم 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (rif)", () => {
		const samples = [
			"Ayṯ-Ruma 1:1",
			"أيث-روما 1:1",
			"Rum 1:1",
			"روم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (rif)", () => {
		assert.equal(p.parse("1 Ayṯ-Kurinṯ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 أيث-كورينث 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ayṯ-Kurinṯ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. أيث-كورينث 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kur 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1كور 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (rif)", () => {
		const samples = [
			"1 Ayṯ-Kurinṯ 1:1",
			"1 أيث-كورينث 1:1",
			"1. Ayṯ-Kurinṯ 1:1",
			"1. أيث-كورينث 1:1",
			"1Kur 1:1",
			"1كور 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (rif)", () => {
		assert.equal(p.parse("2 Ayṯ-Kurinṯ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 أيث-كورينث 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ayṯ-Kurinṯ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. أيث-كورينث 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kur 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2كور 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("22 أيث-كورينث 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (rif)", () => {
		const samples = [
			"2 Ayṯ-Kurinṯ 1:1",
			"2 أيث-كورينث 1:1",
			"2. Ayṯ-Kurinṯ 1:1",
			"2. أيث-كورينث 1:1",
			"2Kur 1:1",
			"2كور 1:1",
			"22 أيث-كورينث 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (rif)", () => {
		assert.equal(p.parse("Ayṯ-Kulus 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("أيث-كولوس 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kul 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("كول 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (rif)", () => {
		const samples = [
			"Ayṯ-Kulus 1:1",
			"أيث-كولوس 1:1",
			"Kul 1:1",
			"كول 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (rif)", () => {
		assert.equal(p.parse("Ayṯ-Galaṭya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("أيث-ݣلاطيا 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ݣل 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (rif)", () => {
		const samples = [
			"Ayṯ-Galaṭya 1:1",
			"أيث-ݣلاطيا 1:1",
			"Gal 1:1",
			"ݣل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (rif)", () => {
		assert.equal(p.parse("Ayṯ-Ufasus 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("أيث-ؤفسوس 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Afa 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("أفس 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (rif)", () => {
		const samples = [
			"Ayṯ-Ufasus 1:1",
			"أيث-ؤفسوس 1:1",
			"Afa 1:1",
			"أفس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (rif)", () => {
		assert.equal(p.parse("Ayṯ-Filippas 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("أيث-فيليـپـي 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فلپ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (rif)", () => {
		const samples = [
			"Ayṯ-Filippas 1:1",
			"أيث-فيليـپـي 1:1",
			"Flp 1:1",
			"فلپ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (rif)", () => {
		assert.equal(p.parse("1 Ayṯ-Salunik 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 أيث-سلونيك 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ayṯ-Salunik 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. أيث-سلونيك 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Sal 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1سلن 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (rif)", () => {
		const samples = [
			"1 Ayṯ-Salunik 1:1",
			"1 أيث-سلونيك 1:1",
			"1. Ayṯ-Salunik 1:1",
			"1. أيث-سلونيك 1:1",
			"1Sal 1:1",
			"1سلن 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (rif)", () => {
		assert.equal(p.parse("2 Ayṯ-Salunik 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 أيث-سلونيك 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ayṯ-Salunik 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. أيث-سلونيك 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Sal 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2سلن 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (rif)", () => {
		const samples = [
			"2 Ayṯ-Salunik 1:1",
			"2 أيث-سلونيك 1:1",
			"2. Ayṯ-Salunik 1:1",
			"2. أيث-سلونيك 1:1",
			"2Sal 1:1",
			"2سلن 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (rif)", () => {
		assert.equal(p.parse("1 Timutawus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 تيموتاوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timutawus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. تيموتاوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1تيم 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (rif)", () => {
		const samples = [
			"1 Timutawus 1:1",
			"1 تيموتاوس 1:1",
			"1. Timutawus 1:1",
			"1. تيموتاوس 1:1",
			"1Tim 1:1",
			"1تيم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (rif)", () => {
		assert.equal(p.parse("2 Timutawus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 تيموتاوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timutawus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. تيموتاوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2تيم 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (rif)", () => {
		const samples = [
			"2 Timutawus 1:1",
			"2 تيموتاوس 1:1",
			"2. Timutawus 1:1",
			"2. تيموتاوس 1:1",
			"2Tim 1:1",
			"2تيم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (rif)", () => {
		assert.equal(p.parse("ثبرات غار تيتوس 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تيت 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (rif)", () => {
		const samples = [
			"ثبرات غار تيتوس 1:1",
			"Titus 1:1",
			"Tit 1:1",
			"تيت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (rif)", () => {
		assert.equal(p.parse("ثبرات غار فليمون 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filimun 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فلم 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (rif)", () => {
		const samples = [
			"ثبرات غار فليمون 1:1",
			"Filimun 1:1",
			"Fil 1:1",
			"فلم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (rif)", () => {
		assert.equal(p.parse("Iƹibraniyen 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("يعيبرانيين 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Iƹb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("عب 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (rif)", () => {
		const samples = [
			"Iƹibraniyen 1:1",
			"يعيبرانيين 1:1",
			"Iƹb 1:1",
			"عب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (rif)", () => {
		assert.equal(p.parse("ثبرات غار يعقوب 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaƹqub 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaƹ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("يعق 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (rif)", () => {
		const samples = [
			"ثبرات غار يعقوب 1:1",
			"Yaƹqub 1:1",
			"Yaƹ 1:1",
			"يعق 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (rif)", () => {
		assert.equal(p.parse("1 Buṭrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 بطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Buṭrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. بطرس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Buṭ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1بط 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (rif)", () => {
		const samples = [
			"1 Buṭrus 1:1",
			"1 بطرس 1:1",
			"1. Buṭrus 1:1",
			"1. بطرس 1:1",
			"1Buṭ 1:1",
			"1بط 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (rif)", () => {
		assert.equal(p.parse("2 Buṭrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 بطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Buṭrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. بطرس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Buṭ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2بط 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (rif)", () => {
		const samples = [
			"2 Buṭrus 1:1",
			"2 بطرس 1:1",
			"2. Buṭrus 1:1",
			"2. بطرس 1:1",
			"2Buṭ 1:1",
			"2بط 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (rif)", () => {
		assert.equal(p.parse("ثبرات زي يهوذا 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yahuḏa 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yah 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("يه 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (rif)", () => {
		const samples = [
			"ثبرات زي يهوذا 1:1",
			"Yahuḏa 1:1",
			"Yah 1:1",
			"يه 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (rif)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (rif)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (rif)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (rif)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yuḥ - 3 Yuḥanna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yuḥ – 3 Yuḥanna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yuḥ — 3 Yuḥanna").osis(), "1John.1-3John.1");
	});
});
