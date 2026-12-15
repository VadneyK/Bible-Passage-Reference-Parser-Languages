import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/pkr.js";

describe("Localized book Rev (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (pkr)", () => {
		assert.equal(p.parse("ബെ്ളിപട്ട കാര്യ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (pkr)", () => {
		const samples = [
			"ബെ്ളിപട്ട കാര്യ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (pkr)", () => {
		assert.equal(p.parse("മത്തായി 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (pkr)", () => {
		const samples = [
			"മത്തായി 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (pkr)", () => {
		assert.equal(p.parse("മര്‌ക്കോസു 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (pkr)", () => {
		const samples = [
			"മര്‌ക്കോസു 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (pkr)", () => {
		assert.equal(p.parse("ലൂക്കോസു 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (pkr)", () => {
		const samples = [
			"ലൂക്കോസു 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (pkr)", () => {
		assert.equal(p.parse("1 ഓഗന്നാന് 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ഓഗന്നാന് 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (pkr)", () => {
		const samples = [
			"1 ഓഗന്നാന് 1:1",
			"1. ഓഗന്നാന് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (pkr)", () => {
		assert.equal(p.parse("2 ഓഗന്നാന് 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ഓഗന്നാന് 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (pkr)", () => {
		const samples = [
			"2 ഓഗന്നാന് 1:1",
			"2. ഓഗന്നാന് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (pkr)", () => {
		assert.equal(p.parse("3 ഓഗന്നാന് 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ഓഗന്നാന് 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (pkr)", () => {
		const samples = [
			"3 ഓഗന്നാന് 1:1",
			"3. ഓഗന്നാന് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (pkr)", () => {
		assert.equal(p.parse("ഓഗന്നാന് 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (pkr)", () => {
		const samples = [
			"ഓഗന്നാന് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (pkr)", () => {
		assert.equal(p.parse("അപ്പോസുത്തലാര് 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (pkr)", () => {
		const samples = [
			"അപ്പോസുത്തലാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (pkr)", () => {
		assert.equal(p.parse("റോമഗാറാര് 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (pkr)", () => {
		const samples = [
			"റോമഗാറാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (pkr)", () => {
		assert.equal(p.parse("1 കൊരിന്ത്യഗാറാര് 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. കൊരിന്ത്യഗാറാര് 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (pkr)", () => {
		const samples = [
			"1 കൊരിന്ത്യഗാറാര് 1:1",
			"1. കൊരിന്ത്യഗാറാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (pkr)", () => {
		assert.equal(p.parse("2 കൊരിന്ത്യഗാറാര് 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. കൊരിന്ത്യഗാറാര് 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (pkr)", () => {
		const samples = [
			"2 കൊരിന്ത്യഗാറാര് 1:1",
			"2. കൊരിന്ത്യഗാറാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (pkr)", () => {
		assert.equal(p.parse("കൊലേസ്യഗാറാര് 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (pkr)", () => {
		const samples = [
			"കൊലേസ്യഗാറാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (pkr)", () => {
		assert.equal(p.parse("ഗലാത്ത്യഗാറാര് 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (pkr)", () => {
		const samples = [
			"ഗലാത്ത്യഗാറാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (pkr)", () => {
		assert.equal(p.parse("എപസോസുഗാറാര് 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (pkr)", () => {
		const samples = [
			"എപസോസുഗാറാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (pkr)", () => {
		assert.equal(p.parse("പിലിപ്പ്യഗാറാര് 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (pkr)", () => {
		const samples = [
			"പിലിപ്പ്യഗാറാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (pkr)", () => {
		assert.equal(p.parse("1 തെസെലോനിക്ക്യഗാറാര് 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. തെസെലോനിക്ക്യഗാറാര് 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (pkr)", () => {
		const samples = [
			"1 തെസെലോനിക്ക്യഗാറാര് 1:1",
			"1. തെസെലോനിക്ക്യഗാറാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (pkr)", () => {
		assert.equal(p.parse("2 തെസെലോനിക്ക്യഗാറാര് 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. തെസെലോനിക്ക്യഗാറാര് 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (pkr)", () => {
		const samples = [
			"2 തെസെലോനിക്ക്യഗാറാര് 1:1",
			"2. തെസെലോനിക്ക്യഗാറാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (pkr)", () => {
		assert.equal(p.parse("1 തിമിത്തോസു 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. തിമിത്തോസു 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (pkr)", () => {
		const samples = [
			"1 തിമിത്തോസു 1:1",
			"1. തിമിത്തോസു 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (pkr)", () => {
		assert.equal(p.parse("2 തിമിത്തോസു 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. തിമിത്തോസു 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (pkr)", () => {
		const samples = [
			"2 തിമിത്തോസു 1:1",
			"2. തിമിത്തോസു 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (pkr)", () => {
		assert.equal(p.parse("തീത്തോസു 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (pkr)", () => {
		const samples = [
			"തീത്തോസു 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (pkr)", () => {
		assert.equal(p.parse("പിലെമോനു 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (pkr)", () => {
		const samples = [
			"പിലെമോനു 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (pkr)", () => {
		assert.equal(p.parse("എവുറായാര് 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (pkr)", () => {
		const samples = [
			"എവുറായാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (pkr)", () => {
		assert.equal(p.parse("ആക്കോവു 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (pkr)", () => {
		const samples = [
			"ആക്കോവു 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (pkr)", () => {
		assert.equal(p.parse("1 പത്ത്‌റോസു 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. പത്ത്‌റോസു 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (pkr)", () => {
		const samples = [
			"1 പത്ത്‌റോസു 1:1",
			"1. പത്ത്‌റോസു 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (pkr)", () => {
		assert.equal(p.parse("2 പത്ത്‌റോസു 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. പത്ത്‌റോസു 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (pkr)", () => {
		const samples = [
			"2 പത്ത്‌റോസു 1:1",
			"2. പത്ത്‌റോസു 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (pkr)", () => {
		assert.equal(p.parse("ജൂദാന് 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (pkr)", () => {
		const samples = [
			"ജൂദാന് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (pkr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (pkr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ഓഗന്നാന് - 3 ഓഗന്നാന്").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ഓഗന്നാന് – 3 ഓഗന്നാന്").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ഓഗന്നാന് — 3 ഓഗന്നാന്").osis(), "1John.1-3John.1");
	});
});
