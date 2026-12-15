import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/muv.js";

describe("Localized book Rev (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (muv)", () => {
		assert.equal(p.parse("വെളിപ്പടത്ത് 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("വെളി. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (muv)", () => {
		const samples = [
			"വെളിപ്പടത്ത് 1:1",
			"വെളി. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (muv)", () => {
		assert.equal(p.parse("മത്തായ് 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("മത്താ. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (muv)", () => {
		const samples = [
			"മത്തായ് 1:1",
			"മത്താ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (muv)", () => {
		assert.equal(p.parse("മർക്കോശ് 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("മർ. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (muv)", () => {
		const samples = [
			"മർക്കോശ് 1:1",
			"മർ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (muv)", () => {
		assert.equal(p.parse("ലൂക്കോശ് 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ലൂക്കോ. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (muv)", () => {
		const samples = [
			"ലൂക്കോശ് 1:1",
			"ലൂക്കോ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (muv)", () => {
		assert.equal(p.parse("1 ഓകന്നാൻ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ഓക. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ഓകന്നാൻ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ഓക. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (muv)", () => {
		const samples = [
			"1 ഓകന്നാൻ 1:1",
			"1 ഓക. 1:1",
			"1. ഓകന്നാൻ 1:1",
			"1. ഓക. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (muv)", () => {
		assert.equal(p.parse("2 ഓകന്നാൻ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ഓക. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ഓകന്നാൻ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ഓക. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (muv)", () => {
		const samples = [
			"2 ഓകന്നാൻ 1:1",
			"2 ഓക. 1:1",
			"2. ഓകന്നാൻ 1:1",
			"2. ഓക. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (muv)", () => {
		assert.equal(p.parse("3 ഓകന്നാൻ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ഓക. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ഓകന്നാൻ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ഓക. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (muv)", () => {
		const samples = [
			"3 ഓകന്നാൻ 1:1",
			"3 ഓക. 1:1",
			"3. ഓകന്നാൻ 1:1",
			"3. ഓക. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (muv)", () => {
		assert.equal(p.parse("ഓകന്നാൻ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ഓക. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (muv)", () => {
		const samples = [
			"ഓകന്നാൻ 1:1",
			"ഓക. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (muv)", () => {
		assert.equal(p.parse("അപ്പൊശ്തലൻമാര തെയ്‌വവേലകള് 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("അപ്പൊ. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (muv)", () => {
		const samples = [
			"അപ്പൊശ്തലൻമാര തെയ്‌വവേലകള് 1:1",
			"അപ്പൊ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (muv)", () => {
		assert.equal(p.parse("റോമറ് 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("റോമ. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (muv)", () => {
		const samples = [
			"റോമറ് 1:1",
			"റോമ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (muv)", () => {
		assert.equal(p.parse("1 കൊരിന്തിയിര് 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 കൊരി. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. കൊരിന്തിയിര് 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. കൊരി. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (muv)", () => {
		const samples = [
			"1 കൊരിന്തിയിര് 1:1",
			"1 കൊരി. 1:1",
			"1. കൊരിന്തിയിര് 1:1",
			"1. കൊരി. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (muv)", () => {
		assert.equal(p.parse("2 കൊരിന്തിയിര് 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 കൊരി. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. കൊരിന്തിയിര് 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. കൊരി. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (muv)", () => {
		const samples = [
			"2 കൊരിന്തിയിര് 1:1",
			"2 കൊരി. 1:1",
			"2. കൊരിന്തിയിര് 1:1",
			"2. കൊരി. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (muv)", () => {
		assert.equal(p.parse("കൊലൊശ്‌യിര് 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("കൊലൊ. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (muv)", () => {
		const samples = [
			"കൊലൊശ്‌യിര് 1:1",
			"കൊലൊ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (muv)", () => {
		assert.equal(p.parse("കെലാത്തിയിര് 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("കെലാ. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (muv)", () => {
		const samples = [
			"കെലാത്തിയിര് 1:1",
			"കെലാ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (muv)", () => {
		assert.equal(p.parse("എപെശിയിര് 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("എപെ. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (muv)", () => {
		const samples = [
			"എപെശിയിര് 1:1",
			"എപെ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (muv)", () => {
		assert.equal(p.parse("പിലിപ്പിയിര് 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("പിലി. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (muv)", () => {
		const samples = [
			"പിലിപ്പിയിര് 1:1",
			"പിലി. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (muv)", () => {
		assert.equal(p.parse("1 തെശലോനിക്കിയിര് 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 തെശ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. തെശലോനിക്കിയിര് 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. തെശ. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (muv)", () => {
		const samples = [
			"1 തെശലോനിക്കിയിര് 1:1",
			"1 തെശ. 1:1",
			"1. തെശലോനിക്കിയിര് 1:1",
			"1. തെശ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (muv)", () => {
		assert.equal(p.parse("2 തെശലോനിക്കിയിര് 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 തെശ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. തെശലോനിക്കിയിര് 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. തെശ. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (muv)", () => {
		const samples = [
			"2 തെശലോനിക്കിയിര് 1:1",
			"2 തെശ. 1:1",
			"2. തെശലോനിക്കിയിര് 1:1",
			"2. തെശ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (muv)", () => {
		assert.equal(p.parse("1 തിമ്ത്തിയോശ് 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 തിമ്. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. തിമ്ത്തിയോശ് 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. തിമ്. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (muv)", () => {
		const samples = [
			"1 തിമ്ത്തിയോശ് 1:1",
			"1 തിമ്. 1:1",
			"1. തിമ്ത്തിയോശ് 1:1",
			"1. തിമ്. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (muv)", () => {
		assert.equal(p.parse("2 തിമ്ത്തിയോശ് 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 തിമ്. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. തിമ്ത്തിയോശ് 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. തിമ്. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (muv)", () => {
		const samples = [
			"2 തിമ്ത്തിയോശ് 1:1",
			"2 തിമ്. 1:1",
			"2. തിമ്ത്തിയോശ് 1:1",
			"2. തിമ്. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (muv)", () => {
		assert.equal(p.parse("തിത്തോശ് 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("തീത്തോ. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (muv)", () => {
		const samples = [
			"തിത്തോശ് 1:1",
			"തീത്തോ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (muv)", () => {
		assert.equal(p.parse("പിലേമോൻ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("പിലേ. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (muv)", () => {
		const samples = [
			"പിലേമോൻ 1:1",
			"പിലേ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (muv)", () => {
		assert.equal(p.parse("എപ്പറായിര് 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("എപ്പറാ. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (muv)", () => {
		const samples = [
			"എപ്പറായിര് 1:1",
			"എപ്പറാ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (muv)", () => {
		assert.equal(p.parse("ശാക്കോവ് 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ശാക്കോ. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (muv)", () => {
		const samples = [
			"ശാക്കോവ് 1:1",
			"ശാക്കോ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (muv)", () => {
		assert.equal(p.parse("1 പത്ത്റോശ് 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 പത്ത്. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. പത്ത്റോശ് 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. പത്ത്. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (muv)", () => {
		const samples = [
			"1 പത്ത്റോശ് 1:1",
			"1 പത്ത്. 1:1",
			"1. പത്ത്റോശ് 1:1",
			"1. പത്ത്. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (muv)", () => {
		assert.equal(p.parse("2 പത്ത്റോശ് 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 പത്ത്. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. പത്ത്റോശ് 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. പത്ത്. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (muv)", () => {
		const samples = [
			"2 പത്ത്റോശ് 1:1",
			"2 പത്ത്. 1:1",
			"2. പത്ത്റോശ് 1:1",
			"2. പത്ത്. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (muv)", () => {
		assert.equal(p.parse("ശൂത. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ശൂത 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (muv)", () => {
		const samples = [
			"ശൂത. 1:1",
			"ശൂത 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (muv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (muv)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ഓകന്നാൻ - 3 ഓകന്നാൻ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ഓകന്നാൻ – 3 ഓകന്നാൻ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ഓകന്നാൻ — 3 ഓകന്നാൻ").osis(), "1John.1-3John.1");
	});
});
