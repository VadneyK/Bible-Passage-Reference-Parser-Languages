import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nwb.js";

describe("Localized book Rev (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nwb)", () => {
		assert.equal(p.parse("ꞌꞌDukuyrilizadɩ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nwb)", () => {
		const samples = [
			"ꞌꞌDukuyrilizadɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nwb)", () => {
		assert.equal(p.parse("Matiee 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nwb)", () => {
		const samples = [
			"Matiee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nwb)", () => {
		assert.equal(p.parse("Maakɩ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nwb)", () => {
		const samples = [
			"Maakɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nwb)", () => {
		assert.equal(p.parse("Luukɩ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nwb)", () => {
		const samples = [
			"Luukɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nwb)", () => {
		assert.equal(p.parse("1 ꞌZaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ꞌZaan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nwb)", () => {
		const samples = [
			"1 ꞌZaan 1:1",
			"1. ꞌZaan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nwb)", () => {
		assert.equal(p.parse("2 ꞌZaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ꞌZaan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nwb)", () => {
		const samples = [
			"2 ꞌZaan 1:1",
			"2. ꞌZaan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nwb)", () => {
		assert.equal(p.parse("3 ꞌZaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ꞌZaan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nwb)", () => {
		const samples = [
			"3 ꞌZaan 1:1",
			"3. ꞌZaan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nwb)", () => {
		assert.equal(p.parse("ꞌZaan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nwb)", () => {
		const samples = [
			"ꞌZaan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nwb)", () => {
		assert.equal(p.parse("Nʋnʋkpli 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kpli 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nwb)", () => {
		const samples = [
			"Nʋnʋkpli 1:1",
			"Kpli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nwb)", () => {
		assert.equal(p.parse("ꞌWlɔmʋkɔmʋ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nwb)", () => {
		const samples = [
			"ꞌWlɔmʋkɔmʋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nwb)", () => {
		assert.equal(p.parse("1 Kɔlɛɛtɩkɔmʋ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kɔ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔlɛɛtɩkɔmʋ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nwb)", () => {
		const samples = [
			"1 Kɔlɛɛtɩkɔmʋ 1:1",
			"1 Kɔ 1:1",
			"1. Kɔlɛɛtɩkɔmʋ 1:1",
			"1. Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nwb)", () => {
		assert.equal(p.parse("2 Kɔlɛɛtɩkɔmʋ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kɔ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔlɛɛtɩkɔmʋ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nwb)", () => {
		const samples = [
			"2 Kɔlɛɛtɩkɔmʋ 1:1",
			"2 Kɔ 1:1",
			"2. Kɔlɛɛtɩkɔmʋ 1:1",
			"2. Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nwb)", () => {
		assert.equal(p.parse("Kolɔsʋkɔmʋ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nwb)", () => {
		const samples = [
			"Kolɔsʋkɔmʋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nwb)", () => {
		assert.equal(p.parse("Galasiikɔmʋ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nwb)", () => {
		const samples = [
			"Galasiikɔmʋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nwb)", () => {
		assert.equal(p.parse("Efɛɛzɩkɔmʋ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nwb)", () => {
		const samples = [
			"Efɛɛzɩkɔmʋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nwb)", () => {
		assert.equal(p.parse("Filiipʋkɔmʋ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nwb)", () => {
		const samples = [
			"Filiipʋkɔmʋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nwb)", () => {
		assert.equal(p.parse("1 Tesalonikɩkɔmʋ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonikɩkɔmʋ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nwb)", () => {
		const samples = [
			"1 Tesalonikɩkɔmʋ 1:1",
			"1. Tesalonikɩkɔmʋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nwb)", () => {
		assert.equal(p.parse("2 Tesalonikɩkɔmʋ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonikɩkɔmʋ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nwb)", () => {
		const samples = [
			"2 Tesalonikɩkɔmʋ 1:1",
			"2. Tesalonikɩkɔmʋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nwb)", () => {
		assert.equal(p.parse("1 Timotee 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotee 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nwb)", () => {
		const samples = [
			"1 Timotee 1:1",
			"1. Timotee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nwb)", () => {
		assert.equal(p.parse("2 Timotee 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotee 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nwb)", () => {
		const samples = [
			"2 Timotee 1:1",
			"2. Timotee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nwb)", () => {
		assert.equal(p.parse("Tiitɩ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nwb)", () => {
		const samples = [
			"Tiitɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nwb)", () => {
		assert.equal(p.parse("Filemɔɔ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nwb)", () => {
		const samples = [
			"Filemɔɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nwb)", () => {
		assert.equal(p.parse("Eblee 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nwb)", () => {
		const samples = [
			"Eblee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nwb)", () => {
		assert.equal(p.parse("Zaakɩ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nwb)", () => {
		const samples = [
			"Zaakɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nwb)", () => {
		assert.equal(p.parse("1 ꞌPiɛlɩ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ꞌPiɛlɩ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nwb)", () => {
		const samples = [
			"1 ꞌPiɛlɩ 1:1",
			"1. ꞌPiɛlɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nwb)", () => {
		assert.equal(p.parse("2 ꞌPiɛlɩ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ꞌPiɛlɩ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nwb)", () => {
		const samples = [
			"2 ꞌPiɛlɩ 1:1",
			"2. ꞌPiɛlɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nwb)", () => {
		assert.equal(p.parse("Ziidɩ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nwb)", () => {
		const samples = [
			"Ziidɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (nwb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nwb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ꞌZaan - 3 ꞌZaan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ꞌZaan – 3 ꞌZaan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ꞌZaan — 3 ꞌZaan").osis(), "1John.1-3John.1");
	});
});
