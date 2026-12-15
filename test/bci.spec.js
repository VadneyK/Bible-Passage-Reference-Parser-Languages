import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bci.js";

describe("Localized book Gen (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (bci)", () => {
		assert.equal(p.parse("Bo Bolɛ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Bob 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (bci)", () => {
		const samples = [
			"Bo Bolɛ 1:1",
			"Bob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (bci)", () => {
		assert.equal(p.parse("Ezipt Lɔ Tulɛ'n 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Tul 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (bci)", () => {
		const samples = [
			"Ezipt Lɔ Tulɛ'n 1:1",
			"Tul 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (bci)", () => {
		assert.equal(p.parse("Saun Yolɛ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Sau 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (bci)", () => {
		const samples = [
			"Saun Yolɛ 1:1",
			"Sau 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (bci)", () => {
		assert.equal(p.parse("Kalɛ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kal 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (bci)", () => {
		const samples = [
			"Kalɛ 1:1",
			"Kal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (bci)", () => {
		assert.equal(p.parse("Ngwlɛ Yilɛ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Ngw 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (bci)", () => {
		const samples = [
			"Ngwlɛ Yilɛ 1:1",
			"Ngw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bci)", () => {
		assert.equal(p.parse("Sa nglô yile 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Sa Nglo Yilɛ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Snyil 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ngl 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bci)", () => {
		const samples = [
			"Sa nglô yile 1:1",
			"Sa Nglo Yilɛ 1:1",
			"Snyil 1:1",
			"Ngl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (bci)", () => {
		assert.equal(p.parse("Mmla'n 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Mml 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (bci)", () => {
		const samples = [
			"Mmla'n 1:1",
			"Mml 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (bci)", () => {
		assert.equal(p.parse("Zozie 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Zoz 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (bci)", () => {
		const samples = [
			"Zozie 1:1",
			"Zoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (bci)", () => {
		assert.equal(p.parse("Jɔlɛ Difuɛ Mun 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jɔl 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (bci)", () => {
		const samples = [
			"Jɔlɛ Difuɛ Mun 1:1",
			"Jɔl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (bci)", () => {
		assert.equal(p.parse("Rit 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (bci)", () => {
		const samples = [
			"Rit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (bci)", () => {
		assert.equal(p.parse("Ezai 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Eza 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (bci)", () => {
		const samples = [
			"Ezai 1:1",
			"Eza 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (bci)", () => {
		assert.equal(p.parse("1 Samiɛl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samiɛl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (bci)", () => {
		const samples = [
			"1 Samiɛl 1:1",
			"1. Samiɛl 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (bci)", () => {
		assert.equal(p.parse("2 Samiɛl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samiɛl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (bci)", () => {
		const samples = [
			"2 Samiɛl 1:1",
			"2. Samiɛl 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (bci)", () => {
		assert.equal(p.parse("1 Famiɛn Mun 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Famiɛn Mun 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Fam 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (bci)", () => {
		const samples = [
			"1 Famiɛn Mun 1:1",
			"1. Famiɛn Mun 1:1",
			"1Fam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (bci)", () => {
		assert.equal(p.parse("2 Famiɛn Mun 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Famiɛn Mun 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Fam 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (bci)", () => {
		const samples = [
			"2 Famiɛn Mun 1:1",
			"2. Famiɛn Mun 1:1",
			"2Fam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (bci)", () => {
		assert.equal(p.parse("1 Be Nyoliɛ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Be Nyoliɛ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Nyo 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (bci)", () => {
		const samples = [
			"1 Be Nyoliɛ 1:1",
			"1. Be Nyoliɛ 1:1",
			"1Nyo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (bci)", () => {
		assert.equal(p.parse("2 Be Nyoliɛ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Be Nyoliɛ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Nyo 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (bci)", () => {
		const samples = [
			"2 Be Nyoliɛ 1:1",
			"2. Be Nyoliɛ 1:1",
			"2Nyo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (bci)", () => {
		assert.equal(p.parse("Ɛsdras 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ɛsd 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (bci)", () => {
		const samples = [
			"Ɛsdras 1:1",
			"Ɛsd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (bci)", () => {
		assert.equal(p.parse("Neemi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nee 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (bci)", () => {
		const samples = [
			"Neemi 1:1",
			"Nee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (bci)", () => {
		assert.equal(p.parse("Ɛstɛr 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ɛst 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (bci)", () => {
		const samples = [
			"Ɛstɛr 1:1",
			"Ɛst 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (bci)", () => {
		assert.equal(p.parse("Zɔb 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (bci)", () => {
		const samples = [
			"Zɔb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (bci)", () => {
		assert.equal(p.parse("Jue Mun 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Jue 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (bci)", () => {
		const samples = [
			"Jue Mun 1:1",
			"Jue 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (bci)", () => {
		assert.equal(p.parse("Nyanndra Mun 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Nya 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (bci)", () => {
		const samples = [
			"Nyanndra Mun 1:1",
			"Nya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (bci)", () => {
		assert.equal(p.parse("Akunndanfuɛ'n 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Aku 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (bci)", () => {
		const samples = [
			"Akunndanfuɛ'n 1:1",
			"Aku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (bci)", () => {
		assert.equal(p.parse("Ngɔjue Fɛfɛ Kpa'n 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Fɛf 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (bci)", () => {
		const samples = [
			"Ngɔjue Fɛfɛ Kpa'n 1:1",
			"Fɛf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (bci)", () => {
		assert.equal(p.parse("Zeremi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Zer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (bci)", () => {
		const samples = [
			"Zeremi 1:1",
			"Zer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (bci)", () => {
		assert.equal(p.parse("Ezekiɛl 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eze 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (bci)", () => {
		const samples = [
			"Ezekiɛl 1:1",
			"Eze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (bci)", () => {
		assert.equal(p.parse("Daniɛl 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (bci)", () => {
		const samples = [
			"Daniɛl 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (bci)", () => {
		assert.equal(p.parse("Oze 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (bci)", () => {
		const samples = [
			"Oze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (bci)", () => {
		assert.equal(p.parse("Zoɛl 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Zoɛ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (bci)", () => {
		const samples = [
			"Zoɛl 1:1",
			"Zoɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (bci)", () => {
		assert.equal(p.parse("Amɔs 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amɔ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (bci)", () => {
		const samples = [
			"Amɔs 1:1",
			"Amɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (bci)", () => {
		assert.equal(p.parse("Abdias 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (bci)", () => {
		const samples = [
			"Abdias 1:1",
			"Abd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (bci)", () => {
		assert.equal(p.parse("Zonas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Zon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (bci)", () => {
		const samples = [
			"Zonas 1:1",
			"Zon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (bci)", () => {
		assert.equal(p.parse("Mise 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mis 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (bci)", () => {
		const samples = [
			"Mise 1:1",
			"Mis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (bci)", () => {
		assert.equal(p.parse("Naɔm 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naɔ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (bci)", () => {
		const samples = [
			"Naɔm 1:1",
			"Naɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (bci)", () => {
		assert.equal(p.parse("Abakik 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Aba 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (bci)", () => {
		const samples = [
			"Abakik 1:1",
			"Aba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (bci)", () => {
		assert.equal(p.parse("Sofoni 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (bci)", () => {
		const samples = [
			"Sofoni 1:1",
			"Sof 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (bci)", () => {
		assert.equal(p.parse("Aze 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (bci)", () => {
		const samples = [
			"Aze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (bci)", () => {
		assert.equal(p.parse("Zakari 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zkr 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (bci)", () => {
		const samples = [
			"Zakari 1:1",
			"Zkr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (bci)", () => {
		assert.equal(p.parse("Malasi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (bci)", () => {
		const samples = [
			"Malasi 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bci)", () => {
		assert.equal(p.parse("Matthieu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matie 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bci)", () => {
		const samples = [
			"Matthieu 1:1",
			"Matie 1:1",
			"Matt 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bci)", () => {
		assert.equal(p.parse("Marc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bci)", () => {
		const samples = [
			"Marc 1:1",
			"Mark 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bci)", () => {
		assert.equal(p.parse("Lik 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bci)", () => {
		const samples = [
			"Lik 1:1",
			"Luc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bci)", () => {
		assert.equal(p.parse("1Zan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Zan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jean 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bci)", () => {
		const samples = [
			"1Zan 1:1",
			"1 Jean 1:1",
			"1 Zan 1:1",
			"1. Jean 1:1",
			"1. Zan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bci)", () => {
		assert.equal(p.parse("2Zan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Zan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jean 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bci)", () => {
		const samples = [
			"2Zan 1:1",
			"2 Jean 1:1",
			"2 Zan 1:1",
			"2. Jean 1:1",
			"2. Zan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bci)", () => {
		assert.equal(p.parse("3 Jean 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Zan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Zan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bci)", () => {
		const samples = [
			"3 Jean 1:1",
			"3 Zan 1:1",
			"3Zan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bci)", () => {
		assert.equal(p.parse("Jean 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Zan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bci)", () => {
		const samples = [
			"Jean 1:1",
			"Zan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bci)", () => {
		assert.equal(p.parse("Sa Nga Be Yoli'n 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Sa nga bé yôli'n 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Sa nga 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Yol 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bci)", () => {
		const samples = [
			"Sa Nga Be Yoli'n 1:1",
			"Sa nga bé yôli'n 1:1",
			"Sa nga 1:1",
			"Yol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bci)", () => {
		assert.equal(p.parse("Romefue mun 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rɔmfuɛ Mun 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rɔm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bci)", () => {
		const samples = [
			"Romefue mun 1:1",
			"Rɔmfuɛ Mun 1:1",
			"Rom 1:1",
			"Rɔm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bci)", () => {
		assert.equal(p.parse("1 Corinthefue mun 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korɛntfuɛ Mun 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthefue mun 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korɛntfuɛ Mun 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bci)", () => {
		const samples = [
			"1 Corinthefue mun 1:1",
			"1 Korɛntfuɛ Mun 1:1",
			"1 Cor 1:1",
			"1. Corinthefue mun 1:1",
			"1. Korɛntfuɛ Mun 1:1",
			"1. Cor 1:1",
			"1Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bci)", () => {
		assert.equal(p.parse("2 Corinthefue mun 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korɛntfuɛ Mun 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthefue mun 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korɛntfuɛ Mun 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bci)", () => {
		const samples = [
			"2 Corinthefue mun 1:1",
			"2 Korɛntfuɛ Mun 1:1",
			"2 Cor 1:1",
			"2. Corinthefue mun 1:1",
			"2. Korɛntfuɛ Mun 1:1",
			"2. Cor 1:1",
			"2Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bci)", () => {
		assert.equal(p.parse("Colossesfue mun 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolɔsfuɛ Mun 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bci)", () => {
		const samples = [
			"Colossesfue mun 1:1",
			"Kolɔsfuɛ Mun 1:1",
			"Col 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bci)", () => {
		assert.equal(p.parse("Galatiefue mun 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galasifuɛ Mun 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bci)", () => {
		const samples = [
			"Galatiefue mun 1:1",
			"Galasifuɛ Mun 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bci)", () => {
		assert.equal(p.parse("ÉphÈsefue mun 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛzfuɛ Mun 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Éph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bci)", () => {
		const samples = [
			"ÉphÈsefue mun 1:1",
			"Efɛzfuɛ Mun 1:1",
			"Efɛ 1:1",
			"Éph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bci)", () => {
		assert.equal(p.parse("Philippesfue mun 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipfuɛ Mun 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bci)", () => {
		const samples = [
			"Philippesfue mun 1:1",
			"Filipfuɛ Mun 1:1",
			"Phil 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bci)", () => {
		assert.equal(p.parse("1 Thessaloniquefue mun 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tɛsalonikfuɛ Mun 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Th 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessaloniquefue mun 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsalonikfuɛ Mun 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Th 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tɛs 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bci)", () => {
		const samples = [
			"1 Thessaloniquefue mun 1:1",
			"1 Tɛsalonikfuɛ Mun 1:1",
			"1 Th 1:1",
			"1. Thessaloniquefue mun 1:1",
			"1. Tɛsalonikfuɛ Mun 1:1",
			"1. Th 1:1",
			"1Tɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bci)", () => {
		assert.equal(p.parse("2 Thessaloniquefue mun 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tɛsalonikfuɛ Mun 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Th 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessaloniquefue mun 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsalonikfuɛ Mun 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Th 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tɛs 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bci)", () => {
		const samples = [
			"2 Thessaloniquefue mun 1:1",
			"2 Tɛsalonikfuɛ Mun 1:1",
			"2 Th 1:1",
			"2. Thessaloniquefue mun 1:1",
			"2. Tɛsalonikfuɛ Mun 1:1",
			"2. Th 1:1",
			"2Tɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bci)", () => {
		assert.equal(p.parse("1 Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothée 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bci)", () => {
		const samples = [
			"1 Timothée 1:1",
			"1 Timote 1:1",
			"1 Ti 1:1",
			"1. Timothée 1:1",
			"1. Timote 1:1",
			"1. Ti 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bci)", () => {
		assert.equal(p.parse("2 Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothée 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bci)", () => {
		const samples = [
			"2 Timothée 1:1",
			"2 Timote 1:1",
			"2 Ti 1:1",
			"2. Timothée 1:1",
			"2. Timote 1:1",
			"2. Ti 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bci)", () => {
		assert.equal(p.parse("Tite 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bci)", () => {
		const samples = [
			"Tite 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bci)", () => {
		assert.equal(p.parse("Philémon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemɔn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bci)", () => {
		const samples = [
			"Philémon 1:1",
			"Filemɔn 1:1",
			"Phlm 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bci)", () => {
		assert.equal(p.parse("Ebre Mun 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hébreu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Héb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bci)", () => {
		const samples = [
			"Ebre Mun 1:1",
			"Hébreu 1:1",
			"Ebr 1:1",
			"Héb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bci)", () => {
		assert.equal(p.parse("Jacques 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jacq 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bci)", () => {
		const samples = [
			"Jacques 1:1",
			"Jacq 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bci)", () => {
		assert.equal(p.parse("1 Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Piɛr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pierre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piɛr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Piɛ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bci)", () => {
		const samples = [
			"1 Pierre 1:1",
			"1 Piɛr 1:1",
			"1. Pierre 1:1",
			"1. Piɛr 1:1",
			"1Piɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bci)", () => {
		assert.equal(p.parse("2 Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Piɛr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pierre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piɛr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Piɛ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bci)", () => {
		const samples = [
			"2 Pierre 1:1",
			"2 Piɛr 1:1",
			"2. Pierre 1:1",
			"2. Piɛr 1:1",
			"2Piɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bci)", () => {
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Zid 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bci)", () => {
		const samples = [
			"Jude 1:1",
			"Zid 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (bci)", () => {
		assert.equal(p.parse("Matt 1-2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 - 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Matt 1–2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 – 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Matt 1—2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 — 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (bci)", () => {
		assert.equal(p.parse("Matt 3:4 chapter 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (bci)", () => {
		assert.equal(p.parse("Phlm verse 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (bci)", () => {
		assert.equal(p.parse("Phlm 2 & 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle book ranges (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bci)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Zan - 3 Jean").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Zan – 3 Jean").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Zan — 3 Jean").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (bci)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (bci)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
