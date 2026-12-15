import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/pnb.js";

describe("Localized book Rev (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (pnb)", () => {
		assert.equal(p.parse("مُکاشفہ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (pnb)", () => {
		const samples = [
			"مُکاشفہ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (pnb)", () => {
		assert.equal(p.parse("Matí Dí Injíl 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matí 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("متّی 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (pnb)", () => {
		const samples = [
			"Matí Dí Injíl 1:1",
			"Matí 1:1",
			"متّی 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (pnb)", () => {
		assert.equal(p.parse("Marqus Dí Injíl 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marqus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مرقس 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (pnb)", () => {
		const samples = [
			"Marqus Dí Injíl 1:1",
			"Marqus 1:1",
			"مرقس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (pnb)", () => {
		assert.equal(p.parse("Lúqá Dí Injíl 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لُوقا 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lúqá 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (pnb)", () => {
		const samples = [
			"Lúqá Dí Injíl 1:1",
			"لُوقا 1:1",
			"Lúqá 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (pnb)", () => {
		assert.equal(p.parse("۱-یُوحنّا 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (pnb)", () => {
		const samples = [
			"۱-یُوحنّا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (pnb)", () => {
		assert.equal(p.parse("۲یُوحنّا 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (pnb)", () => {
		const samples = [
			"۲یُوحنّا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (pnb)", () => {
		assert.equal(p.parse("۳-یُوحنّا 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (pnb)", () => {
		const samples = [
			"۳-یُوحنّا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (pnb)", () => {
		assert.equal(p.parse("Yúhanná Dí Injíl 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yúhanná 1:1").osis(), "John.1.1");
		assert.equal(p.parse("یُوحنّا 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (pnb)", () => {
		const samples = [
			"Yúhanná Dí Injíl 1:1",
			"Yúhanná 1:1",
			"یُوحنّا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (pnb)", () => {
		assert.equal(p.parse("Rasulan De AʼAmal 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Rasulan 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("اعمال 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (pnb)", () => {
		const samples = [
			"Rasulan De AʼAmal 1:1",
			"Rasulan 1:1",
			"اعمال 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (pnb)", () => {
		assert.equal(p.parse("رُومِیوں 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (pnb)", () => {
		const samples = [
			"رُومِیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (pnb)", () => {
		assert.equal(p.parse("۱-کُرِنتھِیوں 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (pnb)", () => {
		const samples = [
			"۱-کُرِنتھِیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (pnb)", () => {
		assert.equal(p.parse("۲-کُرِنتھِیوں 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (pnb)", () => {
		const samples = [
			"۲-کُرِنتھِیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (pnb)", () => {
		assert.equal(p.parse("کُلُسِّیوں 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (pnb)", () => {
		const samples = [
			"کُلُسِّیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (pnb)", () => {
		assert.equal(p.parse("گلتِیوں 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (pnb)", () => {
		const samples = [
			"گلتِیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (pnb)", () => {
		assert.equal(p.parse("اِفسِیوں 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (pnb)", () => {
		const samples = [
			"اِفسِیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (pnb)", () => {
		assert.equal(p.parse("فِلِپّیوں 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (pnb)", () => {
		const samples = [
			"فِلِپّیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (pnb)", () => {
		assert.equal(p.parse("۱-تھِسّلُنِیکوں 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (pnb)", () => {
		const samples = [
			"۱-تھِسّلُنِیکوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (pnb)", () => {
		assert.equal(p.parse("۲-تھِسّلُنِیکوں 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (pnb)", () => {
		const samples = [
			"۲-تھِسّلُنِیکوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (pnb)", () => {
		assert.equal(p.parse("۱-تِیمُتِھیُس 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (pnb)", () => {
		const samples = [
			"۱-تِیمُتِھیُس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (pnb)", () => {
		assert.equal(p.parse("۲-تِیمُتِھیُس 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (pnb)", () => {
		const samples = [
			"۲-تِیمُتِھیُس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (pnb)", () => {
		assert.equal(p.parse("طِطُس 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (pnb)", () => {
		const samples = [
			"طِطُس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (pnb)", () => {
		assert.equal(p.parse("فلِیمون 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (pnb)", () => {
		const samples = [
			"فلِیمون 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (pnb)", () => {
		assert.equal(p.parse("عِبرانیوں 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (pnb)", () => {
		const samples = [
			"عِبرانیوں 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (pnb)", () => {
		assert.equal(p.parse("یعقُوب 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (pnb)", () => {
		const samples = [
			"یعقُوب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (pnb)", () => {
		assert.equal(p.parse("۱-پطرس 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (pnb)", () => {
		const samples = [
			"۱-پطرس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (pnb)", () => {
		assert.equal(p.parse("۲-پطرس 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (pnb)", () => {
		const samples = [
			"۲-پطرس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (pnb)", () => {
		assert.equal(p.parse("یہُوداہ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (pnb)", () => {
		const samples = [
			"یہُوداہ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (pnb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (pnb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("۱-یُوحنّا - ۳-یُوحنّا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("۱-یُوحنّا – ۳-یُوحنّا").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("۱-یُوحنّا — ۳-یُوحنّا").osis(), "1John.1-3John.1");
	});
});
