import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bsq.js";

describe("Localized book Gen (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (bsq)", () => {
		assert.equal(p.parse("Jɛ́nɛ́sì 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Jɛ́n 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (bsq)", () => {
		const samples = [
			"Jɛ́nɛ́sì 1:1",
			"Jɛ́n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (bsq)", () => {
		assert.equal(p.parse("Ɛ́séɖɔ̀ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ɛ́sé 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (bsq)", () => {
		const samples = [
			"Ɛ́séɖɔ̀ 1:1",
			"Ɛ́sé 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (bsq)", () => {
		assert.equal(p.parse("Ɖìvéɖékɔ̀ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Ɖìvé 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (bsq)", () => {
		const samples = [
			"Ɖìvéɖékɔ̀ 1:1",
			"Ɖìvé 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (bsq)", () => {
		assert.equal(p.parse("Nɔ̀ɓà 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (bsq)", () => {
		const samples = [
			"Nɔ̀ɓà 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (bsq)", () => {
		assert.equal(p.parse("Vĩ̌-wùɖù 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Vĩ̌ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (bsq)", () => {
		const samples = [
			"Vĩ̌-wùɖù 1:1",
			"Vĩ̌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bsq)", () => {
		assert.equal(p.parse("Wɛ̀ɖɛ̀ɓèɖésĩ̀ɔ̀ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Wɛ̀ɖɛ̀ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bsq)", () => {
		const samples = [
			"Wɛ̀ɖɛ̀ɓèɖésĩ̀ɔ̀ 1:1",
			"Wɛ̀ɖɛ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (bsq)", () => {
		assert.equal(p.parse("Dìtɔ̀wáɖánámɛ̀ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dìtɔ̀ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (bsq)", () => {
		const samples = [
			"Dìtɔ̀wáɖánámɛ̀ 1:1",
			"Dìtɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (bsq)", () => {
		assert.equal(p.parse("Jasúé 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ja 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (bsq)", () => {
		const samples = [
			"Jasúé 1:1",
			"Ja 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (bsq)", () => {
		assert.equal(p.parse("Tɔ̀ɔ̀-ɓìɔ̀ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Tɔ̀ɔ̀ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (bsq)", () => {
		const samples = [
			"Tɔ̀ɔ̀-ɓìɔ̀ 1:1",
			"Tɔ̀ɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (bsq)", () => {
		assert.equal(p.parse("Wuɖufí 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Wu 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (bsq)", () => {
		const samples = [
			"Wuɖufí 1:1",
			"Wu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (bsq)", () => {
		assert.equal(p.parse("Àzédyà 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Àzé 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (bsq)", () => {
		const samples = [
			"Àzédyà 1:1",
			"Àzé 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (bsq)", () => {
		assert.equal(p.parse("1 Sámíò 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sám 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sámíò 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sám 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (bsq)", () => {
		const samples = [
			"1 Sámíò 1:1",
			"1 Sám 1:1",
			"1. Sámíò 1:1",
			"1. Sám 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (bsq)", () => {
		assert.equal(p.parse("2 Sámíò 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sám 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sámíò 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sám 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (bsq)", () => {
		const samples = [
			"2 Sámíò 1:1",
			"2 Sám 1:1",
			"2. Sámíò 1:1",
			"2. Sám 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (bsq)", () => {
		assert.equal(p.parse("1 Kĩ́ìn 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kĩ́ìn 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (bsq)", () => {
		const samples = [
			"1 Kĩ́ìn 1:1",
			"1. Kĩ́ìn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (bsq)", () => {
		assert.equal(p.parse("2 Kĩ́ìn 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kĩ́ìn 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (bsq)", () => {
		const samples = [
			"2 Kĩ́ìn 1:1",
			"2. Kĩ́ìn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (bsq)", () => {
		assert.equal(p.parse("1 Kánáníkɔ̀ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kán 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kánáníkɔ̀ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kán 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (bsq)", () => {
		const samples = [
			"1 Kánáníkɔ̀ 1:1",
			"1 Kán 1:1",
			"1. Kánáníkɔ̀ 1:1",
			"1. Kán 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (bsq)", () => {
		assert.equal(p.parse("2 Kánáníkɔ̀ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kán 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kánáníkɔ̀ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kán 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (bsq)", () => {
		const samples = [
			"2 Kánáníkɔ̀ 1:1",
			"2 Kán 1:1",
			"2. Kánáníkɔ̀ 1:1",
			"2. Kán 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (bsq)", () => {
		assert.equal(p.parse("Ɛ́zùɖùà 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ɛ́zù 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (bsq)", () => {
		const samples = [
			"Ɛ́zùɖùà 1:1",
			"Ɛ́zù 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (bsq)", () => {
		assert.equal(p.parse("Níòmádyà 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Níò 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (bsq)", () => {
		const samples = [
			"Níòmádyà 1:1",
			"Níò 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (bsq)", () => {
		assert.equal(p.parse("Ɛsɔ́ɖɔ́ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ɛsɔ́ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (bsq)", () => {
		const samples = [
			"Ɛsɔ́ɖɔ́ 1:1",
			"Ɛsɔ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (bsq)", () => {
		assert.equal(p.parse("Jóɓò 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (bsq)", () => {
		const samples = [
			"Jóɓò 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (bsq)", () => {
		assert.equal(p.parse("Nɔ́ɔ́ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (bsq)", () => {
		const samples = [
			"Nɔ́ɔ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (bsq)", () => {
		assert.equal(p.parse("Ìkíɖísìásì 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ìkí 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (bsq)", () => {
		const samples = [
			"Ìkíɖísìásì 1:1",
			"Ìkí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (bsq)", () => {
		assert.equal(p.parse("Sã́ɖòmàà Wɛ́ɖɛ́ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Sã́ɖó 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (bsq)", () => {
		const samples = [
			"Sã́ɖòmàà Wɛ́ɖɛ́ 1:1",
			"Sã́ɖó 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (bsq)", () => {
		assert.equal(p.parse("Wɛ́ɖɛ́ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (bsq)", () => {
		const samples = [
			"Wɛ́ɖɛ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (bsq)", () => {
		assert.equal(p.parse("Jɛ̀ɖèmádyà 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jɛ̀ɖè 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (bsq)", () => {
		const samples = [
			"Jɛ̀ɖèmádyà 1:1",
			"Jɛ̀ɖè 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (bsq)", () => {
		assert.equal(p.parse("Ìzíkìò 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ìzí 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (bsq)", () => {
		const samples = [
			"Ìzíkìò 1:1",
			"Ìzí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (bsq)", () => {
		assert.equal(p.parse("Dànyá 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dàn 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (bsq)", () => {
		const samples = [
			"Dànyá 1:1",
			"Dàn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (bsq)", () => {
		assert.equal(p.parse("Hòzéà 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hò 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (bsq)", () => {
		const samples = [
			"Hòzéà 1:1",
			"Hò 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (bsq)", () => {
		assert.equal(p.parse("Jóɛ̀ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (bsq)", () => {
		const samples = [
			"Jóɛ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (bsq)", () => {
		assert.equal(p.parse("Emɔ́ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (bsq)", () => {
		const samples = [
			"Emɔ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (bsq)", () => {
		assert.equal(p.parse("Òbòdádyà 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Òbò 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (bsq)", () => {
		const samples = [
			"Òbòdádyà 1:1",
			"Òbò 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (bsq)", () => {
		assert.equal(p.parse("Jónà 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (bsq)", () => {
		const samples = [
			"Jónà 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (bsq)", () => {
		assert.equal(p.parse("Mákà 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (bsq)", () => {
		const samples = [
			"Mákà 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (bsq)", () => {
		assert.equal(p.parse("Néhɔ̃̀ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (bsq)", () => {
		const samples = [
			"Néhɔ̃̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (bsq)", () => {
		assert.equal(p.parse("Hàbákù 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hàbá 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (bsq)", () => {
		const samples = [
			"Hàbákù 1:1",
			"Hàbá 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (bsq)", () => {
		assert.equal(p.parse("Zɛ́fènádyà 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zɛ́fè 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (bsq)", () => {
		const samples = [
			"Zɛ́fènádyà 1:1",
			"Zɛ́fè 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (bsq)", () => {
		assert.equal(p.parse("Hágàì 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (bsq)", () => {
		const samples = [
			"Hágàì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (bsq)", () => {
		assert.equal(p.parse("Zɛ́kɔ̀wáɖádyà 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zɛ́kɔ̀ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (bsq)", () => {
		const samples = [
			"Zɛ́kɔ̀wáɖádyà 1:1",
			"Zɛ́kɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (bsq)", () => {
		assert.equal(p.parse("Máɖékà 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Máɖé 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (bsq)", () => {
		const samples = [
			"Máɖékà 1:1",
			"Máɖé 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bsq)", () => {
		assert.equal(p.parse("Máfíò 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bsq)", () => {
		const samples = [
			"Máfíò 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bsq)", () => {
		assert.equal(p.parse("Máà 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bsq)", () => {
		const samples = [
			"Máà 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bsq)", () => {
		assert.equal(p.parse("Ɖúù 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bsq)", () => {
		const samples = [
			"Ɖúù 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bsq)", () => {
		assert.equal(p.parse("1 Jɔ̃́ɔ́ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jɔ̃́ɔ́ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bsq)", () => {
		const samples = [
			"1 Jɔ̃́ɔ́ 1:1",
			"1. Jɔ̃́ɔ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bsq)", () => {
		assert.equal(p.parse("2 Jɔ̃́ɔ́ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jɔ̃́ɔ́ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bsq)", () => {
		const samples = [
			"2 Jɔ̃́ɔ́ 1:1",
			"2. Jɔ̃́ɔ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bsq)", () => {
		assert.equal(p.parse("3 Jɔ̃́ɔ́ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jɔ̃́ɔ́ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bsq)", () => {
		const samples = [
			"3 Jɔ̃́ɔ́ 1:1",
			"3. Jɔ̃́ɔ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bsq)", () => {
		assert.equal(p.parse("Jɔ̃́ɔ́ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bsq)", () => {
		const samples = [
			"Jɔ̃́ɔ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bsq)", () => {
		assert.equal(p.parse("Àpɔ́sò 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Àpɔ́ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bsq)", () => {
		const samples = [
			"Àpɔ́sò 1:1",
			"Àpɔ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bsq)", () => {
		assert.equal(p.parse("Wóɖómà 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Wóɖó 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bsq)", () => {
		const samples = [
			"Wóɖómà 1:1",
			"Wóɖó 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bsq)", () => {
		assert.equal(p.parse("1 Kɔ̀ɖéíntĩ̀ɔ̀ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kɔ̀ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔ̀ɖéíntĩ̀ɔ̀ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔ̀ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bsq)", () => {
		const samples = [
			"1 Kɔ̀ɖéíntĩ̀ɔ̀ 1:1",
			"1 Kɔ̀ 1:1",
			"1. Kɔ̀ɖéíntĩ̀ɔ̀ 1:1",
			"1. Kɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bsq)", () => {
		assert.equal(p.parse("2 Kɔ̀ɖéíntĩ̀ɔ̀ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kɔ̀ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔ̀ɖéíntĩ̀ɔ̀ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔ̀ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bsq)", () => {
		const samples = [
			"2 Kɔ̀ɖéíntĩ̀ɔ̀ 1:1",
			"2 Kɔ̀ 1:1",
			"2. Kɔ̀ɖéíntĩ̀ɔ̀ 1:1",
			"2. Kɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bsq)", () => {
		assert.equal(p.parse("Kɔ̀ɖɔ́sĩ̀à 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kɔ̀ɖɔ́ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bsq)", () => {
		const samples = [
			"Kɔ̀ɖɔ́sĩ̀à 1:1",
			"Kɔ̀ɖɔ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bsq)", () => {
		assert.equal(p.parse("Gàɖézìà 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gàɖé 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bsq)", () => {
		const samples = [
			"Gàɖézìà 1:1",
			"Gàɖé 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bsq)", () => {
		assert.equal(p.parse("Ìfísĩ̀ɔ̀ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ìfí 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bsq)", () => {
		const samples = [
			"Ìfísĩ̀ɔ̀ 1:1",
			"Ìfí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bsq)", () => {
		assert.equal(p.parse("Fèɖópĩ̀à 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fèɖó 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bsq)", () => {
		const samples = [
			"Fèɖópĩ̀à 1:1",
			"Fèɖó 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bsq)", () => {
		assert.equal(p.parse("1 Tɛ̀sàɖónìà 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tɛ̀ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛ̀sàɖónìà 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛ̀ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bsq)", () => {
		const samples = [
			"1 Tɛ̀sàɖónìà 1:1",
			"1 Tɛ̀ 1:1",
			"1. Tɛ̀sàɖónìà 1:1",
			"1. Tɛ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bsq)", () => {
		assert.equal(p.parse("2 Tɛ̀sàɖónìà 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tɛ̀ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛ̀sàɖónìà 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛ̀ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bsq)", () => {
		const samples = [
			"2 Tɛ̀sàɖónìà 1:1",
			"2 Tɛ̀ 1:1",
			"2. Tɛ̀sàɖónìà 1:1",
			"2. Tɛ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bsq)", () => {
		assert.equal(p.parse("1 Tímétè 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tí 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tímétè 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tí 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bsq)", () => {
		const samples = [
			"1 Tímétè 1:1",
			"1 Tí 1:1",
			"1. Tímétè 1:1",
			"1. Tí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bsq)", () => {
		assert.equal(p.parse("2 Tímétè 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tí 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tímétè 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tí 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bsq)", () => {
		const samples = [
			"2 Tímétè 1:1",
			"2 Tí 1:1",
			"2. Tímétè 1:1",
			"2. Tí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bsq)", () => {
		assert.equal(p.parse("Tátɔ̀ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bsq)", () => {
		const samples = [
			"Tátɔ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bsq)", () => {
		assert.equal(p.parse("Fàɖímɔ̀ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fàɖí 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bsq)", () => {
		const samples = [
			"Fàɖímɔ̀ 1:1",
			"Fàɖí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bsq)", () => {
		assert.equal(p.parse("Híìbúɖúù 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Híì 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bsq)", () => {
		const samples = [
			"Híìbúɖúù 1:1",
			"Híì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bsq)", () => {
		assert.equal(p.parse("Jĩ́ìn 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bsq)", () => {
		const samples = [
			"Jĩ́ìn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bsq)", () => {
		assert.equal(p.parse("1 Píɖɛ̀ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pí 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Píɖɛ̀ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pí 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bsq)", () => {
		const samples = [
			"1 Píɖɛ̀ 1:1",
			"1 Pí 1:1",
			"1. Píɖɛ̀ 1:1",
			"1. Pí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bsq)", () => {
		assert.equal(p.parse("2 Píɖɛ̀ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pí 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Píɖɛ̀ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pí 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bsq)", () => {
		const samples = [
			"2 Píɖɛ̀ 1:1",
			"2 Pí 1:1",
			"2. Píɖɛ̀ 1:1",
			"2. Pí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bsq)", () => {
		assert.equal(p.parse("Júɖè 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bsq)", () => {
		const samples = [
			"Júɖè 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bsq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bsq)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jɔ̃́ɔ́ - 3 Jɔ̃́ɔ́").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jɔ̃́ɔ́ – 3 Jɔ̃́ɔ́").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jɔ̃́ɔ́ — 3 Jɔ̃́ɔ́").osis(), "1John.1-3John.1");
	});
});
