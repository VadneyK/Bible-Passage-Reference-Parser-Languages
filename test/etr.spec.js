import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/etr.js";

describe("Localized book Ruth (etr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (etr)", () => {
		assert.equal(p.parse("Uludi 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (etr)", () => {
		const samples = [
			"Uludi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (etr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (etr)", () => {
		assert.equal(p.parse("Madiu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (etr)", () => {
		const samples = [
			"Madiu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (etr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (etr)", () => {
		assert.equal(p.parse("Age Yone 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Age. Yone 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (etr)", () => {
		const samples = [
			"Age Yone 1:1",
			"Age. Yone 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (etr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (etr)", () => {
		assert.equal(p.parse("Agedu Yone 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Agedu. Yone 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (etr)", () => {
		const samples = [
			"Agedu Yone 1:1",
			"Agedu. Yone 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (etr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (etr)", () => {
		assert.equal(p.parse("Osoda Yone 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Osoda. Yone 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (etr)", () => {
		const samples = [
			"Osoda Yone 1:1",
			"Osoda. Yone 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (etr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (etr)", () => {
		assert.equal(p.parse("Yone 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (etr)", () => {
		const samples = [
			"Yone 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (etr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (etr)", () => {
		assert.equal(p.parse("Abosolo 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (etr)", () => {
		const samples = [
			"Abosolo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (etr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (etr)", () => {
		assert.equal(p.parse("Golosi 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (etr)", () => {
		const samples = [
			"Golosi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (etr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (etr)", () => {
		assert.equal(p.parse("Age Desalonaiga 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Age. Desalonaiga 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (etr)", () => {
		const samples = [
			"Age Desalonaiga 1:1",
			"Age. Desalonaiga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (etr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (etr)", () => {
		assert.equal(p.parse("Agedu Desalonaiga 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Agedu. Desalonaiga 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (etr)", () => {
		const samples = [
			"Agedu Desalonaiga 1:1",
			"Agedu. Desalonaiga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (etr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (etr)", () => {
		assert.equal(p.parse("Age Dimodi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Age. Dimodi 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (etr)", () => {
		const samples = [
			"Age Dimodi 1:1",
			"Age. Dimodi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (etr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (etr)", () => {
		assert.equal(p.parse("Agedu Dimodi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Agedu. Dimodi 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (etr)", () => {
		const samples = [
			"Agedu Dimodi 1:1",
			"Agedu. Dimodi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (etr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (etr)", () => {
		assert.equal(p.parse("Daidasa 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (etr)", () => {
		const samples = [
			"Daidasa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (etr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (etr)", () => {
		assert.equal(p.parse("Filimono 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (etr)", () => {
		const samples = [
			"Filimono 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (etr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (etr)", () => {
		assert.equal(p.parse("Yamese 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (etr)", () => {
		const samples = [
			"Yamese 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (etr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (etr)", () => {
		assert.equal(p.parse("Yudi 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (etr)", () => {
		const samples = [
			"Yudi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (etr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (etr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Age Yone - Osoda Yone").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Age Yone – Osoda Yone").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Age Yone — Osoda Yone").osis(), "1John.1-3John.1");
	});
});
