import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bns.js";

describe("Localized book Gen (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (bns)", () => {
		assert.equal(p.parse("- उत्पत्ति 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("- उत. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (bns)", () => {
		const samples = [
			"- उत्पत्ति 1:1",
			"- उत. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bns)", () => {
		assert.equal(p.parse("- यूहन्‍ना के दरसन कौ खुलासा 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("- यूहन्‍ना कौ दरसन 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bns)", () => {
		const samples = [
			"- यूहन्‍ना के दरसन कौ खुलासा 1:1",
			"- यूहन्‍ना कौ दरसन 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (bns)", () => {
		assert.equal(p.parse("- यहोशू 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("- यहो. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (bns)", () => {
		const samples = [
			"- यहोशू 1:1",
			"- यहो. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (bns)", () => {
		assert.equal(p.parse("- पैलो इतिहास 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("- 1 इति. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (bns)", () => {
		const samples = [
			"- पैलो इतिहास 1:1",
			"- 1 इति. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (bns)", () => {
		assert.equal(p.parse("- नहेम्याह 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("- नहे. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (bns)", () => {
		const samples = [
			"- नहेम्याह 1:1",
			"- नहे. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (bns)", () => {
		assert.equal(p.parse("- एस्तेर 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("- एस. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (bns)", () => {
		const samples = [
			"- एस्तेर 1:1",
			"- एस. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (bns)", () => {
		assert.equal(p.parse("- योना 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (bns)", () => {
		const samples = [
			"- योना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bns)", () => {
		assert.equal(p.parse("- मत्ती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bns)", () => {
		const samples = [
			"- मत्ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bns)", () => {
		assert.equal(p.parse("- मरकुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("- मर. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bns)", () => {
		const samples = [
			"- मरकुस 1:1",
			"- मर. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bns)", () => {
		assert.equal(p.parse("- लूका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bns)", () => {
		const samples = [
			"- लूका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bns)", () => {
		assert.equal(p.parse("- 1 यूहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("- 1 यूह. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bns)", () => {
		const samples = [
			"- 1 यूहन्‍ना 1:1",
			"- 1 यूह. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bns)", () => {
		assert.equal(p.parse("- 2 यूहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("- 2 यूह. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bns)", () => {
		const samples = [
			"- 2 यूहन्‍ना 1:1",
			"- 2 यूह. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bns)", () => {
		assert.equal(p.parse("- 3 यूहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("- 3 यूह. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bns)", () => {
		const samples = [
			"- 3 यूहन्‍ना 1:1",
			"- 3 यूह. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bns)", () => {
		assert.equal(p.parse("- यूहन्‍ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("- यूह. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bns)", () => {
		const samples = [
			"- यूहन्‍ना 1:1",
			"- यूह. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bns)", () => {
		assert.equal(p.parse("- प्रेरितन के काम 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("- प्रेरि. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bns)", () => {
		const samples = [
			"- प्रेरितन के काम 1:1",
			"- प्रेरि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bns)", () => {
		assert.equal(p.parse("- रोमियों 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("- रोमि. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bns)", () => {
		const samples = [
			"- रोमियों 1:1",
			"- रोमि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bns)", () => {
		assert.equal(p.parse("- पैली कुरिन्थियों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("- 1 कुरि. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bns)", () => {
		const samples = [
			"- पैली कुरिन्थियों 1:1",
			"- 1 कुरि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bns)", () => {
		assert.equal(p.parse("- दूसरी कुरिन्थियों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("- 2 कुरि. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bns)", () => {
		const samples = [
			"- दूसरी कुरिन्थियों 1:1",
			"- 2 कुरि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bns)", () => {
		assert.equal(p.parse("- कुलुस्सियों 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("- कुलु. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bns)", () => {
		const samples = [
			"- कुलुस्सियों 1:1",
			"- कुलु. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bns)", () => {
		assert.equal(p.parse("- गलतियों 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("- गल. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bns)", () => {
		const samples = [
			"- गलतियों 1:1",
			"- गल. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bns)", () => {
		assert.equal(p.parse("- इफिसियों 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("- इफि. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bns)", () => {
		const samples = [
			"- इफिसियों 1:1",
			"- इफि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bns)", () => {
		assert.equal(p.parse("- फिलिप्पियों 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("- फिलि. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bns)", () => {
		const samples = [
			"- फिलिप्पियों 1:1",
			"- फिलि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bns)", () => {
		assert.equal(p.parse("- 1 थिस्सलुनीकियों 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("- 1 थिस्स. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bns)", () => {
		const samples = [
			"- 1 थिस्सलुनीकियों 1:1",
			"- 1 थिस्स. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bns)", () => {
		assert.equal(p.parse("- 2 थिस्सलुनीकियों 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("- 2 थिस्स. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bns)", () => {
		const samples = [
			"- 2 थिस्सलुनीकियों 1:1",
			"- 2 थिस्स. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bns)", () => {
		assert.equal(p.parse("- 1 तीमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("- 1 तीमु. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bns)", () => {
		const samples = [
			"- 1 तीमुथियुस 1:1",
			"- 1 तीमु. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bns)", () => {
		assert.equal(p.parse("- 2 तीमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("- 2 तीमु. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bns)", () => {
		const samples = [
			"- 2 तीमुथियुस 1:1",
			"- 2 तीमु. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bns)", () => {
		assert.equal(p.parse("- तीतु. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("- तीतुस 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bns)", () => {
		const samples = [
			"- तीतु. 1:1",
			"- तीतुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bns)", () => {
		assert.equal(p.parse("- फिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("- फिले. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bns)", () => {
		const samples = [
			"- फिलेमोन 1:1",
			"- फिले. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bns)", () => {
		assert.equal(p.parse("- इब्रानियों 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("- इब्रा. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bns)", () => {
		const samples = [
			"- इब्रानियों 1:1",
			"- इब्रा. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bns)", () => {
		assert.equal(p.parse("- याकू. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("- याकूब 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bns)", () => {
		const samples = [
			"- याकू. 1:1",
			"- याकूब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bns)", () => {
		assert.equal(p.parse("- 1 पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("- 1 पत. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bns)", () => {
		const samples = [
			"- 1 पतरस 1:1",
			"- 1 पत. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bns)", () => {
		assert.equal(p.parse("- 2 पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("- 2 पत. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bns)", () => {
		const samples = [
			"- 2 पतरस 1:1",
			"- 2 पत. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bns)", () => {
		assert.equal(p.parse("- यहूदा 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bns)", () => {
		const samples = [
			"- यहूदा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bns)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bns)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("- 1 यूहन्‍ना - - 3 यूहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("- 1 यूहन्‍ना – - 3 यूहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("- 1 यूहन्‍ना — - 3 यूहन्‍ना").osis(), "1John.1-3John.1");
	});
});
