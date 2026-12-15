import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gvr.js";

describe("Localized book Gen (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (gvr)", () => {
		assert.equal(p.parse("उत्पत्ति 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("उत 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (gvr)", () => {
		const samples = [
			"उत्पत्ति 1:1",
			"उत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (gvr)", () => {
		assert.equal(p.parse("प्रस्थान 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("प्रस 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (gvr)", () => {
		const samples = [
			"प्रस्थान 1:1",
			"प्रस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gvr)", () => {
		assert.equal(p.parse("दर्शन 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gvr)", () => {
		const samples = [
			"दर्शन 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (gvr)", () => {
		assert.equal(p.parse("रूथ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (gvr)", () => {
		const samples = [
			"रूथ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (gvr)", () => {
		assert.equal(p.parse("एस्तर 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("एस 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (gvr)", () => {
		const samples = [
			"एस्तर 1:1",
			"एस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (gvr)", () => {
		assert.equal(p.parse("भजनमैं 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("भज 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (gvr)", () => {
		const samples = [
			"भजनमैं 1:1",
			"भज 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (gvr)", () => {
		assert.equal(p.parse("हितोपदेश 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("हितो 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (gvr)", () => {
		const samples = [
			"हितोपदेश 1:1",
			"हितो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (gvr)", () => {
		assert.equal(p.parse("योना 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (gvr)", () => {
		const samples = [
			"योना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gvr)", () => {
		assert.equal(p.parse("मत्ती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gvr)", () => {
		const samples = [
			"मत्ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gvr)", () => {
		assert.equal(p.parse("मर्कूस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्क 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gvr)", () => {
		const samples = [
			"मर्कूस 1:1",
			"मर्क 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gvr)", () => {
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूक 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gvr)", () => {
		const samples = [
			"लूका 1:1",
			"लूक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gvr)", () => {
		assert.equal(p.parse("१ यूहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१ यूह 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. यूहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. यूह 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gvr)", () => {
		const samples = [
			"१ यूहन्‍ना 1:1",
			"१ यूह 1:1",
			"१. यूहन्‍ना 1:1",
			"१. यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gvr)", () => {
		assert.equal(p.parse("२ यूहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२ यूह 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. यूहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. यूह 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gvr)", () => {
		const samples = [
			"२ यूहन्‍ना 1:1",
			"२ यूह 1:1",
			"२. यूहन्‍ना 1:1",
			"२. यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gvr)", () => {
		assert.equal(p.parse("३ यूहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३ यूह 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. यूहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. यूह 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gvr)", () => {
		const samples = [
			"३ यूहन्‍ना 1:1",
			"३ यूह 1:1",
			"३. यूहन्‍ना 1:1",
			"३. यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gvr)", () => {
		assert.equal(p.parse("यूहन्‍ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूह 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (gvr)", () => {
		const samples = [
			"यूहन्‍ना 1:1",
			"यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gvr)", () => {
		assert.equal(p.parse("चेला चिब्मैंए केमैं 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("चिब्मैं 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gvr)", () => {
		const samples = [
			"चेला चिब्मैंए केमैं 1:1",
			"चिब्मैं 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gvr)", () => {
		assert.equal(p.parse("रोमी 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोम 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gvr)", () => {
		const samples = [
			"रोमी 1:1",
			"रोम 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gvr)", () => {
		assert.equal(p.parse("१ कोरिन्थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१ कोर 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोरिन्थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोर 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gvr)", () => {
		const samples = [
			"१ कोरिन्थी 1:1",
			"१ कोर 1:1",
			"१. कोरिन्थी 1:1",
			"१. कोर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gvr)", () => {
		assert.equal(p.parse("२ कोरिन्थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२ कोर 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोरिन्थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोर 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gvr)", () => {
		const samples = [
			"२ कोरिन्थी 1:1",
			"२ कोर 1:1",
			"२. कोरिन्थी 1:1",
			"२. कोर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gvr)", () => {
		assert.equal(p.parse("कलस्सी 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कल 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (gvr)", () => {
		const samples = [
			"कलस्सी 1:1",
			"कल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gvr)", () => {
		assert.equal(p.parse("गलाती 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gvr)", () => {
		const samples = [
			"गलाती 1:1",
			"गला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gvr)", () => {
		assert.equal(p.parse("एफिसी 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("एफि 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gvr)", () => {
		const samples = [
			"एफिसी 1:1",
			"एफि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gvr)", () => {
		assert.equal(p.parse("फिलिप्पी 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gvr)", () => {
		const samples = [
			"फिलिप्पी 1:1",
			"फिलि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gvr)", () => {
		assert.equal(p.parse("१ थेसलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१ थेस 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेसलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेस 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gvr)", () => {
		const samples = [
			"१ थेसलोनिकी 1:1",
			"१ थेस 1:1",
			"१. थेसलोनिकी 1:1",
			"१. थेस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gvr)", () => {
		assert.equal(p.parse("२ थेसलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२ थेस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेसलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेस 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gvr)", () => {
		const samples = [
			"२ थेसलोनिकी 1:1",
			"२ थेस 1:1",
			"२. थेसलोनिकी 1:1",
			"२. थेस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gvr)", () => {
		assert.equal(p.parse("१ तिमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१ तिमो 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमो 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gvr)", () => {
		const samples = [
			"१ तिमोथी 1:1",
			"१ तिमो 1:1",
			"१. तिमोथी 1:1",
			"१. तिमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gvr)", () => {
		assert.equal(p.parse("२ तिमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२ तिमो 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमो 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gvr)", () => {
		const samples = [
			"२ तिमोथी 1:1",
			"२ तिमो 1:1",
			"२. तिमोथी 1:1",
			"२. तिमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gvr)", () => {
		assert.equal(p.parse("तीतस 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीत 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gvr)", () => {
		const samples = [
			"तीतस 1:1",
			"तीत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gvr)", () => {
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिले 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gvr)", () => {
		const samples = [
			"फिलेमोन 1:1",
			"फिले 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gvr)", () => {
		assert.equal(p.parse("हिब्रू 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gvr)", () => {
		const samples = [
			"हिब्रू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gvr)", () => {
		assert.equal(p.parse("याकूब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याक 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gvr)", () => {
		const samples = [
			"याकूब 1:1",
			"याक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gvr)", () => {
		assert.equal(p.parse("१ पत्रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१ पत्र 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत्रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत्र 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gvr)", () => {
		const samples = [
			"१ पत्रुस 1:1",
			"१ पत्र 1:1",
			"१. पत्रुस 1:1",
			"१. पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gvr)", () => {
		assert.equal(p.parse("२ पत्रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२ पत्र 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत्रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत्र 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gvr)", () => {
		const samples = [
			"२ पत्रुस 1:1",
			"२ पत्र 1:1",
			"२. पत्रुस 1:1",
			"२. पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gvr)", () => {
		assert.equal(p.parse("यहू 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gvr)", () => {
		const samples = [
			"यहू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (gvr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gvr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ यूहन्‍ना - ३ यूहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ यूहन्‍ना – ३ यूहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ यूहन्‍ना — ३ यूहन्‍ना").osis(), "1John.1-3John.1");
	});
});
