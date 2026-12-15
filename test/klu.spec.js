import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/klu.js";

describe("Localized book Gen (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (klu)", () => {
		assert.equal(p.parse("Wlò Tû‑lâ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Wtl 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (klu)", () => {
		const samples = [
			"Wlò Tû‑lâ 1:1",
			"Wtl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (klu)", () => {
		assert.equal(p.parse("Klɔ̀ Blubluɛ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kbu 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (klu)", () => {
		const samples = [
			"Klɔ̀ Blubluɛ 1:1",
			"Kbu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (klu)", () => {
		assert.equal(p.parse("Momà Poyɔ˖ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Mpy 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (klu)", () => {
		const samples = [
			"Momà Poyɔ˖ 1:1",
			"Mpy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (klu)", () => {
		assert.equal(p.parse("Islɛ̀o‑a̍ Slɛ̀slɛɛ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Slɛ̀ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (klu)", () => {
		const samples = [
			"Islɛ̀o‑a̍ Slɛ̀slɛɛ 1:1",
			"Slɛ̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (klu)", () => {
		assert.equal(p.parse("Wɔtèh Fîn Win 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Wfw 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (klu)", () => {
		const samples = [
			"Wɔtèh Fîn Win 1:1",
			"Wfw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (klu)", () => {
		assert.equal(p.parse("Kwla̍ Sâ Tèh 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Kst 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (klu)", () => {
		const samples = [
			"Kwla̍ Sâ Tèh 1:1",
			"Kst 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (klu)", () => {
		assert.equal(p.parse("Gbetè Tɔnê Win 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Gtw 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (klu)", () => {
		const samples = [
			"Gbetè Tɔnê Win 1:1",
			"Gtw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (klu)", () => {
		assert.equal(p.parse("Jɔ̀soa̍ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jɔ̀s 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (klu)", () => {
		const samples = [
			"Jɔ̀soa̍ 1:1",
			"Jɔ̀s 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (klu)", () => {
		assert.equal(p.parse("Bodiɔ˖ Pôh 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Bdp 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (klu)", () => {
		const samples = [
			"Bodiɔ˖ Pôh 1:1",
			"Bdp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (klu)", () => {
		assert.equal(p.parse("Wlu̍fû 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Wlu 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (klu)", () => {
		const samples = [
			"Wlu̍fû 1:1",
			"Wlu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (klu)", () => {
		assert.equal(p.parse("Asàya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Asà 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (klu)", () => {
		const samples = [
			"Asàya 1:1",
			"Asà 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (klu)", () => {
		assert.equal(p.parse("1 Sami̍ɔ̍ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sami̍ɔ̍ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sa 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (klu)", () => {
		const samples = [
			"1 Sami̍ɔ̍ 1:1",
			"1. Sami̍ɔ̍ 1:1",
			"1Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (klu)", () => {
		assert.equal(p.parse("2 Sami̍ɔ̍ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sami̍ɔ̍ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sa 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (klu)", () => {
		const samples = [
			"2 Sami̍ɔ̍ 1:1",
			"2. Sami̍ɔ̍ 1:1",
			"2Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (klu)", () => {
		assert.equal(p.parse("1 Klɔbâ˖ Pôh 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Klɔbâ˖ Pôh 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kl 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (klu)", () => {
		const samples = [
			"1 Klɔbâ˖ Pôh 1:1",
			"1. Klɔbâ˖ Pôh 1:1",
			"1Kl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (klu)", () => {
		assert.equal(p.parse("2 Klɔbâ˖ Pôh 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Klɔbâ˖ Pôh 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kl 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (klu)", () => {
		const samples = [
			"2 Klɔbâ˖ Pôh 1:1",
			"2. Klɔbâ˖ Pôh 1:1",
			"2Kl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (klu)", () => {
		assert.equal(p.parse("1 Islɛ̀o Blo̍h‑a̍ Fanpôh Tèh 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Islɛ̀o Blo̍h‑a̍ Fanpôh Tèh 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1It 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (klu)", () => {
		const samples = [
			"1 Islɛ̀o Blo̍h‑a̍ Fanpôh Tèh 1:1",
			"1. Islɛ̀o Blo̍h‑a̍ Fanpôh Tèh 1:1",
			"1It 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (klu)", () => {
		assert.equal(p.parse("2 Islɛ̀o Blo̍h‑a̍ Fanpôh Tèh 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Islɛ̀o Blo̍h‑a̍ Fanpôh Tèh 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2It 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (klu)", () => {
		const samples = [
			"2 Islɛ̀o Blo̍h‑a̍ Fanpôh Tèh 1:1",
			"2. Islɛ̀o Blo̍h‑a̍ Fanpôh Tèh 1:1",
			"2It 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (klu)", () => {
		assert.equal(p.parse("Ɛslà 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ɛsl 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (klu)", () => {
		const samples = [
			"Ɛslà 1:1",
			"Ɛsl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (klu)", () => {
		assert.equal(p.parse("Nehɛ̀meyâ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nem 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (klu)", () => {
		const samples = [
			"Nehɛ̀meyâ 1:1",
			"Nem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (klu)", () => {
		assert.equal(p.parse("Ɛsla̍ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ɛsa̍ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (klu)", () => {
		const samples = [
			"Ɛsla̍ 1:1",
			"Ɛsa̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (klu)", () => {
		assert.equal(p.parse("Jòpo 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jòp 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (klu)", () => {
		const samples = [
			"Jòpo 1:1",
			"Jòp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (klu)", () => {
		assert.equal(p.parse("Nyesoa Sànê Wlɛ̍˖ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Swl 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (klu)", () => {
		const samples = [
			"Nyesoa Sànê Wlɛ̍˖ 1:1",
			"Swl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (klu)", () => {
		assert.equal(p.parse("Tɔ̂ Kɔnyɔ‑a̍ Na̍ Win Pôh 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Nwp 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (klu)", () => {
		const samples = [
			"Tɔ̂ Kɔnyɔ‑a̍ Na̍ Win Pôh 1:1",
			"Nwp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (klu)", () => {
		assert.equal(p.parse("Bɔ̂ Wluyɔ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Bwy 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (klu)", () => {
		const samples = [
			"Bɔ̂ Wluyɔ 1:1",
			"Bwy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (klu)", () => {
		assert.equal(p.parse("Wlɛ̍˖ Pôh‑a̍ Wlɛ̍ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Wpw 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (klu)", () => {
		const samples = [
			"Wlɛ̍˖ Pôh‑a̍ Wlɛ̍ 1:1",
			"Wpw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (klu)", () => {
		assert.equal(p.parse("Jɛlèma̍yâ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jma 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (klu)", () => {
		const samples = [
			"Jɛlèma̍yâ 1:1",
			"Jma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (klu)", () => {
		assert.equal(p.parse("Isìki̍ɛ̀ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Isk 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (klu)", () => {
		const samples = [
			"Isìki̍ɛ̀ 1:1",
			"Isk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (klu)", () => {
		assert.equal(p.parse("Dàni̍ɔ̍ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dàn 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (klu)", () => {
		const samples = [
			"Dàni̍ɔ̍ 1:1",
			"Dàn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (klu)", () => {
		assert.equal(p.parse("Hose̍à 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (klu)", () => {
		const samples = [
			"Hose̍à 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (klu)", () => {
		assert.equal(p.parse("Jo̍wɛ̀ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jo̍w 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (klu)", () => {
		const samples = [
			"Jo̍wɛ̀ 1:1",
			"Jo̍w 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (klu)", () => {
		assert.equal(p.parse("Emɔsèh 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Emo̍ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (klu)", () => {
		const samples = [
			"Emɔsèh 1:1",
			"Emo̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (klu)", () => {
		assert.equal(p.parse("Obàdi̍yâ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obà 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (klu)", () => {
		const samples = [
			"Obàdi̍yâ 1:1",
			"Obà 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (klu)", () => {
		assert.equal(p.parse("Jòna̍ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jna̍ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (klu)", () => {
		const samples = [
			"Jòna̍ 1:1",
			"Jna̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (klu)", () => {
		assert.equal(p.parse("Mi̍kà 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mi̍k 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (klu)", () => {
		const samples = [
			"Mi̍kà 1:1",
			"Mi̍k 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (klu)", () => {
		assert.equal(p.parse("Na̍hùm 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Na̍h 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (klu)", () => {
		const samples = [
			"Na̍hùm 1:1",
			"Na̍h 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (klu)", () => {
		assert.equal(p.parse("Hàbaku̍kî 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hàb 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (klu)", () => {
		const samples = [
			"Hàbaku̍kî 1:1",
			"Hàb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (klu)", () => {
		assert.equal(p.parse("Sèfani̍yâ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sèf 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (klu)", () => {
		const samples = [
			"Sèfani̍yâ 1:1",
			"Sèf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (klu)", () => {
		assert.equal(p.parse("Ha̍kì 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hàk 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (klu)", () => {
		const samples = [
			"Ha̍kì 1:1",
			"Hàk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (klu)", () => {
		assert.equal(p.parse("Sàkàwla̍yà 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sàk 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (klu)", () => {
		const samples = [
			"Sàkàwla̍yà 1:1",
			"Sàk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (klu)", () => {
		assert.equal(p.parse("Malea̍kì 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (klu)", () => {
		const samples = [
			"Malea̍kì 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (klu)", () => {
		assert.equal(p.parse("Mati̍u̍ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (klu)", () => {
		const samples = [
			"Mati̍u̍ 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (klu)", () => {
		assert.equal(p.parse("Make̍h 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (klu)", () => {
		const samples = [
			"Make̍h 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (klu)", () => {
		assert.equal(p.parse("Duku̍ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Duk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (klu)", () => {
		const samples = [
			"Duku̍ 1:1",
			"Duk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (klu)", () => {
		assert.equal(p.parse("1Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jɔ̀ni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jɔ̀ni 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (klu)", () => {
		const samples = [
			"1Jn 1:1",
			"1 Jɔ̀ni 1:1",
			"1. Jɔ̀ni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (klu)", () => {
		assert.equal(p.parse("2Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jɔ̀ni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jɔ̀ni 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (klu)", () => {
		const samples = [
			"2Jn 1:1",
			"2 Jɔ̀ni 1:1",
			"2. Jɔ̀ni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (klu)", () => {
		assert.equal(p.parse("3 Jɔ̀ni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (klu)", () => {
		const samples = [
			"3 Jɔ̀ni 1:1",
			"3Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (klu)", () => {
		assert.equal(p.parse("Jɔ̀ni 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jɔ̀n 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (klu)", () => {
		const samples = [
			"Jɔ̀ni 1:1",
			"Jɔ̀n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (klu)", () => {
		assert.equal(p.parse("Tàdloyɔ˖‑a̍ Nunu Dɛ˖ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Nun 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (klu)", () => {
		const samples = [
			"Tàdloyɔ˖‑a̍ Nunu Dɛ˖ 1:1",
			"Nun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (klu)", () => {
		assert.equal(p.parse("Wlo̍mâ Nyɔ˖ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Wlo̍ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (klu)", () => {
		const samples = [
			"Wlo̍mâ Nyɔ˖ 1:1",
			"Wlo̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (klu)", () => {
		assert.equal(p.parse("1 Kɔwli̍ntèh Nyɔ˖ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔwli̍ntèh Nyɔ˖ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kɔ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (klu)", () => {
		const samples = [
			"1 Kɔwli̍ntèh Nyɔ˖ 1:1",
			"1. Kɔwli̍ntèh Nyɔ˖ 1:1",
			"1Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (klu)", () => {
		assert.equal(p.parse("2 Kɔwli̍ntèh Nyɔ˖ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔwli̍ntèh Nyɔ˖ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kɔ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (klu)", () => {
		const samples = [
			"2 Kɔwli̍ntèh Nyɔ˖ 1:1",
			"2. Kɔwli̍ntèh Nyɔ˖ 1:1",
			"2Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (klu)", () => {
		assert.equal(p.parse("Kɔlɔ̍sèh Nyɔ˖ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kɔl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (klu)", () => {
		const samples = [
			"Kɔlɔ̍sèh Nyɔ˖ 1:1",
			"Kɔl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (klu)", () => {
		assert.equal(p.parse("Kàla̍tià Nyɔ˖ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kàl 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (klu)", () => {
		const samples = [
			"Kàla̍tià Nyɔ˖ 1:1",
			"Kàl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (klu)", () => {
		assert.equal(p.parse("Ɛfɛ̍sɔ̀ Nyɔ˖ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛfɛ̍ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (klu)", () => {
		const samples = [
			"Ɛfɛ̍sɔ̀ Nyɔ˖ 1:1",
			"Ɛfɛ̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (klu)", () => {
		assert.equal(p.parse("Fili̍pì Nyɔ˖ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (klu)", () => {
		const samples = [
			"Fili̍pì Nyɔ˖ 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (klu)", () => {
		assert.equal(p.parse("1 Tɛsàlɔ̍ni̍kà Nyɔ˖ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsàlɔ̍ni̍kà Nyɔ˖ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tɛ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (klu)", () => {
		const samples = [
			"1 Tɛsàlɔ̍ni̍kà Nyɔ˖ 1:1",
			"1. Tɛsàlɔ̍ni̍kà Nyɔ˖ 1:1",
			"1Tɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (klu)", () => {
		assert.equal(p.parse("2 Tɛsàlɔ̍ni̍kà Nyɔ˖ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsàlɔ̍ni̍kà Nyɔ˖ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tɛ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (klu)", () => {
		const samples = [
			"2 Tɛsàlɔ̍ni̍kà Nyɔ˖ 1:1",
			"2. Tɛsàlɔ̍ni̍kà Nyɔ˖ 1:1",
			"2Tɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (klu)", () => {
		assert.equal(p.parse("1 Timoti̍ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti̍ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (klu)", () => {
		const samples = [
			"1 Timoti̍ 1:1",
			"1. Timoti̍ 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (klu)", () => {
		assert.equal(p.parse("2 Timoti̍ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti̍ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (klu)", () => {
		const samples = [
			"2 Timoti̍ 1:1",
			"2. Timoti̍ 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (klu)", () => {
		assert.equal(p.parse("Taetɔ̍sèh 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tat 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (klu)", () => {
		const samples = [
			"Taetɔ̍sèh 1:1",
			"Tat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (klu)", () => {
		assert.equal(p.parse("File̍mòn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (klu)", () => {
		const samples = [
			"File̍mòn 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (klu)", () => {
		assert.equal(p.parse("I̍blû Nyɔ˖ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("I̍bl 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (klu)", () => {
		const samples = [
			"I̍blû Nyɔ˖ 1:1",
			"I̍bl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (klu)", () => {
		assert.equal(p.parse("Jěmsèh 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jěm 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (klu)", () => {
		const samples = [
			"Jěmsèh 1:1",
			"Jěm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (klu)", () => {
		assert.equal(p.parse("1 Pitɛ̍ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pitɛ̍ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (klu)", () => {
		const samples = [
			"1 Pitɛ̍ 1:1",
			"1. Pitɛ̍ 1:1",
			"1Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (klu)", () => {
		assert.equal(p.parse("2 Pitɛ̍ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pitɛ̍ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (klu)", () => {
		const samples = [
			"2 Pitɛ̍ 1:1",
			"2. Pitɛ̍ 1:1",
			"2Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (klu)", () => {
		assert.equal(p.parse("Jǔdi 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jǔd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (klu)", () => {
		const samples = [
			"Jǔdi 1:1",
			"Jǔd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (klu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (klu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn - 3 Jɔ̀ni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn – 3 Jɔ̀ni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn — 3 Jɔ̀ni").osis(), "1John.1-3John.1");
	});
});
