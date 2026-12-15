import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/krw.js";

describe("Localized book Rev (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (krw)", () => {
		assert.equal(p.parse("Wlɛfeleseɔn 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Wlf 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (krw)", () => {
		const samples = [
			"Wlɛfeleseɔn 1:1",
			"Wlf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (krw)", () => {
		assert.equal(p.parse("Matio 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (krw)", () => {
		const samples = [
			"Matio 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (krw)", () => {
		assert.equal(p.parse("Maɛ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Ma 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (krw)", () => {
		const samples = [
			"Maɛ 1:1",
			"Ma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (krw)", () => {
		assert.equal(p.parse("Luu 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lu 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (krw)", () => {
		const samples = [
			"Luu 1:1",
			"Lu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (krw)", () => {
		assert.equal(p.parse("1 Chɔɔn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Chn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Chɔɔn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Chn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (krw)", () => {
		const samples = [
			"1 Chɔɔn 1:1",
			"1 Chn 1:1",
			"1. Chɔɔn 1:1",
			"1. Chn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (krw)", () => {
		assert.equal(p.parse("2 Chɔɔn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Chn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Chɔɔn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Chn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (krw)", () => {
		const samples = [
			"2 Chɔɔn 1:1",
			"2 Chn 1:1",
			"2. Chɔɔn 1:1",
			"2. Chn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (krw)", () => {
		assert.equal(p.parse("3 Chɔɔn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Chn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Chɔɔn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Chn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (krw)", () => {
		const samples = [
			"3 Chɔɔn 1:1",
			"3 Chn 1:1",
			"3. Chɔɔn 1:1",
			"3. Chn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (krw)", () => {
		assert.equal(p.parse("Chɔɔn 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Chn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (krw)", () => {
		const samples = [
			"Chɔɔn 1:1",
			"Chn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (krw)", () => {
		assert.equal(p.parse("Nu̍-dɛ̍ᵻ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Nu̍ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (krw)", () => {
		const samples = [
			"Nu̍-dɛ̍ᵻ 1:1",
			"Nu̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (krw)", () => {
		assert.equal(p.parse("Wloma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Wlo 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (krw)", () => {
		const samples = [
			"Wloma 1:1",
			"Wlo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (krw)", () => {
		assert.equal(p.parse("1 Kɔwlɛntiɔn 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kɔ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔwlɛntiɔn 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (krw)", () => {
		const samples = [
			"1 Kɔwlɛntiɔn 1:1",
			"1 Kɔ 1:1",
			"1. Kɔwlɛntiɔn 1:1",
			"1. Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (krw)", () => {
		assert.equal(p.parse("2 Kɔwlɛntiɔn 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kɔ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔwlɛntiɔn 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (krw)", () => {
		const samples = [
			"2 Kɔwlɛntiɔn 1:1",
			"2 Kɔ 1:1",
			"2. Kɔwlɛntiɔn 1:1",
			"2. Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (krw)", () => {
		assert.equal(p.parse("Kalase 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kal 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (krw)", () => {
		const samples = [
			"Kalase 1:1",
			"Kal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (krw)", () => {
		assert.equal(p.parse("Kelesea 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kel 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (krw)", () => {
		const samples = [
			"Kelesea 1:1",
			"Kel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (krw)", () => {
		assert.equal(p.parse("Ɛfɛsɔ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛf 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (krw)", () => {
		const samples = [
			"Ɛfɛsɔ 1:1",
			"Ɛf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (krw)", () => {
		assert.equal(p.parse("Felepai 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fel 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (krw)", () => {
		const samples = [
			"Felepai 1:1",
			"Fel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (krw)", () => {
		assert.equal(p.parse("1 Tɛsoloniɔn 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tɛs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsoloniɔn 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛs 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (krw)", () => {
		const samples = [
			"1 Tɛsoloniɔn 1:1",
			"1 Tɛs 1:1",
			"1. Tɛsoloniɔn 1:1",
			"1. Tɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (krw)", () => {
		assert.equal(p.parse("2 Tɛsoloniɔn 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tɛs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsoloniɔn 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛs 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (krw)", () => {
		const samples = [
			"2 Tɛsoloniɔn 1:1",
			"2 Tɛs 1:1",
			"2. Tɛsoloniɔn 1:1",
			"2. Tɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (krw)", () => {
		assert.equal(p.parse("1 Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (krw)", () => {
		const samples = [
			"1 Timote 1:1",
			"1 Tim 1:1",
			"1. Timote 1:1",
			"1. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (krw)", () => {
		assert.equal(p.parse("2 Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (krw)", () => {
		const samples = [
			"2 Timote 1:1",
			"2 Tim 1:1",
			"2. Timote 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (krw)", () => {
		assert.equal(p.parse("Taitɔ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tai 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (krw)", () => {
		const samples = [
			"Taitɔ 1:1",
			"Tai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (krw)", () => {
		assert.equal(p.parse("Faɛlimɔ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (krw)", () => {
		const samples = [
			"Faɛlimɔ 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (krw)", () => {
		assert.equal(p.parse("Iblu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ib 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (krw)", () => {
		const samples = [
			"Iblu 1:1",
			"Ib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (krw)", () => {
		assert.equal(p.parse("Chiin 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Chi 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (krw)", () => {
		const samples = [
			"Chiin 1:1",
			"Chi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (krw)", () => {
		assert.equal(p.parse("1 Pitɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pitɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pt 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (krw)", () => {
		const samples = [
			"1 Pitɛ 1:1",
			"1 Pt 1:1",
			"1. Pitɛ 1:1",
			"1. Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (krw)", () => {
		assert.equal(p.parse("2 Pitɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pitɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pt 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (krw)", () => {
		const samples = [
			"2 Pitɛ 1:1",
			"2 Pt 1:1",
			"2. Pitɛ 1:1",
			"2. Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (krw)", () => {
		assert.equal(p.parse("Judi 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Ju 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (krw)", () => {
		const samples = [
			"Judi 1:1",
			"Ju 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (krw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (krw)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Chɔɔn - 3 Chɔɔn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Chɔɔn – 3 Chɔɔn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Chɔɔn — 3 Chɔɔn").osis(), "1John.1-3John.1");
	});
});
