import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/yea.js";

describe("Localized book Rev (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (yea)", () => {
		assert.equal(p.parse("കാട്ടികൊടുത്ത കാരിയ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("കാട്ടി 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (yea)", () => {
		const samples = [
			"കാട്ടികൊടുത്ത കാരിയ 1:1",
			"കാട്ടി 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (yea)", () => {
		assert.equal(p.parse("മത്തായി 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("മത്താ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (yea)", () => {
		const samples = [
			"മത്തായി 1:1",
			"മത്താ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (yea)", () => {
		assert.equal(p.parse("മറുക്കോച്ചു 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("മറു 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (yea)", () => {
		const samples = [
			"മറുക്കോച്ചു 1:1",
			"മറു 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (yea)", () => {
		assert.equal(p.parse("ലൂക്കോച്ചു 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ലൂക്കോ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (yea)", () => {
		const samples = [
			"ലൂക്കോച്ചു 1:1",
			"ലൂക്കോ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (yea)", () => {
		assert.equal(p.parse("1 ഓഗെന്നാനു 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ഓഗെ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ഓഗെന്നാനു 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ഓഗെ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (yea)", () => {
		const samples = [
			"1 ഓഗെന്നാനു 1:1",
			"1 ഓഗെ 1:1",
			"1. ഓഗെന്നാനു 1:1",
			"1. ഓഗെ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (yea)", () => {
		assert.equal(p.parse("2 ഓഗെന്നാനു 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ഓഗെ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ഓഗെന്നാനു 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ഓഗെ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (yea)", () => {
		const samples = [
			"2 ഓഗെന്നാനു 1:1",
			"2 ഓഗെ 1:1",
			"2. ഓഗെന്നാനു 1:1",
			"2. ഓഗെ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (yea)", () => {
		assert.equal(p.parse("3 ഓഗെന്നാനു 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ഓഗെ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ഓഗെന്നാനു 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ഓഗെ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (yea)", () => {
		const samples = [
			"3 ഓഗെന്നാനു 1:1",
			"3 ഓഗെ 1:1",
			"3. ഓഗെന്നാനു 1:1",
			"3. ഓഗെ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (yea)", () => {
		assert.equal(p.parse("ഓഗെന്നാനു 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ഓഗെ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (yea)", () => {
		const samples = [
			"ഓഗെന്നാനു 1:1",
			"ഓഗെ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (yea)", () => {
		assert.equal(p.parse("അപ്പോച്ചോലെര ചെയിദ കാരിയ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("അപ്പോ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (yea)", () => {
		const samples = [
			"അപ്പോച്ചോലെര ചെയിദ കാരിയ 1:1",
			"അപ്പോ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (yea)", () => {
		assert.equal(p.parse("റോമിലെര 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("റോമി 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (yea)", () => {
		const samples = [
			"റോമിലെര 1:1",
			"റോമി 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (yea)", () => {
		assert.equal(p.parse("1 കൊരിന്തിയെര 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 കൊരി 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. കൊരിന്തിയെര 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. കൊരി 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (yea)", () => {
		const samples = [
			"1 കൊരിന്തിയെര 1:1",
			"1 കൊരി 1:1",
			"1. കൊരിന്തിയെര 1:1",
			"1. കൊരി 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (yea)", () => {
		assert.equal(p.parse("2 കൊരിന്തിയെര 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 കൊരി 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. കൊരിന്തിയെര 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. കൊരി 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (yea)", () => {
		const samples = [
			"2 കൊരിന്തിയെര 1:1",
			"2 കൊരി 1:1",
			"2. കൊരിന്തിയെര 1:1",
			"2. കൊരി 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (yea)", () => {
		assert.equal(p.parse("കൊലോച്ചിയെര 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("കൊലോ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (yea)", () => {
		const samples = [
			"കൊലോച്ചിയെര 1:1",
			"കൊലോ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (yea)", () => {
		assert.equal(p.parse("ഗെലാത്തിയെര 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ഗെലാ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (yea)", () => {
		const samples = [
			"ഗെലാത്തിയെര 1:1",
			"ഗെലാ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (yea)", () => {
		assert.equal(p.parse("എപേച്ചിയെര 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("എപേ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (yea)", () => {
		const samples = [
			"എപേച്ചിയെര 1:1",
			"എപേ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (yea)", () => {
		assert.equal(p.parse("പിലിപ്പിയെര 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("പിലി 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (yea)", () => {
		const samples = [
			"പിലിപ്പിയെര 1:1",
			"പിലി 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (yea)", () => {
		assert.equal(p.parse("1 തെച്ചലോനിക്കെര 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 തെച്ച 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. തെച്ചലോനിക്കെര 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. തെച്ച 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (yea)", () => {
		const samples = [
			"1 തെച്ചലോനിക്കെര 1:1",
			"1 തെച്ച 1:1",
			"1. തെച്ചലോനിക്കെര 1:1",
			"1. തെച്ച 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (yea)", () => {
		assert.equal(p.parse("2 തെച്ചലോനിക്കെര 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 തെച്ച 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. തെച്ചലോനിക്കെര 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. തെച്ച 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (yea)", () => {
		const samples = [
			"2 തെച്ചലോനിക്കെര 1:1",
			"2 തെച്ച 1:1",
			"2. തെച്ചലോനിക്കെര 1:1",
			"2. തെച്ച 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (yea)", () => {
		assert.equal(p.parse("1 തിമോത്തിയോച്ചു 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 തിമോ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. തിമോത്തിയോച്ചു 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. തിമോ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (yea)", () => {
		const samples = [
			"1 തിമോത്തിയോച്ചു 1:1",
			"1 തിമോ 1:1",
			"1. തിമോത്തിയോച്ചു 1:1",
			"1. തിമോ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (yea)", () => {
		assert.equal(p.parse("2 തിമോത്തിയോച്ചു 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 തിമോ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. തിമോത്തിയോച്ചു 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. തിമോ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (yea)", () => {
		const samples = [
			"2 തിമോത്തിയോച്ചു 1:1",
			"2 തിമോ 1:1",
			"2. തിമോത്തിയോച്ചു 1:1",
			"2. തിമോ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (yea)", () => {
		assert.equal(p.parse("തീത്തോച്ചു 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("തീത്തോ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (yea)", () => {
		const samples = [
			"തീത്തോച്ചു 1:1",
			"തീത്തോ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (yea)", () => {
		assert.equal(p.parse("പിലോമോനു 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("പിലോ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (yea)", () => {
		const samples = [
			"പിലോമോനു 1:1",
			"പിലോ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (yea)", () => {
		assert.equal(p.parse("എബ്ബുറായെര 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("എബ്ബു 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (yea)", () => {
		const samples = [
			"എബ്ബുറായെര 1:1",
			"എബ്ബു 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (yea)", () => {
		assert.equal(p.parse("ആക്കോബു 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ആക്കോ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (yea)", () => {
		const samples = [
			"ആക്കോബു 1:1",
			"ആക്കോ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (yea)", () => {
		assert.equal(p.parse("1 പത്തുറോച്ചു 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 പത്തു 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. പത്തുറോച്ചു 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. പത്തു 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (yea)", () => {
		const samples = [
			"1 പത്തുറോച്ചു 1:1",
			"1 പത്തു 1:1",
			"1. പത്തുറോച്ചു 1:1",
			"1. പത്തു 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (yea)", () => {
		assert.equal(p.parse("2 പത്തുറോച്ചു 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 പത്തു 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. പത്തുറോച്ചു 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. പത്തു 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (yea)", () => {
		const samples = [
			"2 പത്തുറോച്ചു 1:1",
			"2 പത്തു 1:1",
			"2. പത്തുറോച്ചു 1:1",
			"2. പത്തു 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (yea)", () => {
		assert.equal(p.parse("ഊദെ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (yea)", () => {
		const samples = [
			"ഊദെ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (yea)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (yea)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ഓഗെന്നാനു - 3 ഓഗെന്നാനു").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ഓഗെന്നാനു – 3 ഓഗെന്നാനു").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ഓഗെന്നാനു — 3 ഓഗെന്നാനു").osis(), "1John.1-3John.1");
	});
});
