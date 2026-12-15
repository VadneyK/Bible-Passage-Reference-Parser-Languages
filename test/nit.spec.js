import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nit.js";

describe("Localized book Rev (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nit)", () => {
		assert.equal(p.parse("ప్రకటన 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nit)", () => {
		const samples = [
			"ప్రకటన 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nit)", () => {
		assert.equal(p.parse("మత్తయ్ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nit)", () => {
		const samples = [
			"మత్తయ్ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nit)", () => {
		assert.equal(p.parse("మార్క 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nit)", () => {
		const samples = [
			"మార్క 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nit)", () => {
		assert.equal(p.parse("లూక్ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nit)", () => {
		const samples = [
			"లూక్ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nit)", () => {
		assert.equal(p.parse("1 యోహాన్ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. యోహాన్ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nit)", () => {
		const samples = [
			"1 యోహాన్ 1:1",
			"1. యోహాన్ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nit)", () => {
		assert.equal(p.parse("2 యోహాన్ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. యోహాన్ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nit)", () => {
		const samples = [
			"2 యోహాన్ 1:1",
			"2. యోహాన్ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nit)", () => {
		assert.equal(p.parse("3 యోహాన్ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. యోహాన్ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nit)", () => {
		const samples = [
			"3 యోహాన్ 1:1",
			"3. యోహాన్ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nit)", () => {
		assert.equal(p.parse("యోహాన్ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nit)", () => {
		const samples = [
			"యోహాన్ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nit)", () => {
		assert.equal(p.parse("అపొస్తు 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nit)", () => {
		const samples = [
			"అపొస్తు 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nit)", () => {
		assert.equal(p.parse("రోమీ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nit)", () => {
		const samples = [
			"రోమీ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nit)", () => {
		assert.equal(p.parse("1 కొరింతి 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. కొరింతి 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nit)", () => {
		const samples = [
			"1 కొరింతి 1:1",
			"1. కొరింతి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nit)", () => {
		assert.equal(p.parse("2 కొరింతి 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. కొరింతి 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nit)", () => {
		const samples = [
			"2 కొరింతి 1:1",
			"2. కొరింతి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nit)", () => {
		assert.equal(p.parse("కొలస్సి 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nit)", () => {
		const samples = [
			"కొలస్సి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nit)", () => {
		assert.equal(p.parse("గలతి 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nit)", () => {
		const samples = [
			"గలతి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nit)", () => {
		assert.equal(p.parse("ఎపెసి 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nit)", () => {
		const samples = [
			"ఎపెసి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nit)", () => {
		assert.equal(p.parse("పిలిపి 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nit)", () => {
		const samples = [
			"పిలిపి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nit)", () => {
		assert.equal(p.parse("1 తెస్సలోని 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. తెస్సలోని 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nit)", () => {
		const samples = [
			"1 తెస్సలోని 1:1",
			"1. తెస్సలోని 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nit)", () => {
		assert.equal(p.parse("2 తెస్సలోని 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. తెస్సలోని 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nit)", () => {
		const samples = [
			"2 తెస్సలోని 1:1",
			"2. తెస్సలోని 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nit)", () => {
		assert.equal(p.parse("1 తిమోతి 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. తిమోతి 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nit)", () => {
		const samples = [
			"1 తిమోతి 1:1",
			"1. తిమోతి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nit)", () => {
		assert.equal(p.parse("2 తిమోతి 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. తిమోతి 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nit)", () => {
		const samples = [
			"2 తిమోతి 1:1",
			"2. తిమోతి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nit)", () => {
		assert.equal(p.parse("తీతుకు 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nit)", () => {
		const samples = [
			"తీతుకు 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nit)", () => {
		assert.equal(p.parse("పిలేమోన్ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nit)", () => {
		const samples = [
			"పిలేమోన్ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nit)", () => {
		assert.equal(p.parse("హెబ్రీ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nit)", () => {
		const samples = [
			"హెబ్రీ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nit)", () => {
		assert.equal(p.parse("యాకోబ్ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nit)", () => {
		const samples = [
			"యాకోబ్ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nit)", () => {
		assert.equal(p.parse("1 పేతుర్ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. పేతుర్ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nit)", () => {
		const samples = [
			"1 పేతుర్ 1:1",
			"1. పేతుర్ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nit)", () => {
		assert.equal(p.parse("2 పేతుర్ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. పేతుర్ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nit)", () => {
		const samples = [
			"2 పేతుర్ 1:1",
			"2. పేతుర్ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nit)", () => {
		assert.equal(p.parse("యూద 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nit)", () => {
		const samples = [
			"యూద 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (nit)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nit)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 యోహాన్ - 3 యోహాన్").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 యోహాన్ – 3 యోహాన్").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 యోహాన్ — 3 యోహాన్").osis(), "1John.1-3John.1");
	});
});
