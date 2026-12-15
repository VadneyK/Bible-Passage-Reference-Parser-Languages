import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bfo.js";

describe("Localized book Rev (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bfo)", () => {
		assert.equal(p.parse("Miilfʋ Sɛbɛ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Miil 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bfo)", () => {
		const samples = [
			"Miilfʋ Sɛbɛ 1:1",
			"Miil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bfo)", () => {
		assert.equal(p.parse("Matie Sɛbɛ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bfo)", () => {
		const samples = [
			"Matie Sɛbɛ 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bfo)", () => {
		assert.equal(p.parse("Markɩ Sɛbɛ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bfo)", () => {
		const samples = [
			"Markɩ Sɛbɛ 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bfo)", () => {
		assert.equal(p.parse("Luki Sɛbɛ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lu 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bfo)", () => {
		const samples = [
			"Luki Sɛbɛ 1:1",
			"Lu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bfo)", () => {
		assert.equal(p.parse("1 Jã Sɛbɛ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jã 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jã Sɛbɛ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jã 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bfo)", () => {
		const samples = [
			"1 Jã Sɛbɛ 1:1",
			"1 Jã 1:1",
			"1. Jã Sɛbɛ 1:1",
			"1. Jã 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bfo)", () => {
		assert.equal(p.parse("2 Jã Sɛbɛ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jã 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jã Sɛbɛ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jã 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bfo)", () => {
		const samples = [
			"2 Jã Sɛbɛ 1:1",
			"2 Jã 1:1",
			"2. Jã Sɛbɛ 1:1",
			"2. Jã 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bfo)", () => {
		assert.equal(p.parse("3 Jã Sɛbɛ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jã 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jã Sɛbɛ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jã 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bfo)", () => {
		const samples = [
			"3 Jã Sɛbɛ 1:1",
			"3 Jã 1:1",
			"3. Jã Sɛbɛ 1:1",
			"3. Jã 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bfo)", () => {
		assert.equal(p.parse("Jã Sɛbɛ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jã 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bfo)", () => {
		const samples = [
			"Jã Sɛbɛ 1:1",
			"Jã 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bfo)", () => {
		assert.equal(p.parse("Nɩ-tʋnɩsɩ tʋmɔ Sɛbɛ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ntt 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bfo)", () => {
		const samples = [
			"Nɩ-tʋnɩsɩ tʋmɔ Sɛbɛ 1:1",
			"Ntt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bfo)", () => {
		assert.equal(p.parse("Orom Sɛbɛ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Or 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bfo)", () => {
		const samples = [
			"Orom Sɛbɛ 1:1",
			"Or 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bfo)", () => {
		assert.equal(p.parse("1 Kɔrɛ̃tɩ Sɛbɛ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kɔr 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔrɛ̃tɩ Sɛbɛ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔr 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bfo)", () => {
		const samples = [
			"1 Kɔrɛ̃tɩ Sɛbɛ 1:1",
			"1 Kɔr 1:1",
			"1. Kɔrɛ̃tɩ Sɛbɛ 1:1",
			"1. Kɔr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bfo)", () => {
		assert.equal(p.parse("2 Kɔrɛ̃tɩ Sɛbɛ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kɔr 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔrɛ̃tɩ Sɛbɛ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔr 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bfo)", () => {
		const samples = [
			"2 Kɔrɛ̃tɩ Sɛbɛ 1:1",
			"2 Kɔr 1:1",
			"2. Kɔrɛ̃tɩ Sɛbɛ 1:1",
			"2. Kɔr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bfo)", () => {
		assert.equal(p.parse("Kɔlɔsɩ Sɛbɛ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kɔl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bfo)", () => {
		const samples = [
			"Kɔlɔsɩ Sɛbɛ 1:1",
			"Kɔl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bfo)", () => {
		assert.equal(p.parse("Galatɩ Sɛbɛ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bfo)", () => {
		const samples = [
			"Galatɩ Sɛbɛ 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bfo)", () => {
		assert.equal(p.parse("Ɛfɛɛsɩ Sɛbɛ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛfɛ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bfo)", () => {
		const samples = [
			"Ɛfɛɛsɩ Sɛbɛ 1:1",
			"Ɛfɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bfo)", () => {
		assert.equal(p.parse("Fɩlɩpɩ Sɛbɛ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fɩlɩ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bfo)", () => {
		const samples = [
			"Fɩlɩpɩ Sɛbɛ 1:1",
			"Fɩlɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bfo)", () => {
		assert.equal(p.parse("1 Tɛsaloniki Sɛbɛ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tɛs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsaloniki Sɛbɛ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛs 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bfo)", () => {
		const samples = [
			"1 Tɛsaloniki Sɛbɛ 1:1",
			"1 Tɛs 1:1",
			"1. Tɛsaloniki Sɛbɛ 1:1",
			"1. Tɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bfo)", () => {
		assert.equal(p.parse("2 Tɛsaloniki Sɛbɛ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tɛs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsaloniki Sɛbɛ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛs 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bfo)", () => {
		const samples = [
			"2 Tɛsaloniki Sɛbɛ 1:1",
			"2 Tɛs 1:1",
			"2. Tɛsaloniki Sɛbɛ 1:1",
			"2. Tɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bfo)", () => {
		assert.equal(p.parse("1 Timote Sɛbɛ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote Sɛbɛ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bfo)", () => {
		const samples = [
			"1 Timote Sɛbɛ 1:1",
			"1 Tim 1:1",
			"1. Timote Sɛbɛ 1:1",
			"1. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bfo)", () => {
		assert.equal(p.parse("2 Timote Sɛbɛ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote Sɛbɛ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bfo)", () => {
		const samples = [
			"2 Timote Sɛbɛ 1:1",
			"2 Tim 1:1",
			"2. Timote Sɛbɛ 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bfo)", () => {
		assert.equal(p.parse("Tɩtɩ Sɛbɛ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tɩ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bfo)", () => {
		const samples = [
			"Tɩtɩ Sɛbɛ 1:1",
			"Tɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bfo)", () => {
		assert.equal(p.parse("Filemɔ̃ Sɛbɛ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bfo)", () => {
		const samples = [
			"Filemɔ̃ Sɛbɛ 1:1",
			"File 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bfo)", () => {
		assert.equal(p.parse("Eburo Sɛbɛ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bfo)", () => {
		const samples = [
			"Eburo Sɛbɛ 1:1",
			"Eb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bfo)", () => {
		assert.equal(p.parse("Jakɩ Sɛbɛ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bfo)", () => {
		const samples = [
			"Jakɩ Sɛbɛ 1:1",
			"Jak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bfo)", () => {
		assert.equal(p.parse("1 Pɩɛr Sɛbɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pɩ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pɩɛr Sɛbɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pɩ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bfo)", () => {
		const samples = [
			"1 Pɩɛr Sɛbɛ 1:1",
			"1 Pɩ 1:1",
			"1. Pɩɛr Sɛbɛ 1:1",
			"1. Pɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bfo)", () => {
		assert.equal(p.parse("2 Pɩɛr Sɛbɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pɩ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pɩɛr Sɛbɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pɩ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bfo)", () => {
		const samples = [
			"2 Pɩɛr Sɛbɛ 1:1",
			"2 Pɩ 1:1",
			"2. Pɩɛr Sɛbɛ 1:1",
			"2. Pɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bfo)", () => {
		assert.equal(p.parse("Judi Sɛbɛ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Ju 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bfo)", () => {
		const samples = [
			"Judi Sɛbɛ 1:1",
			"Ju 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bfo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bfo)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jã Sɛbɛ - 3 Jã Sɛbɛ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jã Sɛbɛ – 3 Jã Sɛbɛ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jã Sɛbɛ — 3 Jã Sɛbɛ").osis(), "1John.1-3John.1");
	});
});
