import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/crl.js";

describe("Localized book Rev (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (crl)", () => {
		assert.equal(p.parse("ᒋᔅᒑᔨᐦᑖᑯᐦᑖᒑᐧᐃᓐ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (crl)", () => {
		const samples = [
			"ᒋᔅᒑᔨᐦᑖᑯᐦᑖᒑᐧᐃᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (crl)", () => {
		assert.equal(p.parse("ᒫᔪᐦᐧᑖᑦ ᒫᕠᔫ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ᒫᕠᔫ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (crl)", () => {
		const samples = [
			"ᒫᔪᐦᐧᑖᑦ ᒫᕠᔫ 1:1",
			"ᒫᕠᔫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (crl)", () => {
		assert.equal(p.parse("ᒫᔪᐦᐧᑖᑦ ᒫᕐᒃ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ᒫᕐᒃ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (crl)", () => {
		const samples = [
			"ᒫᔪᐦᐧᑖᑦ ᒫᕐᒃ 1:1",
			"ᒫᕐᒃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (crl)", () => {
		assert.equal(p.parse("ᒫᔪᐦᐧᑖᑦ ᓘᒃ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ᓘᒃ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (crl)", () => {
		const samples = [
			"ᒫᔪᐦᐧᑖᑦ ᓘᒃ 1:1",
			"ᓘᒃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (crl)", () => {
		assert.equal(p.parse("ᒫᔪᐦᐧᑖᑦ ᐧᒑᓐ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ᒞᓐ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (crl)", () => {
		const samples = [
			"ᒫᔪᐦᐧᑖᑦ ᐧᒑᓐ 1:1",
			"ᒞᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (crl)", () => {
		assert.equal(p.parse("ᓃᔥᑎᒻ ᐧᒑᓐ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ᓃᔥᑎᒻ. ᐧᒑᓐ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (crl)", () => {
		const samples = [
			"ᓃᔥᑎᒻ ᐧᒑᓐ 1:1",
			"ᓃᔥᑎᒻ. ᐧᒑᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (crl)", () => {
		assert.equal(p.parse("ᓃᔓ ᐧᒑᓐ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ᓃᔓ. ᐧᒑᓐ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (crl)", () => {
		const samples = [
			"ᓃᔓ ᐧᒑᓐ 1:1",
			"ᓃᔓ. ᐧᒑᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (crl)", () => {
		assert.equal(p.parse("ᓂᔥᑐ ᐧᒑᓐ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("ᓂᔥᑐ. ᐧᒑᓐ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (crl)", () => {
		const samples = [
			"ᓂᔥᑐ ᐧᒑᓐ 1:1",
			"ᓂᔥᑐ. ᐧᒑᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (crl)", () => {
		assert.equal(p.parse("ᐋᐧᐹᔅᑎᓕᒡ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ᐋᑆᔅᑎᓕᒡ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (crl)", () => {
		const samples = [
			"ᐋᐧᐹᔅᑎᓕᒡ 1:1",
			"ᐋᑆᔅᑎᓕᒡ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (crl)", () => {
		assert.equal(p.parse("ᐧᕌᒥᓐ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ᕎᒥᓐ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (crl)", () => {
		const samples = [
			"ᐧᕌᒥᓐ 1:1",
			"ᕎᒥᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (crl)", () => {
		assert.equal(p.parse("1 ᑯᕆᓐᕠᔨᓐ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᓃᔥᑎᒻ ᑯᕆᓐᕠᔨᓐ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᓃᔥᑎᒻ. ᑯᕆᓐᕠᔨᓐ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (crl)", () => {
		const samples = [
			"1 ᑯᕆᓐᕠᔨᓐ 1:1",
			"ᓃᔥᑎᒻ ᑯᕆᓐᕠᔨᓐ 1:1",
			"ᓃᔥᑎᒻ. ᑯᕆᓐᕠᔨᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (crl)", () => {
		assert.equal(p.parse("2 ᑯᕆᓐᕠᔨᓐ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ᓃᔓ ᑯᕆᓐᕠᔨᓐ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ᓃᔓ. ᑯᕆᓐᕠᔨᓐ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (crl)", () => {
		const samples = [
			"2 ᑯᕆᓐᕠᔨᓐ 1:1",
			"ᓃᔓ ᑯᕆᓐᕠᔨᓐ 1:1",
			"ᓃᔓ. ᑯᕆᓐᕠᔨᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (crl)", () => {
		assert.equal(p.parse("ᑯᐧᓛᓯᔨᓐ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (crl)", () => {
		const samples = [
			"ᑯᐧᓛᓯᔨᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (crl)", () => {
		assert.equal(p.parse("ᑳᓓᔑᔨᓐ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (crl)", () => {
		const samples = [
			"ᑳᓓᔑᔨᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (crl)", () => {
		assert.equal(p.parse("ᐄᕕᓰᔨᓐ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (crl)", () => {
		const samples = [
			"ᐄᕕᓰᔨᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (crl)", () => {
		assert.equal(p.parse("ᕕᓕᐱᔨᓐ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (crl)", () => {
		const samples = [
			"ᕕᓕᐱᔨᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (crl)", () => {
		assert.equal(p.parse("ᓃᔥᑎᒻ ᕞᓵᐧᓛᓃᔨᓐ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ᓃᔥᑎᒻ. ᕞᓵᐧᓛᓃᔨᓐ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (crl)", () => {
		const samples = [
			"ᓃᔥᑎᒻ ᕞᓵᐧᓛᓃᔨᓐ 1:1",
			"ᓃᔥᑎᒻ. ᕞᓵᐧᓛᓃᔨᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (crl)", () => {
		assert.equal(p.parse("ᓃᔓ ᕞᓵᐧᓛᓃᔨᓐ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ᓃᔓ. ᕞᓵᐧᓛᓃᔨᓐ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (crl)", () => {
		const samples = [
			"ᓃᔓ ᕞᓵᐧᓛᓃᔨᓐ 1:1",
			"ᓃᔓ. ᕞᓵᐧᓛᓃᔨᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (crl)", () => {
		assert.equal(p.parse("ᓃᔥᑎᒻ ᑎᒧᕢ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ᓃᔥᑎᒻ. ᑎᒧᕢ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (crl)", () => {
		const samples = [
			"ᓃᔥᑎᒻ ᑎᒧᕢ 1:1",
			"ᓃᔥᑎᒻ. ᑎᒧᕢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (crl)", () => {
		assert.equal(p.parse("ᓃᔓ ᑎᒧᕢ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ᓃᔓ. ᑎᒧᕢ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (crl)", () => {
		const samples = [
			"ᓃᔓ ᑎᒧᕢ 1:1",
			"ᓃᔓ. ᑎᒧᕢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (crl)", () => {
		assert.equal(p.parse("ᑖᐃᑎᔅ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (crl)", () => {
		const samples = [
			"ᑖᐃᑎᔅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (crl)", () => {
		assert.equal(p.parse("ᕙᐃᓖᒥᓐ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (crl)", () => {
		const samples = [
			"ᕙᐃᓖᒥᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (crl)", () => {
		assert.equal(p.parse("ᐦᐄᑉᕉ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (crl)", () => {
		const samples = [
			"ᐦᐄᑉᕉ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (crl)", () => {
		assert.equal(p.parse("ᒉᒥᔅ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (crl)", () => {
		const samples = [
			"ᒉᒥᔅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (crl)", () => {
		assert.equal(p.parse("ᓃᔥᑎᒻ ᐲᑎᕐ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓃᔥᑎᒻ. ᐲᑎᕐ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (crl)", () => {
		const samples = [
			"ᓃᔥᑎᒻ ᐲᑎᕐ 1:1",
			"ᓃᔥᑎᒻ. ᐲᑎᕐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (crl)", () => {
		assert.equal(p.parse("ᓃᔓ ᐲᑎᕐ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ᓃᔓ. ᐲᑎᕐ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (crl)", () => {
		const samples = [
			"ᓃᔓ ᐲᑎᕐ 1:1",
			"ᓃᔓ. ᐲᑎᕐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (crl)", () => {
		assert.equal(p.parse("ᒎᑦ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (crl)", () => {
		const samples = [
			"ᒎᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (crl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (crl)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ᓃᔥᑎᒻ ᐧᒑᓐ - ᓂᔥᑐ ᐧᒑᓐ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ᓃᔥᑎᒻ ᐧᒑᓐ – ᓂᔥᑐ ᐧᒑᓐ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ᓃᔥᑎᒻ ᐧᒑᓐ — ᓂᔥᑐ ᐧᒑᓐ").osis(), "1John.1-3John.1");
	});
});
