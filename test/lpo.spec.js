import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lpo.js";

describe("Localized book Rev (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lpo)", () => {
		assert.equal(p.parse("Ţŝǀ ŭǼ ųǼ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ţŝǀ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lpo)", () => {
		const samples = [
			"Ţŝǀ ŭǼ ųǼ 1:1",
			"Ţŝǀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lpo)", () => {
		assert.equal(p.parse("Ŭǖ ŧǓĢ ŭǏ Ūǥģ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ŦǓĢ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lpo)", () => {
		const samples = [
			"Ŭǖ ŧǓĢ ŭǏ Ūǥģ 1:1",
			"ŦǓĢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lpo)", () => {
		assert.equal(p.parse("Źƥƣ Ũǆ Ťǩģ ųǼ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Źƥƣ Ťǩģ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lpo)", () => {
		const samples = [
			"Źƥƣ Ũǆ Ťǩģ ųǼ 1:1",
			"Źƥƣ Ťǩģ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lpo)", () => {
		assert.equal(p.parse("Źƥƣ Ũǆ Ůǩģ ųǼ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Źƥƣ Ůǩģ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lpo)", () => {
		const samples = [
			"Źƥƣ Ũǆ Ůǩģ ųǼ 1:1",
			"Źƥƣ Ůǩģ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lpo)", () => {
		assert.equal(p.parse("Źƥƣ Ũǆ ųƿ ųǼ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Źƥƣ ųƿ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lpo)", () => {
		const samples = [
			"Źƥƣ Ũǆ ųƿ ųǼ 1:1",
			"Źƥƣ ųƿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lpo)", () => {
		assert.equal(p.parse("Źƥƣ Ũǆ ŭǏ Ūǥģ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Źƥƣ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lpo)", () => {
		const samples = [
			"Źƥƣ Ũǆ ŭǏ Ūǥģ 1:1",
			"Źƥƣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lpo)", () => {
		assert.equal(p.parse("Ťǁ ųǀ ŧŝƿ Űʊ ŭǩǔ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ťǁ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lpo)", () => {
		const samples = [
			"Ťǁ ųǀ ŧŝƿ Űʊ ŭǩǔ 1:1",
			"ťǁ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lpo)", () => {
		assert.equal(p.parse("ŪƩ Ŭǖ Ŵƿ Ťǩģ ųǼ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ŭǖ Ťǩģ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lpo)", () => {
		const samples = [
			"ŪƩ Ŭǖ Ŵƿ Ťǩģ ųǼ 1:1",
			"Ŭǖ Ťǩģ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lpo)", () => {
		assert.equal(p.parse("ŪƩ Ŭǖ Ŵƿ Ůǩģ ųǼ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Ŭǖ Ůǩģ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lpo)", () => {
		const samples = [
			"ŪƩ Ŭǖ Ŵƿ Ůǩģ ųǼ 1:1",
			"Ŭǖ Ůǩģ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lpo)", () => {
		assert.equal(p.parse("Źǩ Ŧǣ ųǧ ųǼ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ŧǣ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lpo)", () => {
		const samples = [
			"Źǩ Ŧǣ ųǧ ųǼ 1:1",
			"Ŧǣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lpo)", () => {
		assert.equal(p.parse("Ťŝǁƣ ųƯ Ŭǚ Ůǖģ ţƧ Ťǩģ ųǼ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ŤŝǁƢ ŤǩĢ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lpo)", () => {
		const samples = [
			"Ťŝǁƣ ųƯ Ŭǚ Ůǖģ ţƧ Ťǩģ ųǼ 1:1",
			"ŤŝǁƢ ŤǩĢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lpo)", () => {
		assert.equal(p.parse("Ťŝǁƣ ųƯ Ŭǚ Ůǖģ ţƧ Ůǩģ ųǼ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ŤŝǁƢ ŮǩĢ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lpo)", () => {
		const samples = [
			"Ťŝǁƣ ųƯ Ŭǚ Ůǖģ ţƧ Ůǩģ ųǼ 1:1",
			"ŤŝǁƢ ŮǩĢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lpo)", () => {
		assert.equal(p.parse("Ťǖģ ŭǚ Ťǵŝ Ťǩģ ųǼ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ťǖģ Ťǩģ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lpo)", () => {
		const samples = [
			"Ťǖģ ŭǚ Ťǵŝ Ťǩģ ųǼ 1:1",
			"Ťǖģ Ťǩģ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lpo)", () => {
		assert.equal(p.parse("Ťǖģ ŭǚ Ťǵŝ Ůǩģ ųǼ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Ťǖģ Ůǩģ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lpo)", () => {
		const samples = [
			"Ťǖģ ŭǚ Ťǵŝ Ůǩģ ųǼ 1:1",
			"Ťǖģ Ůǩģ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lpo)", () => {
		assert.equal(p.parse("Ťǖģ Ŵƿ ųǼ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Ŵƿ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lpo)", () => {
		const samples = [
			"Ťǖģ Ŵƿ ųǼ 1:1",
			"Ŵƿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lpo)", () => {
		assert.equal(p.parse("Ŧǘ Ŭǽ ŭǑ ųǼ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ŭǑ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lpo)", () => {
		const samples = [
			"Ŧǘ Ŭǽ ŭǑ ųǼ 1:1",
			"ŭǑ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lpo)", () => {
		assert.equal(p.parse("Ŭǽ ţƧ ŭǏ Ūǥģ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Ŭǽ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lpo)", () => {
		const samples = [
			"Ŭǽ ţƧ ŭǏ Ūǥģ 1:1",
			"Ŭǽ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lpo)", () => {
		assert.equal(p.parse("ŢƧ Ŭư Ťǵŝ ųǼ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ţƧ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lpo)", () => {
		const samples = [
			"ŢƧ Ŭư Ťǵŝ ųǼ 1:1",
			"ţƧ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lpo)", () => {
		assert.equal(p.parse("Ŭǖ Ťǵŝ ŭǏ Ūǥģ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Ťǵŝ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lpo)", () => {
		const samples = [
			"Ŭǖ Ťǵŝ ŭǏ Ūǥģ 1:1",
			"Ťǵŝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lpo)", () => {
		assert.equal(p.parse("Ŧǘ Ŭǭ Űǩ ųǼ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Ŧǘ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lpo)", () => {
		const samples = [
			"Ŧǘ Ŭǭ Űǩ ųǼ 1:1",
			"Ŧǘ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lpo)", () => {
		assert.equal(p.parse("Ÿǁ Űǚ Ŭǌ ųǼ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ŭǌ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lpo)", () => {
		const samples = [
			"Ÿǁ Űǚ Ŭǌ ųǼ 1:1",
			"Ŭǌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lpo)", () => {
		assert.equal(p.parse("ūƩ Ŭǚ Ÿǁ ųǼ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Ÿǁ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lpo)", () => {
		const samples = [
			"ūƩ Ŭǚ Ÿǁ ųǼ 1:1",
			"Ÿǁ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lpo)", () => {
		assert.equal(p.parse("Ŭǚ ŭǖ ųǼ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ŭǚ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lpo)", () => {
		const samples = [
			"Ŭǚ ŭǖ ųǼ 1:1",
			"Ŭǚ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lpo)", () => {
		assert.equal(p.parse("Źǖ ūǈ ųǼ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Źǖ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lpo)", () => {
		const samples = [
			"Źǖ ūǈ ųǼ 1:1",
			"Źǖ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lpo)", () => {
		assert.equal(p.parse("Űǩ Ŵǒ Ťǩģ ųǼ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Űǩ ŤǩĢ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lpo)", () => {
		const samples = [
			"Űǩ Ŵǒ Ťǩģ ųǼ 1:1",
			"Űǩ ŤǩĢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lpo)", () => {
		assert.equal(p.parse("Űǩ Ŵǒ Ůǩģ ųǼ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Űǩ ŮǩĢ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lpo)", () => {
		const samples = [
			"Űǩ Ŵǒ Ůǩģ ųǼ 1:1",
			"Űǩ ŮǩĢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lpo)", () => {
		assert.equal(p.parse("Źǚ Ŵǭ ųǼ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Źǚ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lpo)", () => {
		const samples = [
			"Źǚ Ŵǭ ųǼ 1:1",
			"Źǚ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (lpo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lpo)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Źƥƣ Ũǆ Ťǩģ ųǼ - Źƥƣ Ũǆ ųƿ ųǼ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Źƥƣ Ũǆ Ťǩģ ųǼ – Źƥƣ Ũǆ ųƿ ųǼ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Źƥƣ Ũǆ Ťǩģ ųǼ — Źƥƣ Ũǆ ųƿ ųǼ").osis(), "1John.1-3John.1");
	});
});
