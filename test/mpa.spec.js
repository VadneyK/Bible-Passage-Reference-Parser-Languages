import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mpa.js";

describe("Localized book Rev (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mpa)", () => {
		assert.equal(p.parse("Uyekuliku 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Uyek 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mpa)", () => {
		const samples = [
			"Uyekuliku 1:1",
			"Uyek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mpa)", () => {
		assert.equal(p.parse("Matayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mata 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mpa)", () => {
		const samples = [
			"Matayo 1:1",
			"Mata 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mpa)", () => {
		assert.equal(p.parse("Mako 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mpa)", () => {
		const samples = [
			"Mako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mpa)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mpa)", () => {
		const samples = [
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mpa)", () => {
		assert.equal(p.parse("1 Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoha 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoha 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mpa)", () => {
		const samples = [
			"1 Yohana 1:1",
			"1 Yoha 1:1",
			"1. Yohana 1:1",
			"1. Yoha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mpa)", () => {
		assert.equal(p.parse("2 Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoha 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoha 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mpa)", () => {
		const samples = [
			"2 Yohana 1:1",
			"2 Yoha 1:1",
			"2. Yohana 1:1",
			"2. Yoha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mpa)", () => {
		assert.equal(p.parse("3 Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoha 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yoha 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mpa)", () => {
		const samples = [
			"3 Yohana 1:1",
			"3 Yoha 1:1",
			"3. Yohana 1:1",
			"3. Yoha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mpa)", () => {
		assert.equal(p.parse("Yohana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoha 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mpa)", () => {
		const samples = [
			"Yohana 1:1",
			"Yoha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mpa)", () => {
		assert.equal(p.parse("Matendu 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mate 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mpa)", () => {
		const samples = [
			"Matendu 1:1",
			"Mate 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mpa)", () => {
		assert.equal(p.parse("Bhalumi 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Bham 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mpa)", () => {
		const samples = [
			"Bhalumi 1:1",
			"Bham 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mpa)", () => {
		assert.equal(p.parse("1 Bhakolinso 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Bhako 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Bhakolinso 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Bhako 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mpa)", () => {
		const samples = [
			"1 Bhakolinso 1:1",
			"1 Bhako 1:1",
			"1. Bhakolinso 1:1",
			"1. Bhako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mpa)", () => {
		assert.equal(p.parse("2 Bhakolinso 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Bhako 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Bhakolinso 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Bhako 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mpa)", () => {
		const samples = [
			"2 Bhakolinso 1:1",
			"2 Bhako 1:1",
			"2. Bhakolinso 1:1",
			"2. Bhako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mpa)", () => {
		assert.equal(p.parse("Bhakolosai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Bhako 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mpa)", () => {
		const samples = [
			"Bhakolosai 1:1",
			"Bhako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mpa)", () => {
		assert.equal(p.parse("Bhagalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Bhag 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mpa)", () => {
		const samples = [
			"Bhagalatia 1:1",
			"Bhag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mpa)", () => {
		assert.equal(p.parse("Bhaefeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Bhae 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mpa)", () => {
		const samples = [
			"Bhaefeso 1:1",
			"Bhae 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mpa)", () => {
		assert.equal(p.parse("Bhafilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Bhaf 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mpa)", () => {
		const samples = [
			"Bhafilipi 1:1",
			"Bhaf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mpa)", () => {
		assert.equal(p.parse("1 Bhasesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Bhas 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Bhasesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Bhas 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mpa)", () => {
		const samples = [
			"1 Bhasesalonike 1:1",
			"1 Bhas 1:1",
			"1. Bhasesalonike 1:1",
			"1. Bhas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mpa)", () => {
		assert.equal(p.parse("2 Bhasesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Bhas 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Bhasesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Bhas 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mpa)", () => {
		const samples = [
			"2 Bhasesalonike 1:1",
			"2 Bhas 1:1",
			"2. Bhasesalonike 1:1",
			"2. Bhas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mpa)", () => {
		assert.equal(p.parse("1 Timoseo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoseo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mpa)", () => {
		const samples = [
			"1 Timoseo 1:1",
			"1 Timo 1:1",
			"1. Timoseo 1:1",
			"1. Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mpa)", () => {
		assert.equal(p.parse("2 Timoseo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoseo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mpa)", () => {
		const samples = [
			"2 Timoseo 1:1",
			"2 Timo 1:1",
			"2. Timoseo 1:1",
			"2. Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mpa)", () => {
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mpa)", () => {
		const samples = [
			"Titu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mpa)", () => {
		assert.equal(p.parse("Filimone 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fili 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mpa)", () => {
		const samples = [
			"Filimone 1:1",
			"Fili 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mpa)", () => {
		assert.equal(p.parse("Bhaebulania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Bha 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mpa)", () => {
		const samples = [
			"Bhaebulania 1:1",
			"Bha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mpa)", () => {
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yako 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mpa)", () => {
		const samples = [
			"Yakobo 1:1",
			"Yako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mpa)", () => {
		assert.equal(p.parse("1 Petulu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petulu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petu 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mpa)", () => {
		const samples = [
			"1 Petulu 1:1",
			"1 Petu 1:1",
			"1. Petulu 1:1",
			"1. Petu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mpa)", () => {
		assert.equal(p.parse("2 Petulu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petulu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petu 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mpa)", () => {
		const samples = [
			"2 Petulu 1:1",
			"2 Petu 1:1",
			"2. Petulu 1:1",
			"2. Petu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mpa)", () => {
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mpa)", () => {
		const samples = [
			"Yuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mpa)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mpa)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohana - 3 Yohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohana – 3 Yohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohana — 3 Yohana").osis(), "1John.1-3John.1");
	});
});
