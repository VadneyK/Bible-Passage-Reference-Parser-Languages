import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mjv.js";

describe("Localized book Rev (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mjv)", () => {
		assert.equal(p.parse("വെളിപ്പാട് 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("വെളി. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mjv)", () => {
		const samples = [
			"വെളിപ്പാട് 1:1",
			"വെളി. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mjv)", () => {
		assert.equal(p.parse("മത്തായി 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("മത്താ. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mjv)", () => {
		const samples = [
			"മത്തായി 1:1",
			"മത്താ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mjv)", () => {
		assert.equal(p.parse("മരുക്കോശ് 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("മരു. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mjv)", () => {
		const samples = [
			"മരുക്കോശ് 1:1",
			"മരു. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mjv)", () => {
		assert.equal(p.parse("ലൂക്കോശ് 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ലൂക്കോ. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mjv)", () => {
		const samples = [
			"ലൂക്കോശ് 1:1",
			"ലൂക്കോ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mjv)", () => {
		assert.equal(p.parse("1 ഓകന്നാന് 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ഓക. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ഓകന്നാന് 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ഓക. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mjv)", () => {
		const samples = [
			"1 ഓകന്നാന് 1:1",
			"1 ഓക. 1:1",
			"1. ഓകന്നാന് 1:1",
			"1. ഓക. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mjv)", () => {
		assert.equal(p.parse("2 ഓകന്നാന് 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ഓക. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ഓകന്നാന് 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ഓക. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mjv)", () => {
		const samples = [
			"2 ഓകന്നാന് 1:1",
			"2 ഓക. 1:1",
			"2. ഓകന്നാന് 1:1",
			"2. ഓക. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mjv)", () => {
		assert.equal(p.parse("3 ഓകന്നാന് 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ഓക. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ഓകന്നാന് 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ഓക. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mjv)", () => {
		const samples = [
			"3 ഓകന്നാന് 1:1",
			"3 ഓക. 1:1",
			"3. ഓകന്നാന് 1:1",
			"3. ഓക. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mjv)", () => {
		assert.equal(p.parse("ഓകന്നാൻ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ഓക. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mjv)", () => {
		const samples = [
			"ഓകന്നാൻ 1:1",
			"ഓക. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mjv)", () => {
		assert.equal(p.parse("അപ്പോശ്‌ത്തലര് തെയ്‌വ വേലെ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("അപ്പോ. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mjv)", () => {
		const samples = [
			"അപ്പോശ്‌ത്തലര് തെയ്‌വ വേലെ 1:1",
			"അപ്പോ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mjv)", () => {
		assert.equal(p.parse("റോമര് 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("റോമ. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mjv)", () => {
		const samples = [
			"റോമര് 1:1",
			"റോമ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mjv)", () => {
		assert.equal(p.parse("1 കൊരിന്തിയര് 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 കൊരി. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. കൊരിന്തിയര് 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. കൊരി. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mjv)", () => {
		const samples = [
			"1 കൊരിന്തിയര് 1:1",
			"1 കൊരി. 1:1",
			"1. കൊരിന്തിയര് 1:1",
			"1. കൊരി. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mjv)", () => {
		assert.equal(p.parse("2 കൊരിന്തിയര് 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 കൊരി. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. കൊരിന്തിയര് 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. കൊരി. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mjv)", () => {
		const samples = [
			"2 കൊരിന്തിയര് 1:1",
			"2 കൊരി. 1:1",
			"2. കൊരിന്തിയര് 1:1",
			"2. കൊരി. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mjv)", () => {
		assert.equal(p.parse("കൊലോശിയര് 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("കൊലോ. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mjv)", () => {
		const samples = [
			"കൊലോശിയര് 1:1",
			"കൊലോ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mjv)", () => {
		assert.equal(p.parse("കെലാത്തിയര് 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("കെലാ. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mjv)", () => {
		const samples = [
			"കെലാത്തിയര് 1:1",
			"കെലാ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mjv)", () => {
		assert.equal(p.parse("എപേശിയര് 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("എപേ. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mjv)", () => {
		const samples = [
			"എപേശിയര് 1:1",
			"എപേ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mjv)", () => {
		assert.equal(p.parse("പിലിപ്പിയര് 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("പിലി. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mjv)", () => {
		const samples = [
			"പിലിപ്പിയര് 1:1",
			"പിലി. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mjv)", () => {
		assert.equal(p.parse("1 തെശലോനിയര് 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 തെശലോ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. തെശലോനിയര് 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. തെശലോ. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mjv)", () => {
		const samples = [
			"1 തെശലോനിയര് 1:1",
			"1 തെശലോ. 1:1",
			"1. തെശലോനിയര് 1:1",
			"1. തെശലോ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mjv)", () => {
		assert.equal(p.parse("2 തെശലോനിയര് 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 തെശലോ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. തെശലോനിയര് 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. തെശലോ. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mjv)", () => {
		const samples = [
			"2 തെശലോനിയര് 1:1",
			"2 തെശലോ. 1:1",
			"2. തെശലോനിയര് 1:1",
			"2. തെശലോ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mjv)", () => {
		assert.equal(p.parse("1 തിമോത്തിയോശ് 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 തിമോ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. തിമോത്തിയോശ് 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. തിമോ. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mjv)", () => {
		const samples = [
			"1 തിമോത്തിയോശ് 1:1",
			"1 തിമോ. 1:1",
			"1. തിമോത്തിയോശ് 1:1",
			"1. തിമോ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mjv)", () => {
		assert.equal(p.parse("2 തിമോത്തിയോശ് 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 തിമോ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. തിമോത്തിയോശ് 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. തിമോ. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mjv)", () => {
		const samples = [
			"2 തിമോത്തിയോശ് 1:1",
			"2 തിമോ. 1:1",
			"2. തിമോത്തിയോശ് 1:1",
			"2. തിമോ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mjv)", () => {
		assert.equal(p.parse("തീത്തോശ് 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("തീത്തോ. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mjv)", () => {
		const samples = [
			"തീത്തോശ് 1:1",
			"തീത്തോ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mjv)", () => {
		assert.equal(p.parse("പിലേമോന് 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("പിലേ. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mjv)", () => {
		const samples = [
			"പിലേമോന് 1:1",
			"പിലേ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mjv)", () => {
		assert.equal(p.parse("എബുറായര് 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("എബു. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mjv)", () => {
		const samples = [
			"എബുറായര് 1:1",
			"എബു. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mjv)", () => {
		assert.equal(p.parse("ആക്കോവ് 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ആക്കോ. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mjv)", () => {
		const samples = [
			"ആക്കോവ് 1:1",
			"ആക്കോ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mjv)", () => {
		assert.equal(p.parse("1 പത്തിരോശ് 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 പത്തി. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. പത്തിരോശ് 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. പത്തി. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mjv)", () => {
		const samples = [
			"1 പത്തിരോശ് 1:1",
			"1 പത്തി. 1:1",
			"1. പത്തിരോശ് 1:1",
			"1. പത്തി. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mjv)", () => {
		assert.equal(p.parse("2 പത്തിരോശ് 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 പത്തി. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. പത്തിരോശ് 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. പത്തി. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mjv)", () => {
		const samples = [
			"2 പത്തിരോശ് 1:1",
			"2 പത്തി. 1:1",
			"2. പത്തിരോശ് 1:1",
			"2. പത്തി. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mjv)", () => {
		assert.equal(p.parse("ഊതാ. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ഊതാ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mjv)", () => {
		const samples = [
			"ഊതാ. 1:1",
			"ഊതാ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mjv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mjv)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ഓകന്നാന് - 3 ഓകന്നാന്").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ഓകന്നാന് – 3 ഓകന്നാന്").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ഓകന്നാന് — 3 ഓകന്നാന്").osis(), "1John.1-3John.1");
	});
});
