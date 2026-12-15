import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ncu.js";

describe("Localized book Rev (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ncu)", () => {
		assert.equal(p.parse("Aleebo̱kaapo̱tɔ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ncu)", () => {
		const samples = [
			"Aleebo̱kaapo̱tɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ncu)", () => {
		assert.equal(p.parse("Matiyo 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ncu)", () => {
		const samples = [
			"Matiyo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ncu)", () => {
		assert.equal(p.parse("Maak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ncu)", () => {
		const samples = [
			"Maak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ncu)", () => {
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ncu)", () => {
		const samples = [
			"Lukas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ncu)", () => {
		assert.equal(p.parse("1 Yohanee 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohanee 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ncu)", () => {
		const samples = [
			"1 Yohanee 1:1",
			"1. Yohanee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ncu)", () => {
		assert.equal(p.parse("2 Yohanee 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohanee 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ncu)", () => {
		const samples = [
			"2 Yohanee 1:1",
			"2. Yohanee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ncu)", () => {
		assert.equal(p.parse("3 Yohanee 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yohanee 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ncu)", () => {
		const samples = [
			"3 Yohanee 1:1",
			"3. Yohanee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ncu)", () => {
		assert.equal(p.parse("Yohanee 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ncu)", () => {
		const samples = [
			"Yohanee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ncu)", () => {
		assert.equal(p.parse("Ayaa‑rɔ aye̱re̱po̱‑ɔ asuŋ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ayaa‑rɔ aye̱re̱po̱ asuŋ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ncu)", () => {
		const samples = [
			"Ayaa‑rɔ aye̱re̱po̱‑ɔ asuŋ 1:1",
			"Ayaa‑rɔ aye̱re̱po̱ asuŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ncu)", () => {
		assert.equal(p.parse("Roma awuye 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ncu)", () => {
		const samples = [
			"Roma awuye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ncu)", () => {
		assert.equal(p.parse("1 Korintoo awuye 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintoo awuye 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ncu)", () => {
		const samples = [
			"1 Korintoo awuye 1:1",
			"1. Korintoo awuye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ncu)", () => {
		assert.equal(p.parse("2 Korintoo awuye 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintoo awuye 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ncu)", () => {
		const samples = [
			"2 Korintoo awuye 1:1",
			"2. Korintoo awuye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ncu)", () => {
		assert.equal(p.parse("Kolosii awuye 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ncu)", () => {
		const samples = [
			"Kolosii awuye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ncu)", () => {
		assert.equal(p.parse("Galatiya awuye 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ncu)", () => {
		const samples = [
			"Galatiya awuye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ncu)", () => {
		assert.equal(p.parse("Ifisus awuye 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ncu)", () => {
		const samples = [
			"Ifisus awuye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ncu)", () => {
		assert.equal(p.parse("Filipii awuye 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ncu)", () => {
		const samples = [
			"Filipii awuye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ncu)", () => {
		assert.equal(p.parse("1 Tisalonikaa awuye 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tisalonikaa awuye 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ncu)", () => {
		const samples = [
			"1 Tisalonikaa awuye 1:1",
			"1. Tisalonikaa awuye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ncu)", () => {
		assert.equal(p.parse("2 Tisalonikaa awuye 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tisalonikaa awuye 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ncu)", () => {
		const samples = [
			"2 Tisalonikaa awuye 1:1",
			"2. Tisalonikaa awuye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ncu)", () => {
		assert.equal(p.parse("1 Timotii 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotii 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ncu)", () => {
		const samples = [
			"1 Timotii 1:1",
			"1. Timotii 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ncu)", () => {
		assert.equal(p.parse("2 Timotii 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotii 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ncu)", () => {
		const samples = [
			"2 Timotii 1:1",
			"2. Timotii 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ncu)", () => {
		assert.equal(p.parse("Tiitus 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ncu)", () => {
		const samples = [
			"Tiitus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ncu)", () => {
		assert.equal(p.parse("Filemɔŋ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ncu)", () => {
		const samples = [
			"Filemɔŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ncu)", () => {
		assert.equal(p.parse("Heebrii awuye 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ncu)", () => {
		const samples = [
			"Heebrii awuye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ncu)", () => {
		assert.equal(p.parse("Yakubu 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ncu)", () => {
		const samples = [
			"Yakubu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ncu)", () => {
		assert.equal(p.parse("1 Peetroo 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peetroo 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ncu)", () => {
		const samples = [
			"1 Peetroo 1:1",
			"1. Peetroo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ncu)", () => {
		assert.equal(p.parse("2 Peetroo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peetroo 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ncu)", () => {
		const samples = [
			"2 Peetroo 1:1",
			"2. Peetroo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ncu)", () => {
		assert.equal(p.parse("Yudas 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ncu)", () => {
		const samples = [
			"Yudas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ncu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ncu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohanee - 3 Yohanee").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohanee – 3 Yohanee").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohanee — 3 Yohanee").osis(), "1John.1-3John.1");
	});
});
