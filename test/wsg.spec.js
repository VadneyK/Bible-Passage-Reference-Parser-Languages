import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/wsg.js";

describe("Localized book Rev (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (wsg)", () => {
		assert.equal(p.parse("ఉజగిరి అరుస్వల్ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ఉజగిరి అ. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (wsg)", () => {
		const samples = [
			"ఉజగిరి అరుస్వల్ 1:1",
			"ఉజగిరి అ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (wsg)", () => {
		assert.equal(p.parse("మత్తయి 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (wsg)", () => {
		const samples = [
			"మత్తయి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (wsg)", () => {
		assert.equal(p.parse("మార్క్ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (wsg)", () => {
		const samples = [
			"మార్క్ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (wsg)", () => {
		assert.equal(p.parse("లూక 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (wsg)", () => {
		const samples = [
			"లూక 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (wsg)", () => {
		assert.equal(p.parse("1వ యోహన్ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1వ. యోహన్ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (wsg)", () => {
		const samples = [
			"1వ యోహన్ 1:1",
			"1వ. యోహన్ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (wsg)", () => {
		assert.equal(p.parse("2వ యోహన్ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2వ. యోహన్ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (wsg)", () => {
		const samples = [
			"2వ యోహన్ 1:1",
			"2వ. యోహన్ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (wsg)", () => {
		assert.equal(p.parse("3వ యోహన్ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3వ. యోహన్ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (wsg)", () => {
		const samples = [
			"3వ యోహన్ 1:1",
			"3వ. యోహన్ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (wsg)", () => {
		assert.equal(p.parse("యోహన్ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (wsg)", () => {
		const samples = [
			"యోహన్ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (wsg)", () => {
		assert.equal(p.parse("అపొ. కా. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (wsg)", () => {
		const samples = [
			"అపొ. కా. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (wsg)", () => {
		assert.equal(p.parse("రోమ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (wsg)", () => {
		const samples = [
			"రోమ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (wsg)", () => {
		assert.equal(p.parse("1వ కొరంతి 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1వ. కొరంతి 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (wsg)", () => {
		const samples = [
			"1వ కొరంతి 1:1",
			"1వ. కొరంతి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (wsg)", () => {
		assert.equal(p.parse("2వ కొరంతి 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2వ. కొరంతి 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (wsg)", () => {
		const samples = [
			"2వ కొరంతి 1:1",
			"2వ. కొరంతి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (wsg)", () => {
		assert.equal(p.parse("కొలసి 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (wsg)", () => {
		const samples = [
			"కొలసి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (wsg)", () => {
		assert.equal(p.parse("గలతి 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (wsg)", () => {
		const samples = [
			"గలతి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (wsg)", () => {
		assert.equal(p.parse("ఎపెసి 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (wsg)", () => {
		const samples = [
			"ఎపెసి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (wsg)", () => {
		assert.equal(p.parse("పిలిపి 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (wsg)", () => {
		const samples = [
			"పిలిపి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (wsg)", () => {
		assert.equal(p.parse("1వ తెసలొనిక 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1వ. తెసలొనిక 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (wsg)", () => {
		const samples = [
			"1వ తెసలొనిక 1:1",
			"1వ. తెసలొనిక 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (wsg)", () => {
		assert.equal(p.parse("2వ తెసలొనిక 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2వ. తెసలొనిక 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (wsg)", () => {
		const samples = [
			"2వ తెసలొనిక 1:1",
			"2వ. తెసలొనిక 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (wsg)", () => {
		assert.equal(p.parse("1వ తిమొతి 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1వ. తిమొతి 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (wsg)", () => {
		const samples = [
			"1వ తిమొతి 1:1",
			"1వ. తిమొతి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (wsg)", () => {
		assert.equal(p.parse("2వ తిమొతి 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2వ. తిమొతి 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (wsg)", () => {
		const samples = [
			"2వ తిమొతి 1:1",
			"2వ. తిమొతి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (wsg)", () => {
		assert.equal(p.parse("తీతు 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (wsg)", () => {
		const samples = [
			"తీతు 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (wsg)", () => {
		assert.equal(p.parse("పిలెమోన్ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (wsg)", () => {
		const samples = [
			"పిలెమోన్ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (wsg)", () => {
		assert.equal(p.parse("హెబ్రి 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (wsg)", () => {
		const samples = [
			"హెబ్రి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (wsg)", () => {
		assert.equal(p.parse("యాకొబ్ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (wsg)", () => {
		const samples = [
			"యాకొబ్ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (wsg)", () => {
		assert.equal(p.parse("1వ పేతురు 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1వ. పేతురు 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (wsg)", () => {
		const samples = [
			"1వ పేతురు 1:1",
			"1వ. పేతురు 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (wsg)", () => {
		assert.equal(p.parse("2వ పేతురు 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2వ. పేతురు 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (wsg)", () => {
		const samples = [
			"2వ పేతురు 1:1",
			"2వ. పేతురు 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (wsg)", () => {
		assert.equal(p.parse("యూద 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (wsg)", () => {
		const samples = [
			"యూద 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (wsg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (wsg)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1వ యోహన్ - 3వ యోహన్").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1వ యోహన్ – 3వ యోహన్").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1వ యోహన్ — 3వ యోహన్").osis(), "1John.1-3John.1");
	});
});
