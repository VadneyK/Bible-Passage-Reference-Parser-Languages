import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/pwo.js";

describe("Localized book Gen (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (pwo)", () => {
		assert.equal(p.parse("ၥ မိ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (pwo)", () => {
		const samples = [
			"ၥ မိ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (pwo)", () => {
		assert.equal(p.parse("၂ မိ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (pwo)", () => {
		const samples = [
			"၂ မိ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (pwo)", () => {
		assert.equal(p.parse("၃ မိ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (pwo)", () => {
		const samples = [
			"၃ မိ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (pwo)", () => {
		assert.equal(p.parse("၄ မိ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (pwo)", () => {
		const samples = [
			"၄ မိ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (pwo)", () => {
		assert.equal(p.parse("ဂၪ့ဆၧ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (pwo)", () => {
		const samples = [
			"ဂၪ့ဆၧ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (pwo)", () => {
		assert.equal(p.parse("နဲၪ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (pwo)", () => {
		const samples = [
			"နဲၪ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (pwo)", () => {
		assert.equal(p.parse("၅ မိ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (pwo)", () => {
		const samples = [
			"၅ မိ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (pwo)", () => {
		assert.equal(p.parse("ရှုၫ. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (pwo)", () => {
		const samples = [
			"ရှုၫ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (pwo)", () => {
		assert.equal(p.parse("စ့ၩ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (pwo)", () => {
		const samples = [
			"စ့ၩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (pwo)", () => {
		assert.equal(p.parse("ရု 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (pwo)", () => {
		const samples = [
			"ရု 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (pwo)", () => {
		assert.equal(p.parse("အဲၫ 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (pwo)", () => {
		const samples = [
			"အဲၫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (pwo)", () => {
		assert.equal(p.parse("၁ စၫ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("၁. စၫ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ၥ စၫ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ၥ. စၫ 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (pwo)", () => {
		const samples = [
			"၁ စၫ 1:1",
			"၁. စၫ 1:1",
			"ၥ စၫ 1:1",
			"ၥ. စၫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (pwo)", () => {
		assert.equal(p.parse("၂ စၫ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂. စၫ 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (pwo)", () => {
		const samples = [
			"၂ စၫ 1:1",
			"၂. စၫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (pwo)", () => {
		assert.equal(p.parse("၁ ဎွၩ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("၁. ဎွၩ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ၥ ဎွၩ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ၥ. ဎွၩ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (pwo)", () => {
		const samples = [
			"၁ ဎွၩ 1:1",
			"၁. ဎွၩ 1:1",
			"ၥ ဎွၩ 1:1",
			"ၥ. ဎွၩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (pwo)", () => {
		assert.equal(p.parse("၂ ဎွၩ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("၂. ဎွၩ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (pwo)", () => {
		const samples = [
			"၂ ဎွၩ 1:1",
			"၂. ဎွၩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (pwo)", () => {
		assert.equal(p.parse("၁ ကွ့ၭ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁. ကွ့ၭ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ၥ ကွ့ၭ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ၥ. ကွ့ၭ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (pwo)", () => {
		const samples = [
			"၁ ကွ့ၭ 1:1",
			"၁. ကွ့ၭ 1:1",
			"ၥ ကွ့ၭ 1:1",
			"ၥ. ကွ့ၭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (pwo)", () => {
		assert.equal(p.parse("၂ ကွ့ၭ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂. ကွ့ၭ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (pwo)", () => {
		const samples = [
			"၂ ကွ့ၭ 1:1",
			"၂. ကွ့ၭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (pwo)", () => {
		assert.equal(p.parse("ရၫ 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (pwo)", () => {
		const samples = [
			"ရၫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (pwo)", () => {
		assert.equal(p.parse("နံၫ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (pwo)", () => {
		const samples = [
			"နံၫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (pwo)", () => {
		assert.equal(p.parse("တၧၫ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (pwo)", () => {
		const samples = [
			"တၧၫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (pwo)", () => {
		assert.equal(p.parse("ဘၭ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (pwo)", () => {
		const samples = [
			"ဘၭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (pwo)", () => {
		assert.equal(p.parse("အၪ့ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (pwo)", () => {
		const samples = [
			"အၪ့ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (pwo)", () => {
		assert.equal(p.parse("ဒီၩ့ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (pwo)", () => {
		const samples = [
			"ဒီၩ့ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (pwo)", () => {
		assert.equal(p.parse("လီၩ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (pwo)", () => {
		const samples = [
			"လီၩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (pwo)", () => {
		assert.equal(p.parse("ထၭ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (pwo)", () => {
		const samples = [
			"ထၭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (pwo)", () => {
		assert.equal(p.parse("မဲအၫ 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (pwo)", () => {
		const samples = [
			"မဲအၫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (pwo)", () => {
		assert.equal(p.parse("ဇံၫ 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (pwo)", () => {
		const samples = [
			"ဇံၫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (pwo)", () => {
		assert.equal(p.parse("ဒၫ့ 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (pwo)", () => {
		const samples = [
			"ဒၫ့ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (pwo)", () => {
		assert.equal(p.parse("ဟိၫ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (pwo)", () => {
		const samples = [
			"ဟိၫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (pwo)", () => {
		assert.equal(p.parse("ယိၫ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (pwo)", () => {
		const samples = [
			"ယိၫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (pwo)", () => {
		assert.equal(p.parse("မူၭ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (pwo)", () => {
		const samples = [
			"မူၭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (pwo)", () => {
		assert.equal(p.parse("အိၫ 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (pwo)", () => {
		const samples = [
			"အိၫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (pwo)", () => {
		assert.equal(p.parse("နၫ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (pwo)", () => {
		const samples = [
			"နၫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (pwo)", () => {
		assert.equal(p.parse("မဲ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (pwo)", () => {
		const samples = [
			"မဲ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (pwo)", () => {
		assert.equal(p.parse("ဟၧၫ့ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (pwo)", () => {
		const samples = [
			"ဟၧၫ့ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (pwo)", () => {
		assert.equal(p.parse("ကၧၭ 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (pwo)", () => {
		const samples = [
			"ကၧၭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (pwo)", () => {
		assert.equal(p.parse("ဖနဲ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (pwo)", () => {
		const samples = [
			"ဖနဲ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (pwo)", () => {
		assert.equal(p.parse("ဟၭ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (pwo)", () => {
		const samples = [
			"ဟၭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (pwo)", () => {
		assert.equal(p.parse("ရဲ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (pwo)", () => {
		const samples = [
			"ရဲ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (pwo)", () => {
		assert.equal(p.parse("ခဲၫ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (pwo)", () => {
		const samples = [
			"ခဲၫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (pwo)", () => {
		assert.equal(p.parse("မၭ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (pwo)", () => {
		const samples = [
			"မၭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (pwo)", () => {
		assert.equal(p.parse("မၫ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (pwo)", () => {
		const samples = [
			"မၫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (pwo)", () => {
		assert.equal(p.parse("လု 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (pwo)", () => {
		const samples = [
			"လု 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (pwo)", () => {
		assert.equal(p.parse("၁ ယီ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁. ယီ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ၥ ယီ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ၥ. ယီ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (pwo)", () => {
		const samples = [
			"၁ ယီ 1:1",
			"၁. ယီ 1:1",
			"ၥ ယီ 1:1",
			"ၥ. ယီ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (pwo)", () => {
		assert.equal(p.parse("၂ ယီ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂. ယီ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (pwo)", () => {
		const samples = [
			"၂ ယီ 1:1",
			"၂. ယီ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (pwo)", () => {
		assert.equal(p.parse("၃ ယီ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("၃. ယီ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (pwo)", () => {
		const samples = [
			"၃ ယီ 1:1",
			"၃. ယီ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (pwo)", () => {
		assert.equal(p.parse("ယီ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (pwo)", () => {
		const samples = [
			"ယီ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (pwo)", () => {
		assert.equal(p.parse("ဆၧ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (pwo)", () => {
		const samples = [
			"ဆၧ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (pwo)", () => {
		assert.equal(p.parse("ရိ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (pwo)", () => {
		const samples = [
			"ရိ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (pwo)", () => {
		assert.equal(p.parse("၁ ကီ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁. ကီ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ၥ ကီ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ၥ. ကီ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (pwo)", () => {
		const samples = [
			"၁ ကီ 1:1",
			"၁. ကီ 1:1",
			"ၥ ကီ 1:1",
			"ၥ. ကီ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (pwo)", () => {
		assert.equal(p.parse("၂ ကီ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂. ကီ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (pwo)", () => {
		const samples = [
			"၂ ကီ 1:1",
			"၂. ကီ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (pwo)", () => {
		assert.equal(p.parse("လီ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (pwo)", () => {
		const samples = [
			"လီ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (pwo)", () => {
		assert.equal(p.parse("လ့ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (pwo)", () => {
		const samples = [
			"လ့ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (pwo)", () => {
		assert.equal(p.parse("အ့ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (pwo)", () => {
		const samples = [
			"အ့ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (pwo)", () => {
		assert.equal(p.parse("ဖံၫ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (pwo)", () => {
		const samples = [
			"ဖံၫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (pwo)", () => {
		assert.equal(p.parse("၁ ၥ့ၭ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁. ၥ့ၭ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ၥ ၥ့ၭ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ၥ. ၥ့ၭ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (pwo)", () => {
		const samples = [
			"၁ ၥ့ၭ 1:1",
			"၁. ၥ့ၭ 1:1",
			"ၥ ၥ့ၭ 1:1",
			"ၥ. ၥ့ၭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (pwo)", () => {
		assert.equal(p.parse("၂ ၥ့ၭ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂. ၥ့ၭ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (pwo)", () => {
		const samples = [
			"၂ ၥ့ၭ 1:1",
			"၂. ၥ့ၭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (pwo)", () => {
		assert.equal(p.parse("၁ ထံ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁. ထံ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ၥ ထံ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ၥ. ထံ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (pwo)", () => {
		const samples = [
			"၁ ထံ 1:1",
			"၁. ထံ 1:1",
			"ၥ ထံ 1:1",
			"ၥ. ထံ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (pwo)", () => {
		assert.equal(p.parse("၂ ထံ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂. ထံ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (pwo)", () => {
		const samples = [
			"၂ ထံ 1:1",
			"၂. ထံ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (pwo)", () => {
		assert.equal(p.parse("တဲ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (pwo)", () => {
		const samples = [
			"တဲ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (pwo)", () => {
		assert.equal(p.parse("လံမၧၫ့ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (pwo)", () => {
		const samples = [
			"လံမၧၫ့ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (pwo)", () => {
		assert.equal(p.parse("ဟံ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (pwo)", () => {
		const samples = [
			"ဟံ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (pwo)", () => {
		assert.equal(p.parse("ယ့ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (pwo)", () => {
		const samples = [
			"ယ့ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (pwo)", () => {
		assert.equal(p.parse("၁ ပံ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁. ပံ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ၥ ပံ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ၥ. ပံ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (pwo)", () => {
		const samples = [
			"၁ ပံ 1:1",
			"၁. ပံ 1:1",
			"ၥ ပံ 1:1",
			"ၥ. ပံ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (pwo)", () => {
		assert.equal(p.parse("၂ ပံ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂. ပံ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (pwo)", () => {
		const samples = [
			"၂ ပံ 1:1",
			"၂. ပံ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (pwo)", () => {
		assert.equal(p.parse("ဒၭ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (pwo)", () => {
		const samples = [
			"ဒၭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (pwo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (pwo)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("၁ ယီ - ၃ ယီ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("၁ ယီ – ၃ ယီ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("၁ ယီ — ၃ ယီ").osis(), "1John.1-3John.1");
	});
});
