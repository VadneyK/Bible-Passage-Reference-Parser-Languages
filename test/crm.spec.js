import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/crm.js";

describe("Localized book Rev (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (crm)", () => {
		assert.equal(p.parse("ᑭᔅᑫᓕᑖᑯᑖᑫᐎᓐ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (crm)", () => {
		const samples = [
			"ᑭᔅᑫᓕᑖᑯᑖᑫᐎᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (crm)", () => {
		assert.equal(p.parse("ᐅᐸᓓᑭᔅ ᒫᑎᐤ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ᒫᑎᐤ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (crm)", () => {
		const samples = [
			"ᐅᐸᓓᑭᔅ ᒫᑎᐤ 1:1",
			"ᒫᑎᐤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (crm)", () => {
		assert.equal(p.parse("ᐅᐸᓓᑭᔅ ᒫᕐᒃ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ᒫᕐᒃ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (crm)", () => {
		const samples = [
			"ᐅᐸᓓᑭᔅ ᒫᕐᒃ 1:1",
			"ᒫᕐᒃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (crm)", () => {
		assert.equal(p.parse("ᐅᐸᓓᑭᔅ ᓘᒃ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ᓘᒃ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (crm)", () => {
		const samples = [
			"ᐅᐸᓓᑭᔅ ᓘᒃ 1:1",
			"ᓘᒃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (crm)", () => {
		assert.equal(p.parse("ᐅᐸᓓᑭᔅ ᒑᓐ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ᒑᓐ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (crm)", () => {
		const samples = [
			"ᐅᐸᓓᑭᔅ ᒑᓐ 1:1",
			"ᒑᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (crm)", () => {
		assert.equal(p.parse("ᓂᔥᑕᒻ ᒑᓐ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ᓂᔥᑕᒻ. ᒑᓐ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (crm)", () => {
		const samples = [
			"ᓂᔥᑕᒻ ᒑᓐ 1:1",
			"ᓂᔥᑕᒻ. ᒑᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (crm)", () => {
		assert.equal(p.parse("ᓂᔓ ᒑᓐ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ᓂᔓ. ᒑᓐ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (crm)", () => {
		const samples = [
			"ᓂᔓ ᒑᓐ 1:1",
			"ᓂᔓ. ᒑᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (crm)", () => {
		assert.equal(p.parse("ᓂᔅᑐ ᒑᓐ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("ᓂᔅᑐ. ᒑᓐ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (crm)", () => {
		const samples = [
			"ᓂᔅᑐ ᒑᓐ 1:1",
			"ᓂᔅᑐ. ᒑᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (crm)", () => {
		assert.equal(p.parse("ᐊᐸᔅᑕᓚᒃ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (crm)", () => {
		const samples = [
			"ᐊᐸᔅᑕᓚᒃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (crm)", () => {
		assert.equal(p.parse("ᕈᒪᓇ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (crm)", () => {
		const samples = [
			"ᕈᒪᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (crm)", () => {
		assert.equal(p.parse("ᓂᔥᑕᒻ ᑯᕆᓐᑎᐊᓇ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᓂᔥᑕᒻ ᑯᕆᓐᑎᔮᓇ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᓂᔥᑕᒻ. ᑯᕆᓐᑎᐊᓇ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᓂᔥᑕᒻ. ᑯᕆᓐᑎᔮᓇ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (crm)", () => {
		const samples = [
			"ᓂᔥᑕᒻ ᑯᕆᓐᑎᐊᓇ 1:1",
			"ᓂᔥᑕᒻ ᑯᕆᓐᑎᔮᓇ 1:1",
			"ᓂᔥᑕᒻ. ᑯᕆᓐᑎᐊᓇ 1:1",
			"ᓂᔥᑕᒻ. ᑯᕆᓐᑎᔮᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (crm)", () => {
		assert.equal(p.parse("ᓂᔓ ᑯᕆᓐᑎᐊᓇ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ᓂᔓ. ᑯᕆᓐᑎᐊᓇ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (crm)", () => {
		const samples = [
			"ᓂᔓ ᑯᕆᓐᑎᐊᓇ 1:1",
			"ᓂᔓ. ᑯᕆᓐᑎᐊᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (crm)", () => {
		assert.equal(p.parse("ᑯᓚᔑᔭᓇ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (crm)", () => {
		const samples = [
			"ᑯᓚᔑᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (crm)", () => {
		assert.equal(p.parse("ᑲᓓᔕᐊᓇ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (crm)", () => {
		const samples = [
			"ᑲᓓᔕᐊᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (crm)", () => {
		assert.equal(p.parse("ᐃᐱᓯᔭᓇ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (crm)", () => {
		const samples = [
			"ᐃᐱᓯᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (crm)", () => {
		assert.equal(p.parse("ᐱᓕᐱᔭᓇ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (crm)", () => {
		const samples = [
			"ᐱᓕᐱᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (crm)", () => {
		assert.equal(p.parse("ᓂᔥᑕᒻ ᑌᓴᓗᓂᔭᓇ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ᓂᔥᑕᒻ. ᑌᓴᓗᓂᔭᓇ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (crm)", () => {
		const samples = [
			"ᓂᔥᑕᒻ ᑌᓴᓗᓂᔭᓇ 1:1",
			"ᓂᔥᑕᒻ. ᑌᓴᓗᓂᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (crm)", () => {
		assert.equal(p.parse("ᓂᔓ ᑌᓴᓗᓂᔭᓇ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ᓂᔓ. ᑌᓴᓗᓂᔭᓇ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (crm)", () => {
		const samples = [
			"ᓂᔓ ᑌᓴᓗᓂᔭᓇ 1:1",
			"ᓂᔓ. ᑌᓴᓗᓂᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (crm)", () => {
		assert.equal(p.parse("ᓂᔥᑕᒻ ᑎᒧᑎ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ᓂᔥᑕᒻ. ᑎᒧᑎ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (crm)", () => {
		const samples = [
			"ᓂᔥᑕᒻ ᑎᒧᑎ 1:1",
			"ᓂᔥᑕᒻ. ᑎᒧᑎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (crm)", () => {
		assert.equal(p.parse("ᓂᔓ ᑎᒧᑎ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ᓂᔓ. ᑎᒧᑎ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (crm)", () => {
		const samples = [
			"ᓂᔓ ᑎᒧᑎ 1:1",
			"ᓂᔓ. ᑎᒧᑎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (crm)", () => {
		assert.equal(p.parse("ᑕᐃᑕᔅ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (crm)", () => {
		const samples = [
			"ᑕᐃᑕᔅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (crm)", () => {
		assert.equal(p.parse("ᐹᐃᓕᒪᓐ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (crm)", () => {
		const samples = [
			"ᐹᐃᓕᒪᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (crm)", () => {
		assert.equal(p.parse("ᐦᐃᑉᕉᐗ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (crm)", () => {
		const samples = [
			"ᐦᐃᑉᕉᐗ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (crm)", () => {
		assert.equal(p.parse("ᒉᒻᔅ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (crm)", () => {
		const samples = [
			"ᒉᒻᔅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (crm)", () => {
		assert.equal(p.parse("ᓂᔥᑕᒻ ᐱᑕᕐ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓂᔥᑕᒻ. ᐱᑕᕐ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (crm)", () => {
		const samples = [
			"ᓂᔥᑕᒻ ᐱᑕᕐ 1:1",
			"ᓂᔥᑕᒻ. ᐱᑕᕐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (crm)", () => {
		assert.equal(p.parse("ᓂᔓ ᐱᑕᕐ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ᓂᔓ. ᐱᑕᕐ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (crm)", () => {
		const samples = [
			"ᓂᔓ ᐱᑕᕐ 1:1",
			"ᓂᔓ. ᐱᑕᕐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (crm)", () => {
		assert.equal(p.parse("ᒎᑦ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (crm)", () => {
		const samples = [
			"ᒎᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (crm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (crm)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ᓂᔥᑕᒻ ᒑᓐ - ᓂᔅᑐ ᒑᓐ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ᓂᔥᑕᒻ ᒑᓐ – ᓂᔅᑐ ᒑᓐ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ᓂᔥᑕᒻ ᒑᓐ — ᓂᔅᑐ ᒑᓐ").osis(), "1John.1-3John.1");
	});
});
