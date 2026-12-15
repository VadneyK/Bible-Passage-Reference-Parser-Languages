import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tvn.js";

describe("Localized book Rev (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tvn)", () => {
		assert.equal(p.parse("ဗျာဒိတ်တော် 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ဗျာ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tvn)", () => {
		const samples = [
			"ဗျာဒိတ်တော် 1:1",
			"ဗျာ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tvn)", () => {
		assert.equal(p.parse("မဿဲ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("မ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tvn)", () => {
		const samples = [
			"မဿဲ 1:1",
			"မ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tvn)", () => {
		assert.equal(p.parse("မာကု 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("မာ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tvn)", () => {
		const samples = [
			"မာကု 1:1",
			"မာ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tvn)", () => {
		assert.equal(p.parse("လုကာ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("လု 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tvn)", () => {
		const samples = [
			"လုကာ 1:1",
			"လု 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tvn)", () => {
		assert.equal(p.parse("၁ ယောဟန် 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁ ယော 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁. ယောဟန် 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁. ယော 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tvn)", () => {
		const samples = [
			"၁ ယောဟန် 1:1",
			"၁ ယော 1:1",
			"၁. ယောဟန် 1:1",
			"၁. ယော 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tvn)", () => {
		assert.equal(p.parse("၂ ယောဟန် 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂ ယော 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂. ယောဟန် 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂. ယော 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tvn)", () => {
		const samples = [
			"၂ ယောဟန် 1:1",
			"၂ ယော 1:1",
			"၂. ယောဟန် 1:1",
			"၂. ယော 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tvn)", () => {
		assert.equal(p.parse("၃ ယောဟန် 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("၃ ယော 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("၃. ယောဟန် 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("၃. ယော 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tvn)", () => {
		const samples = [
			"၃ ယောဟန် 1:1",
			"၃ ယော 1:1",
			"၃. ယောဟန် 1:1",
			"၃. ယော 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tvn)", () => {
		assert.equal(p.parse("ယောဟန် 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ယော 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tvn)", () => {
		const samples = [
			"ယောဟန် 1:1",
			"ယော 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tvn)", () => {
		assert.equal(p.parse("တမန်တော် 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("တ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tvn)", () => {
		const samples = [
			"တမန်တော် 1:1",
			"တ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tvn)", () => {
		assert.equal(p.parse("ရောမ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ရော 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tvn)", () => {
		const samples = [
			"ရောမ 1:1",
			"ရော 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tvn)", () => {
		assert.equal(p.parse("၁ ကောရိန္သု 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁ ကော 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁. ကောရိန္သု 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁. ကော 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tvn)", () => {
		const samples = [
			"၁ ကောရိန္သု 1:1",
			"၁ ကော 1:1",
			"၁. ကောရိန္သု 1:1",
			"၁. ကော 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tvn)", () => {
		assert.equal(p.parse("၂ ကောရိန္သု 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂ ကော 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂. ကောရိန္သု 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂. ကော 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tvn)", () => {
		const samples = [
			"၂ ကောရိန္သု 1:1",
			"၂ ကော 1:1",
			"၂. ကောရိန္သု 1:1",
			"၂. ကော 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tvn)", () => {
		assert.equal(p.parse("ကောလောသဲ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ကော 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tvn)", () => {
		const samples = [
			"ကောလောသဲ 1:1",
			"ကော 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tvn)", () => {
		assert.equal(p.parse("ဂလာတိ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ဂလာ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tvn)", () => {
		const samples = [
			"ဂလာတိ 1:1",
			"ဂလာ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tvn)", () => {
		assert.equal(p.parse("ဧဖက် 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ဧ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tvn)", () => {
		const samples = [
			"ဧဖက် 1:1",
			"ဧ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tvn)", () => {
		assert.equal(p.parse("ဖိလိပ္ပိ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ဖိ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tvn)", () => {
		const samples = [
			"ဖိလိပ္ပိ 1:1",
			"ဖိ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tvn)", () => {
		assert.equal(p.parse("၁ သက်သာလောနိတ် 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁ သက် 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁. သက်သာလောနိတ် 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁. သက် 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tvn)", () => {
		const samples = [
			"၁ သက်သာလောနိတ် 1:1",
			"၁ သက် 1:1",
			"၁. သက်သာလောနိတ် 1:1",
			"၁. သက် 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tvn)", () => {
		assert.equal(p.parse("၂ သက်သာလောနိတ် 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂ သက် 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂. သက်သာလောနိတ် 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂. သက် 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tvn)", () => {
		const samples = [
			"၂ သက်သာလောနိတ် 1:1",
			"၂ သက် 1:1",
			"၂. သက်သာလောနိတ် 1:1",
			"၂. သက် 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tvn)", () => {
		assert.equal(p.parse("၁ တိမောသေ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁ တိ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁. တိမောသေ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁. တိ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tvn)", () => {
		const samples = [
			"၁ တိမောသေ 1:1",
			"၁ တိ 1:1",
			"၁. တိမောသေ 1:1",
			"၁. တိ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tvn)", () => {
		assert.equal(p.parse("၂ တိမောသေ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂ တိ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂. တိမောသေ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂. တိ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tvn)", () => {
		const samples = [
			"၂ တိမောသေ 1:1",
			"၂ တိ 1:1",
			"၂. တိမောသေ 1:1",
			"၂. တိ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tvn)", () => {
		assert.equal(p.parse("တိတု 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("တိ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tvn)", () => {
		const samples = [
			"တိတု 1:1",
			"တိ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tvn)", () => {
		assert.equal(p.parse("ဖိလေမုန် 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ဖိလေ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tvn)", () => {
		const samples = [
			"ဖိလေမုန် 1:1",
			"ဖိလေ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tvn)", () => {
		assert.equal(p.parse("ဟေဗြဲ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ဟေ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tvn)", () => {
		const samples = [
			"ဟေဗြဲ 1:1",
			"ဟေ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tvn)", () => {
		assert.equal(p.parse("ယာကုပ် 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ယာ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tvn)", () => {
		const samples = [
			"ယာကုပ် 1:1",
			"ယာ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tvn)", () => {
		assert.equal(p.parse("၁ ပေတရု 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁ ပေ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁. ပေတရု 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁. ပေ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tvn)", () => {
		const samples = [
			"၁ ပေတရု 1:1",
			"၁ ပေ 1:1",
			"၁. ပေတရု 1:1",
			"၁. ပေ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tvn)", () => {
		assert.equal(p.parse("၂ ပေတရု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂ ပေ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂. ပေတရု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂. ပေ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tvn)", () => {
		const samples = [
			"၂ ပေတရု 1:1",
			"၂ ပေ 1:1",
			"၂. ပေတရု 1:1",
			"၂. ပေ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tvn)", () => {
		assert.equal(p.parse("ယုဒ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ယု 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tvn)", () => {
		const samples = [
			"ယုဒ 1:1",
			"ယု 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tvn)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("၁ ယောဟန် - ၃ ယောဟန်").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("၁ ယောဟန် – ၃ ယောဟန်").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("၁ ယောဟန် — ၃ ယောဟန်").osis(), "1John.1-3John.1");
	});
});
