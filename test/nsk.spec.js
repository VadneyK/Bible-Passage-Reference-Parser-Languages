import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nsk.js";

describe("Localized book Gen (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (nsk)", () => {
		assert.equal(p.parse("ᒐᓂᓯᔅ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (nsk)", () => {
		const samples = [
			"ᒐᓂᓯᔅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (nsk)", () => {
		assert.equal(p.parse("ᐊᒃᓱᑕᔅ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (nsk)", () => {
		const samples = [
			"ᐊᒃᓱᑕᔅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nsk)", () => {
		assert.equal(p.parse("ᒋᔅᒐᔨᑕᑯᑕᒐᐅᓐ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nsk)", () => {
		const samples = [
			"ᒋᔅᒐᔨᑕᑯᑕᒐᐅᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (nsk)", () => {
		assert.equal(p.parse("ᑎᐱᑦ ᐅᓂᑭᒧᐅᓇ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (nsk)", () => {
		const samples = [
			"ᑎᐱᑦ ᐅᓂᑭᒧᐅᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nsk)", () => {
		assert.equal(p.parse("ᒪᑎᔪᐤ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nsk)", () => {
		const samples = [
			"ᒪᑎᔪᐤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nsk)", () => {
		assert.equal(p.parse("ᒪᕐᒃ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nsk)", () => {
		const samples = [
			"ᒪᕐᒃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nsk)", () => {
		assert.equal(p.parse("ᓗᒃ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nsk)", () => {
		const samples = [
			"ᓗᒃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nsk)", () => {
		assert.equal(p.parse("1 ᒠᓐ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ᒠᓐ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nsk)", () => {
		const samples = [
			"1 ᒠᓐ 1:1",
			"1. ᒠᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nsk)", () => {
		assert.equal(p.parse("2 ᒠᓐ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ᒠᓐ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nsk)", () => {
		const samples = [
			"2 ᒠᓐ 1:1",
			"2. ᒠᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nsk)", () => {
		assert.equal(p.parse("3 ᒠᓐ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ᒠᓐ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nsk)", () => {
		const samples = [
			"3 ᒠᓐ 1:1",
			"3. ᒠᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nsk)", () => {
		assert.equal(p.parse("ᒠᓐ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nsk)", () => {
		const samples = [
			"ᒠᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nsk)", () => {
		assert.equal(p.parse("ᐊᑈᔅᑕᓇᒡ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nsk)", () => {
		const samples = [
			"ᐊᑈᔅᑕᓇᒡ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nsk)", () => {
		assert.equal(p.parse("ᕈᒪᓇ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nsk)", () => {
		const samples = [
			"ᕈᒪᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nsk)", () => {
		assert.equal(p.parse("1 ᑯᕆᓐᑎᔭᓇ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ᑯᕆᓐᑎᔭᓇ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nsk)", () => {
		const samples = [
			"1 ᑯᕆᓐᑎᔭᓇ 1:1",
			"1. ᑯᕆᓐᑎᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nsk)", () => {
		assert.equal(p.parse("2 ᑯᕆᓐᑎᔭᓇ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ᑯᕆᓐᑎᔭᓇ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nsk)", () => {
		const samples = [
			"2 ᑯᕆᓐᑎᔭᓇ 1:1",
			"2. ᑯᕆᓐᑎᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nsk)", () => {
		assert.equal(p.parse("ᑯᓚᓯᔭᓇ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nsk)", () => {
		const samples = [
			"ᑯᓚᓯᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nsk)", () => {
		assert.equal(p.parse("ᑲᓚᓯᔭᓇ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nsk)", () => {
		const samples = [
			"ᑲᓚᓯᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nsk)", () => {
		assert.equal(p.parse("ᐃᐱᓯᔭᓇ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nsk)", () => {
		const samples = [
			"ᐃᐱᓯᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nsk)", () => {
		assert.equal(p.parse("ᐱᓕᐱᔭᓇ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nsk)", () => {
		const samples = [
			"ᐱᓕᐱᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nsk)", () => {
		assert.equal(p.parse("1 ᑕᓴᓗᓂᔭᓇ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ᑕᓴᓗᓂᔭᓇ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nsk)", () => {
		const samples = [
			"1 ᑕᓴᓗᓂᔭᓇ 1:1",
			"1. ᑕᓴᓗᓂᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nsk)", () => {
		assert.equal(p.parse("2 ᑕᓴᓗᓂᔭᓇ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ᑕᓴᓗᓂᔭᓇ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nsk)", () => {
		const samples = [
			"2 ᑕᓴᓗᓂᔭᓇ 1:1",
			"2. ᑕᓴᓗᓂᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nsk)", () => {
		assert.equal(p.parse("1 ᑎᒧᑎ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ᑎᒧᑎ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nsk)", () => {
		const samples = [
			"1 ᑎᒧᑎ 1:1",
			"1. ᑎᒧᑎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nsk)", () => {
		assert.equal(p.parse("2 ᑎᒧᑎ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ᑎᒧᑎ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nsk)", () => {
		const samples = [
			"2 ᑎᒧᑎ 1:1",
			"2. ᑎᒧᑎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nsk)", () => {
		assert.equal(p.parse("ᑕᐃᑕᔅ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nsk)", () => {
		const samples = [
			"ᑕᐃᑕᔅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nsk)", () => {
		assert.equal(p.parse("ᐸᐃᓕᒪᓐ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nsk)", () => {
		const samples = [
			"ᐸᐃᓕᒪᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nsk)", () => {
		assert.equal(p.parse("ᐃᑉᕈᐛ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nsk)", () => {
		const samples = [
			"ᐃᑉᕈᐛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nsk)", () => {
		assert.equal(p.parse("ᒋᒥᔅ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nsk)", () => {
		const samples = [
			"ᒋᒥᔅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nsk)", () => {
		assert.equal(p.parse("1 ᐱᑕᕐ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ᐱᑕᕐ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nsk)", () => {
		const samples = [
			"1 ᐱᑕᕐ 1:1",
			"1. ᐱᑕᕐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nsk)", () => {
		assert.equal(p.parse("2 ᐱᑕᕐ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ᐱᑕᕐ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nsk)", () => {
		const samples = [
			"2 ᐱᑕᕐ 1:1",
			"2. ᐱᑕᕐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nsk)", () => {
		assert.equal(p.parse("ᒍᑦ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nsk)", () => {
		const samples = [
			"ᒍᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (nsk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nsk)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ᒠᓐ - 3 ᒠᓐ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ᒠᓐ – 3 ᒠᓐ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ᒠᓐ — 3 ᒠᓐ").osis(), "1John.1-3John.1");
	});
});
