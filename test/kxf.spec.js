import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kxf.js";

describe("Localized book Gen (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kxf)", () => {
		assert.equal(p.parse("Mǒhtûlû̌hǎhtûsa 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kxf)", () => {
		const samples = [
			"Mǒhtûlû̌hǎhtûsa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kxf)", () => {
		assert.equal(p.parse("Ta̤dǔlè̌lṳ̌htò̌ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ta̤dǔlè̌nǎ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kxf)", () => {
		const samples = [
			"Ta̤dǔlè̌lṳ̌htò̌ 1:1",
			"Ta̤dǔlè̌nǎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (kxf)", () => {
		assert.equal(p.parse("Htû̌sò̌htò̌ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ta̤htû̌sò̌ǐ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (kxf)", () => {
		const samples = [
			"Htû̌sò̌htò̌ 1:1",
			"Ta̤htû̌sò̌ǐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kxf)", () => {
		assert.equal(p.parse("Matè̌ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matěo 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kxf)", () => {
		const samples = [
			"Matè̌ 1:1",
			"Matěo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kxf)", () => {
		assert.equal(p.parse("Mǎ̤riko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Makǔ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kxf)", () => {
		const samples = [
			"Mǎ̤riko 1:1",
			"Makǔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kxf)", () => {
		assert.equal(p.parse("Lǔka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kxf)", () => {
		const samples = [
			"Lǔka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kxf)", () => {
		assert.equal(p.parse("Jowǎ̤ni̤ awǐlǒ tabǎ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Yṳ̂ha awǐlǒ tôbǎ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kxf)", () => {
		const samples = [
			"Jowǎ̤ni̤ awǐlǒ tabǎ 1:1",
			"Yṳ̂ha awǐlǒ tôbǎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kxf)", () => {
		assert.equal(p.parse("Jowǎ̤ni̤ ginǐ̤bǎ tabǎ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Yṳ̂ha ginǐ̤bǎ tôbǎ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kxf)", () => {
		const samples = [
			"Jowǎ̤ni̤ ginǐ̤bǎ tabǎ 1:1",
			"Yṳ̂ha ginǐ̤bǎ tôbǎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kxf)", () => {
		assert.equal(p.parse("Jowǎ̤ni̤ subǎ tabǎ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Yṳ̂ha subǎ tôbǎ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kxf)", () => {
		const samples = [
			"Jowǎ̤ni̤ subǎ tabǎ 1:1",
			"Yṳ̂ha subǎ tôbǎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kxf)", () => {
		assert.equal(p.parse("Jowǎ̤ni̤ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yṳ̂ha 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kxf)", () => {
		const samples = [
			"Jowǎ̤ni̤ 1:1",
			"Yṳ̂ha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kxf)", () => {
		assert.equal(p.parse("Pwa̤nophû̌ toǒ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Pwa̤nophû̌ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kxf)", () => {
		const samples = [
			"Pwa̤nophû̌ toǒ 1:1",
			"Pwa̤nophû̌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kxf)", () => {
		assert.equal(p.parse("Rò̌mǎphû̌ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rṳ̂̌me̤ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kxf)", () => {
		const samples = [
			"Rò̌mǎphû̌ 1:1",
			"Rṳ̂̌me̤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kxf)", () => {
		assert.equal(p.parse("Kòrî̌tiaphû̌ awǐlǒ tabǎ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kôritu awǐlǒ tôbǎ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kxf)", () => {
		const samples = [
			"Kòrî̌tiaphû̌ awǐlǒ tabǎ 1:1",
			"Kôritu awǐlǒ tôbǎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kxf)", () => {
		assert.equal(p.parse("Kòrî̌tiaphû̌ ginǐ̤bǎ tabǎ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Kôritu ginǐ̤bǎ tôbǎ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kxf)", () => {
		const samples = [
			"Kòrî̌tiaphû̌ ginǐ̤bǎ tabǎ 1:1",
			"Kôritu ginǐ̤bǎ tôbǎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kxf)", () => {
		assert.equal(p.parse("Kòlò̌shiaphû̌ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kòlòtè̌ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kxf)", () => {
		const samples = [
			"Kòlò̌shiaphû̌ 1:1",
			"Kòlòtè̌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kxf)", () => {
		assert.equal(p.parse("Galatǐaphû̌ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatǐ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kxf)", () => {
		const samples = [
			"Galatǐaphû̌ 1:1",
			"Galatǐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kxf)", () => {
		assert.equal(p.parse("Ephè̌shiaphû̌ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ěphěsu 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kxf)", () => {
		const samples = [
			"Ephè̌shiaphû̌ 1:1",
			"Ěphěsu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kxf)", () => {
		assert.equal(p.parse("Phǐlǐpiaphû̌ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phǐlǐpǐ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kxf)", () => {
		const samples = [
			"Phǐlǐpiaphû̌ 1:1",
			"Phǐlǐpǐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kxf)", () => {
		assert.equal(p.parse("Tè̌shalò̌niaphû̌ awǐlǒ tabǎ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tîsalònǐ awǐlǒ tôbǎ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kxf)", () => {
		const samples = [
			"Tè̌shalò̌niaphû̌ awǐlǒ tabǎ 1:1",
			"Tîsalònǐ awǐlǒ tôbǎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kxf)", () => {
		assert.equal(p.parse("Tè̌shalò̌niaphû̌ ginǐ̤bǎ tabǎ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tîsalònǐ ginǐ̤bǎ tôbǎ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kxf)", () => {
		const samples = [
			"Tè̌shalò̌niaphû̌ ginǐ̤bǎ tabǎ 1:1",
			"Tîsalònǐ ginǐ̤bǎ tôbǎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kxf)", () => {
		assert.equal(p.parse("Timò̤̌te awǐlǒ tabǎ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Tîmôte awǐlǒ tôbǎ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kxf)", () => {
		const samples = [
			"Timò̤̌te awǐlǒ tabǎ 1:1",
			"Tîmôte awǐlǒ tôbǎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kxf)", () => {
		assert.equal(p.parse("Timò̤̌te ginǐ̤bǎ tabǎ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Tîmôte ginǐ̤bǎ tôbǎ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kxf)", () => {
		const samples = [
			"Timò̤̌te ginǐ̤bǎ tabǎ 1:1",
			"Tîmôte ginǐ̤bǎ tôbǎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kxf)", () => {
		assert.equal(p.parse("Tǐtu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tǐtǔ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kxf)", () => {
		const samples = [
			"Tǐtu 1:1",
			"Tǐtǔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kxf)", () => {
		assert.equal(p.parse("Phǐlǐmṳ̂ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Philemo 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kxf)", () => {
		const samples = [
			"Phǐlǐmṳ̂ 1:1",
			"Philemo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kxf)", () => {
		assert.equal(p.parse("Ebrephû̌ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrǔ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kxf)", () => {
		const samples = [
			"Ebrephû̌ 1:1",
			"Hebrǔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kxf)", () => {
		assert.equal(p.parse("Jǎgomo̤ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ya̤kû 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kxf)", () => {
		const samples = [
			"Jǎgomo̤ 1:1",
			"Ya̤kû 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kxf)", () => {
		assert.equal(p.parse("Petarǔ awǐlǒ tôbǎ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Petru awǐlǒ tabǎ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kxf)", () => {
		const samples = [
			"Petarǔ awǐlǒ tôbǎ 1:1",
			"Petru awǐlǒ tabǎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kxf)", () => {
		assert.equal(p.parse("Petarǔ ginǐ̤bǎ tôbǎ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Petru ginǐ̤bǎ tabǎ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kxf)", () => {
		const samples = [
			"Petarǔ ginǐ̤bǎ tôbǎ 1:1",
			"Petru ginǐ̤bǎ tabǎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kxf)", () => {
		assert.equal(p.parse("Yṳ̌da 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yǔda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kxf)", () => {
		const samples = [
			"Yṳ̌da 1:1",
			"Yǔda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kxf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kxf)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Jowǎ̤ni̤ awǐlǒ tabǎ - Jowǎ̤ni̤ subǎ tabǎ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Jowǎ̤ni̤ awǐlǒ tabǎ – Jowǎ̤ni̤ subǎ tabǎ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Jowǎ̤ni̤ awǐlǒ tabǎ — Jowǎ̤ni̤ subǎ tabǎ").osis(), "1John.1-3John.1");
	});
});
