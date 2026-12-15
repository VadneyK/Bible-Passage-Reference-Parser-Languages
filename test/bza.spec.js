import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bza.js";

describe("Localized book Rev (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bza)", () => {
		assert.equal(p.parse("Faa Yákɛ Kɔ́lɔi 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bza)", () => {
		const samples = [
			"Faa Yákɛ Kɔ́lɔi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bza)", () => {
		assert.equal(p.parse("Máfiyu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bza)", () => {
		const samples = [
			"Máfiyu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bza)", () => {
		assert.equal(p.parse("Máa 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mái 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bza)", () => {
		const samples = [
			"Máa 1:1",
			"Mái 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bza)", () => {
		assert.equal(p.parse("Lúu 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bza)", () => {
		const samples = [
			"Lúu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bza)", () => {
		assert.equal(p.parse("Njɔú Hesendaa Gɔlɔí 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Njɔú 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Njɔú 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bza)", () => {
		const samples = [
			"Njɔú Hesendaa Gɔlɔí 1:1",
			"1 Njɔú 1:1",
			"1. Njɔú 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bza)", () => {
		assert.equal(p.parse("Njɔú Gɔ́lɔi Hele Kélei 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Njɔú 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Njɔú 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bza)", () => {
		const samples = [
			"Njɔú Gɔ́lɔi Hele Kélei 1:1",
			"2 Njɔú 1:1",
			"2. Njɔú 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bza)", () => {
		assert.equal(p.parse("Njɔú Gɔ́lɔi Hawa Kélei 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Njɔú 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bza)", () => {
		const samples = [
			"Njɔú Gɔ́lɔi Hawa Kélei 1:1",
			"3 Njɔú 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bza)", () => {
		assert.equal(p.parse("Njɔú 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bza)", () => {
		const samples = [
			"Njɔú 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bza)", () => {
		assert.equal(p.parse("Ti Gɛ́ɛ́ Haítii 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bza)", () => {
		const samples = [
			"Ti Gɛ́ɛ́ Haítii 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bza)", () => {
		assert.equal(p.parse("Lóómi 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bza)", () => {
		const samples = [
			"Lóómi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bza)", () => {
		assert.equal(p.parse("Kɔ́l̃e Hesendaa Gɔlɔí 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kɔ́l̃e 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔ́l̃e 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bza)", () => {
		const samples = [
			"Kɔ́l̃e Hesendaa Gɔlɔí 1:1",
			"1 Kɔ́l̃e 1:1",
			"1. Kɔ́l̃e 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bza)", () => {
		assert.equal(p.parse("Kɔ́l̃e Gɔ́lɔi Hele Kélei 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kɔ́l̃e 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔ́l̃e 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bza)", () => {
		const samples = [
			"Kɔ́l̃e Gɔ́lɔi Hele Kélei 1:1",
			"2 Kɔ́l̃e 1:1",
			"2. Kɔ́l̃e 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bza)", () => {
		assert.equal(p.parse("Kɔlɔ́se 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bza)", () => {
		const samples = [
			"Kɔlɔ́se 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bza)", () => {
		assert.equal(p.parse("Galésiya 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bza)", () => {
		const samples = [
			"Galésiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bza)", () => {
		assert.equal(p.parse("Ɛ́fɛsɔ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bza)", () => {
		const samples = [
			"Ɛ́fɛsɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bza)", () => {
		assert.equal(p.parse("Félepa 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bza)", () => {
		const samples = [
			"Félepa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bza)", () => {
		assert.equal(p.parse("1 Tɛsa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tɛsalónika Hesendaa Gɔlɔí 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bza)", () => {
		const samples = [
			"1 Tɛsa 1:1",
			"1. Tɛsa 1:1",
			"Tɛsalónika Hesendaa Gɔlɔí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bza)", () => {
		assert.equal(p.parse("Tɛsalónika Gɔ́lɔi Hele Kélei 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tɛsalónika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsalónika 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bza)", () => {
		const samples = [
			"Tɛsalónika Gɔ́lɔi Hele Kélei 1:1",
			"2 Tɛsalónika 1:1",
			"2. Tɛsalónika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bza)", () => {
		assert.equal(p.parse("Tímoti Hesendaa Gɔlɔí 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tímoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tímoti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bza)", () => {
		const samples = [
			"Tímoti Hesendaa Gɔlɔí 1:1",
			"1 Tímoti 1:1",
			"1. Tímoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bza)", () => {
		assert.equal(p.parse("Tímoti Gɔ́lɔi Hele Kélei 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tímoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tímoti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bza)", () => {
		const samples = [
			"Tímoti Gɔ́lɔi Hele Kélei 1:1",
			"2 Tímoti 1:1",
			"2. Tímoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bza)", () => {
		assert.equal(p.parse("Táitɔ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tátɔ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bza)", () => {
		const samples = [
			"Táitɔ 1:1",
			"Tátɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bza)", () => {
		assert.equal(p.parse("Felémo 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bza)", () => {
		const samples = [
			"Felémo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bza)", () => {
		assert.equal(p.parse("Híbulu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bza)", () => {
		const samples = [
			"Híbulu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bza)", () => {
		assert.equal(p.parse("Jimisí 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bza)", () => {
		const samples = [
			"Jimisí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bza)", () => {
		assert.equal(p.parse("1 Pílɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pílɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pítɛ Hesendaa Gɔlɔí 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bza)", () => {
		const samples = [
			"1 Pílɛ 1:1",
			"1. Pílɛ 1:1",
			"Pítɛ Hesendaa Gɔlɔí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bza)", () => {
		assert.equal(p.parse("2 Pílɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pílɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pítɛ Gɔ́lɔi Hele Kélei 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bza)", () => {
		const samples = [
			"2 Pílɛ 1:1",
			"2. Pílɛ 1:1",
			"Pítɛ Gɔ́lɔi Hele Kélei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bza)", () => {
		assert.equal(p.parse("Júu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bza)", () => {
		const samples = [
			"Júu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bza)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Njɔú Hesendaa Gɔlɔí - Njɔú Gɔ́lɔi Hawa Kélei").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Njɔú Hesendaa Gɔlɔí – Njɔú Gɔ́lɔi Hawa Kélei").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Njɔú Hesendaa Gɔlɔí — Njɔú Gɔ́lɔi Hawa Kélei").osis(), "1John.1-3John.1");
	});
});
