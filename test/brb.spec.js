import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/brb.js";

describe("Localized book Gen (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (brb)", () => {
		assert.equal(p.parse("បាត់ អន់នួរៗ ពន់ឋើម 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("បអ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (brb)", () => {
		const samples = [
			"បាត់ អន់នួរៗ ពន់ឋើម 1:1",
			"បអ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (brb)", () => {
		assert.equal(p.parse("រូត 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("រត 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (brb)", () => {
		const samples = [
			"រូត 1:1",
			"រត 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (brb)", () => {
		assert.equal(p.parse("ព្រតឹះ ព្រនែ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ពព 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (brb)", () => {
		const samples = [
			"ព្រតឹះ ព្រនែ 1:1",
			"ពព 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (brb)", () => {
		assert.equal(p.parse("យ៉ូណះ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("យណ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (brb)", () => {
		const samples = [
			"យ៉ូណះ 1:1",
			"យណ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (brb)", () => {
		assert.equal(p.parse("ម៉ាថាយ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("មថ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (brb)", () => {
		const samples = [
			"ម៉ាថាយ 1:1",
			"មថ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (brb)", () => {
		assert.equal(p.parse("ម៉ាកុះ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("មក 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (brb)", () => {
		const samples = [
			"ម៉ាកុះ 1:1",
			"មក 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (brb)", () => {
		assert.equal(p.parse("លូកា 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("លក 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (brb)", () => {
		const samples = [
			"លូកា 1:1",
			"លក 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (brb)", () => {
		assert.equal(p.parse("កាន ពហាយ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("កព 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (brb)", () => {
		const samples = [
			"កាន ពហាយ 1:1",
			"កព 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (brb)", () => {
		assert.equal(p.parse("រ៉ូម 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (brb)", () => {
		const samples = [
			"រ៉ូម 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (brb)", () => {
		assert.equal(p.parse("១ កូរិនថុះ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("១. កូរិនថុះ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("១ករ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (brb)", () => {
		const samples = [
			"១ កូរិនថុះ 1:1",
			"១. កូរិនថុះ 1:1",
			"១ករ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (brb)", () => {
		assert.equal(p.parse("២ កូរិនថុះ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("២. កូរិនថុះ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("២ករ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (brb)", () => {
		const samples = [
			"២ កូរិនថុះ 1:1",
			"២. កូរិនថុះ 1:1",
			"២ករ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (brb)", () => {
		assert.equal(p.parse("កូឡុះ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("កូឡ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (brb)", () => {
		const samples = [
			"កូឡុះ 1:1",
			"កូឡ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (brb)", () => {
		assert.equal(p.parse("អ៊ែភែសូ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("អភ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (brb)", () => {
		const samples = [
			"អ៊ែភែសូ 1:1",
			"អភ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (brb)", () => {
		assert.equal(p.parse("ភីលីប 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ភីល 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (brb)", () => {
		const samples = [
			"ភីលីប 1:1",
			"ភីល 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (brb)", () => {
		assert.equal(p.parse("១ ធែសាឡូនិក 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("១ ធស 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("១. ធែសាឡូនិក 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("១. ធស 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (brb)", () => {
		const samples = [
			"១ ធែសាឡូនិក 1:1",
			"១ ធស 1:1",
			"១. ធែសាឡូនិក 1:1",
			"១. ធស 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (brb)", () => {
		assert.equal(p.parse("២ ធែសាឡូនិក 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("២ ធស 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("២. ធែសាឡូនិក 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("២. ធស 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (brb)", () => {
		const samples = [
			"២ ធែសាឡូនិក 1:1",
			"២ ធស 1:1",
			"២. ធែសាឡូនិក 1:1",
			"២. ធស 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (brb)", () => {
		assert.equal(p.parse("១ ធីម៉ូធែ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("១ ធម 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("១. ធីម៉ូធែ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("១. ធម 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (brb)", () => {
		const samples = [
			"១ ធីម៉ូធែ 1:1",
			"១ ធម 1:1",
			"១. ធីម៉ូធែ 1:1",
			"១. ធម 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (brb)", () => {
		assert.equal(p.parse("២ ធីម៉ូធែ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("២ ធម 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("២. ធីម៉ូធែ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("២. ធម 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (brb)", () => {
		const samples = [
			"២ ធីម៉ូធែ 1:1",
			"២ ធម 1:1",
			"២. ធីម៉ូធែ 1:1",
			"២. ធម 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (brb)", () => {
		assert.equal(p.parse("ទីតុះ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ទត 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (brb)", () => {
		const samples = [
			"ទីតុះ 1:1",
			"ទត 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (brb)", () => {
		assert.equal(p.parse("ភីលែម៉ូន 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ភល 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (brb)", () => {
		const samples = [
			"ភីលែម៉ូន 1:1",
			"ភល 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (brb)", () => {
		assert.equal(p.parse("យ៉ាគ់ យ៉ាកុប 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("យក 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (brb)", () => {
		const samples = [
			"យ៉ាគ់ យ៉ាកុប 1:1",
			"យក 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (brb)", () => {
		assert.equal(p.parse("១ ពត្រ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("១. ពត្រ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("តើម ប៊ឹង យ៉ាគ់ ពែត្រុះ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (brb)", () => {
		const samples = [
			"១ ពត្រ 1:1",
			"១. ពត្រ 1:1",
			"តើម ប៊ឹង យ៉ាគ់ ពែត្រុះ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (brb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (brb)", () => {
		assert.equal(p.parse("២ ពត្រ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("២. ពត្រ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("២ពែត្រុះ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (brb)", () => {
		const samples = [
			"២ ពត្រ 1:1",
			"២. ពត្រ 1:1",
			"២ពែត្រុះ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
