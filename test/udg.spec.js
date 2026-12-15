import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/udg.js";

describe("Localized book Rev (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (udg)", () => {
		assert.equal(p.parse("ബെ്ളിപട്ട കാര്യഗ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (udg)", () => {
		const samples = [
			"ബെ്ളിപട്ട കാര്യഗ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (udg)", () => {
		assert.equal(p.parse("മത്തായി 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (udg)", () => {
		const samples = [
			"മത്തായി 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (udg)", () => {
		assert.equal(p.parse("മറ്‌ക്കോസ് 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (udg)", () => {
		const samples = [
			"മറ്‌ക്കോസ് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (udg)", () => {
		assert.equal(p.parse("ലൂക്കോസ് 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (udg)", () => {
		const samples = [
			"ലൂക്കോസ് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (udg)", () => {
		assert.equal(p.parse("1 ഓഗന്നാ് 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ഓഗന്നാ് 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (udg)", () => {
		const samples = [
			"1 ഓഗന്നാ് 1:1",
			"1. ഓഗന്നാ് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (udg)", () => {
		assert.equal(p.parse("2 ഓഗന്നാ് 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ഓഗന്നാ് 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (udg)", () => {
		const samples = [
			"2 ഓഗന്നാ് 1:1",
			"2. ഓഗന്നാ് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (udg)", () => {
		assert.equal(p.parse("3 ഓഗന്നാ് 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ഓഗന്നാ് 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (udg)", () => {
		const samples = [
			"3 ഓഗന്നാ് 1:1",
			"3. ഓഗന്നാ് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (udg)", () => {
		assert.equal(p.parse("ഓഗന്നാ് 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (udg)", () => {
		const samples = [
			"ഓഗന്നാ് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (udg)", () => {
		assert.equal(p.parse("അപ്പൊസലല 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (udg)", () => {
		const samples = [
			"അപ്പൊസലല 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (udg)", () => {
		assert.equal(p.parse("റോമക്കാറാര് 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (udg)", () => {
		const samples = [
			"റോമക്കാറാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (udg)", () => {
		assert.equal(p.parse("1 കൊരിന്ത്യക്കാറാര് 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. കൊരിന്ത്യക്കാറാര് 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (udg)", () => {
		const samples = [
			"1 കൊരിന്ത്യക്കാറാര് 1:1",
			"1. കൊരിന്ത്യക്കാറാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (udg)", () => {
		assert.equal(p.parse("2 കൊരിന്ത്യക്കാറാര് 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. കൊരിന്ത്യക്കാറാര് 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (udg)", () => {
		const samples = [
			"2 കൊരിന്ത്യക്കാറാര് 1:1",
			"2. കൊരിന്ത്യക്കാറാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (udg)", () => {
		assert.equal(p.parse("കൊലോസ്യക്കാറാര് 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (udg)", () => {
		const samples = [
			"കൊലോസ്യക്കാറാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (udg)", () => {
		assert.equal(p.parse("ഗലാത്ത്യക്കാറാര് 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (udg)", () => {
		const samples = [
			"ഗലാത്ത്യക്കാറാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (udg)", () => {
		assert.equal(p.parse("എപ്പെസോസ്‌ക്കാറാര് 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (udg)", () => {
		const samples = [
			"എപ്പെസോസ്‌ക്കാറാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (udg)", () => {
		assert.equal(p.parse("പിലിപ്പ്യക്കാറാര് 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (udg)", () => {
		const samples = [
			"പിലിപ്പ്യക്കാറാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (udg)", () => {
		assert.equal(p.parse("1 തെസ്‌ലോനിക്ക്യക്കാറാര് 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. തെസ്‌ലോനിക്ക്യക്കാറാര് 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (udg)", () => {
		const samples = [
			"1 തെസ്‌ലോനിക്ക്യക്കാറാര് 1:1",
			"1. തെസ്‌ലോനിക്ക്യക്കാറാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (udg)", () => {
		assert.equal(p.parse("2 തെസ്‌ലോനിക്ക്യക്കാറാര് 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. തെസ്‌ലോനിക്ക്യക്കാറാര് 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (udg)", () => {
		const samples = [
			"2 തെസ്‌ലോനിക്ക്യക്കാറാര് 1:1",
			"2. തെസ്‌ലോനിക്ക്യക്കാറാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (udg)", () => {
		assert.equal(p.parse("1 തിമത്തോസ് 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. തിമത്തോസ് 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (udg)", () => {
		const samples = [
			"1 തിമത്തോസ് 1:1",
			"1. തിമത്തോസ് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (udg)", () => {
		assert.equal(p.parse("2 തിമത്തോസ് 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. തിമത്തോസ് 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (udg)", () => {
		const samples = [
			"2 തിമത്തോസ് 1:1",
			"2. തിമത്തോസ് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (udg)", () => {
		assert.equal(p.parse("തീത്തോസ് 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (udg)", () => {
		const samples = [
			"തീത്തോസ് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (udg)", () => {
		assert.equal(p.parse("പിലേമോന് 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (udg)", () => {
		const samples = [
			"പിലേമോന് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (udg)", () => {
		assert.equal(p.parse("എവുറാര് 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (udg)", () => {
		const samples = [
			"എവുറാര് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (udg)", () => {
		assert.equal(p.parse("ആക്കോവു 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (udg)", () => {
		const samples = [
			"ആക്കോവു 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (udg)", () => {
		assert.equal(p.parse("1 പത്ത്‌റോസ് 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. പത്ത്‌റോസ് 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (udg)", () => {
		const samples = [
			"1 പത്ത്‌റോസ് 1:1",
			"1. പത്ത്‌റോസ് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (udg)", () => {
		assert.equal(p.parse("2 പത്ത്‌റോസ് 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. പത്ത്‌റോസ് 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (udg)", () => {
		const samples = [
			"2 പത്ത്‌റോസ് 1:1",
			"2. പത്ത്‌റോസ് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (udg)", () => {
		assert.equal(p.parse("ജൂദാ് 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (udg)", () => {
		const samples = [
			"ജൂദാ് 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (udg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (udg)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ഓഗന്നാ് - 3 ഓഗന്നാ്").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ഓഗന്നാ് – 3 ഓഗന്നാ്").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ഓഗന്നാ് — 3 ഓഗന്നാ്").osis(), "1John.1-3John.1");
	});
});
