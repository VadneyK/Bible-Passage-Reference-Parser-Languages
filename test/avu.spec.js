import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/avu.js";

describe("Localized book Rev (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (avu)", () => {
		assert.equal(p.parse("Tã Âꞌdâ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (avu)", () => {
		const samples = [
			"Tã Âꞌdâ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (avu)", () => {
		assert.equal(p.parse("Mãtáyõ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (avu)", () => {
		const samples = [
			"Mãtáyõ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (avu)", () => {
		assert.equal(p.parse("Márãkõ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (avu)", () => {
		const samples = [
			"Márãkõ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (avu)", () => {
		assert.equal(p.parse("Lúkạ̃ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (avu)", () => {
		const samples = [
			"Lúkạ̃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (avu)", () => {
		assert.equal(p.parse("1 Yõwánĩ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yõwánĩ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (avu)", () => {
		const samples = [
			"1 Yõwánĩ 1:1",
			"1. Yõwánĩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (avu)", () => {
		assert.equal(p.parse("2 Yõwánĩ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yõwánĩ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (avu)", () => {
		const samples = [
			"2 Yõwánĩ 1:1",
			"2. Yõwánĩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (avu)", () => {
		assert.equal(p.parse("3 Yõwánĩ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yõwánĩ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (avu)", () => {
		const samples = [
			"3 Yõwánĩ 1:1",
			"3. Yõwánĩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (avu)", () => {
		assert.equal(p.parse("Yõwánĩ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (avu)", () => {
		const samples = [
			"Yõwánĩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (avu)", () => {
		assert.equal(p.parse("Tã ꞌẼꞌẽ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (avu)", () => {
		const samples = [
			"Tã ꞌẼꞌẽ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (avu)", () => {
		assert.equal(p.parse("Rómã lé ꞌbá 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (avu)", () => {
		const samples = [
			"Rómã lé ꞌbá 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (avu)", () => {
		assert.equal(p.parse("1 Kõrínĩtõ lé ꞌbá 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kõrínĩtõ lé ꞌbá 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (avu)", () => {
		const samples = [
			"1 Kõrínĩtõ lé ꞌbá 1:1",
			"1. Kõrínĩtõ lé ꞌbá 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (avu)", () => {
		assert.equal(p.parse("2 Kõrínĩtõ lé ꞌbá 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kõrínĩtõ lé ꞌbá 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (avu)", () => {
		const samples = [
			"2 Kõrínĩtõ lé ꞌbá 1:1",
			"2. Kõrínĩtõ lé ꞌbá 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (avu)", () => {
		assert.equal(p.parse("Kõlósĩ lé ꞌbá 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (avu)", () => {
		const samples = [
			"Kõlósĩ lé ꞌbá 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (avu)", () => {
		assert.equal(p.parse("Gãlãtíyã lé ꞌbá 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (avu)", () => {
		const samples = [
			"Gãlãtíyã lé ꞌbá 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (avu)", () => {
		assert.equal(p.parse("Ẽfésõ lé ꞌbá 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (avu)", () => {
		const samples = [
			"Ẽfésõ lé ꞌbá 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (avu)", () => {
		assert.equal(p.parse("Fıٜ̃lıٜ́pıٜ̃ lé ꞌbá 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (avu)", () => {
		const samples = [
			"Fıٜ̃lıٜ́pıٜ̃ lé ꞌbá 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (avu)", () => {
		assert.equal(p.parse("1 Tẽsãlõníkã lé ꞌbá 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tẽsãlõníkã lé ꞌbá 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (avu)", () => {
		const samples = [
			"1 Tẽsãlõníkã lé ꞌbá 1:1",
			"1. Tẽsãlõníkã lé ꞌbá 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (avu)", () => {
		assert.equal(p.parse("2 Tẽsãlõníkã lé ꞌbá 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tẽsãlõníkã lé ꞌbá 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (avu)", () => {
		const samples = [
			"2 Tẽsãlõníkã lé ꞌbá 1:1",
			"2. Tẽsãlõníkã lé ꞌbá 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (avu)", () => {
		assert.equal(p.parse("1 Tĩmátĩyã 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tĩmátĩyã 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (avu)", () => {
		const samples = [
			"1 Tĩmátĩyã 1:1",
			"1. Tĩmátĩyã 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (avu)", () => {
		assert.equal(p.parse("2 Tĩmátĩyã 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tĩmátĩyã 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (avu)", () => {
		const samples = [
			"2 Tĩmátĩyã 1:1",
			"2. Tĩmátĩyã 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (avu)", () => {
		assert.equal(p.parse("Títõ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (avu)", () => {
		const samples = [
			"Títõ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (avu)", () => {
		assert.equal(p.parse("Fĩlẽmónã 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (avu)", () => {
		const samples = [
			"Fĩlẽmónã 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (avu)", () => {
		assert.equal(p.parse("Ị́bũrũ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (avu)", () => {
		const samples = [
			"Ị́bũrũ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (avu)", () => {
		assert.equal(p.parse("Yãkóbã 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (avu)", () => {
		const samples = [
			"Yãkóbã 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (avu)", () => {
		assert.equal(p.parse("1 Pétẽrõ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pétẽrõ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (avu)", () => {
		const samples = [
			"1 Pétẽrõ 1:1",
			"1. Pétẽrõ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (avu)", () => {
		assert.equal(p.parse("2 Pétẽrõ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pétẽrõ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (avu)", () => {
		const samples = [
			"2 Pétẽrõ 1:1",
			"2. Pétẽrõ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (avu)", () => {
		assert.equal(p.parse("Yúdıٜ̃ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (avu)", () => {
		const samples = [
			"Yúdıٜ̃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (avu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (avu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yõwánĩ - 3 Yõwánĩ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yõwánĩ – 3 Yõwánĩ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yõwánĩ — 3 Yõwánĩ").osis(), "1John.1-3John.1");
	});
});
