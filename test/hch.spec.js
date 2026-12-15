import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/hch.js";

describe("Localized book Gen (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (hch)", () => {
		assert.equal(p.parse("Tsutɨarika 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Tsut 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (hch)", () => {
		const samples = [
			"Tsutɨarika 1:1",
			"Tsut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (hch)", () => {
		assert.equal(p.parse("Memeyekɨ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Mem 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (hch)", () => {
		const samples = [
			"Memeyekɨ 1:1",
			"Mem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (hch)", () => {
		assert.equal(p.parse("Mawari 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Maw 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (hch)", () => {
		const samples = [
			"Mawari 1:1",
			"Maw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (hch)", () => {
		assert.equal(p.parse("'Inɨatsie 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("'Inɨa 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (hch)", () => {
		const samples = [
			"'Inɨatsie 1:1",
			"'Inɨa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (hch)", () => {
		assert.equal(p.parse("Hiwerika 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Hiw 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (hch)", () => {
		const samples = [
			"Hiwerika 1:1",
			"Hiw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (hch)", () => {
		assert.equal(p.parse("Matsiɨkɨtɨ kemɨratɨa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Mats 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (hch)", () => {
		const samples = [
			"Matsiɨkɨtɨ kemɨratɨa 1:1",
			"Mats 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (hch)", () => {
		assert.equal(p.parse("Hutarieka 'inɨari 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Hut 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (hch)", () => {
		const samples = [
			"Hutarieka 'inɨari 1:1",
			"Hut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (hch)", () => {
		assert.equal(p.parse("Kutsuhexi 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Kuts 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (hch)", () => {
		const samples = [
			"Kutsuhexi 1:1",
			"Kuts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (hch)", () => {
		assert.equal(p.parse("'Itsɨkate 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("'Its 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (hch)", () => {
		const samples = [
			"'Itsɨkate 1:1",
			"'Its 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (hch)", () => {
		assert.equal(p.parse("Xuti 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Xut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (hch)", () => {
		const samples = [
			"Xuti 1:1",
			"Xut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (hch)", () => {
		assert.equal(p.parse("Kitsariyaxi 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Kits 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (hch)", () => {
		const samples = [
			"Kitsariyaxi 1:1",
			"Kits 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (hch)", () => {
		assert.equal(p.parse("1 Tsamuheri 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Tsamuheri 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Tsam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (hch)", () => {
		const samples = [
			"1 Tsamuheri 1:1",
			"1. Tsamuheri 1:1",
			"1Tsam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (hch)", () => {
		assert.equal(p.parse("2 Tsamuheri 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Tsamuheri 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Tsam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (hch)", () => {
		const samples = [
			"2 Tsamuheri 1:1",
			"2. Tsamuheri 1:1",
			"2Tsam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (hch)", () => {
		assert.equal(p.parse("1 Te'aitamete 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Te'aitamete 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Te 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (hch)", () => {
		const samples = [
			"1 Te'aitamete 1:1",
			"1. Te'aitamete 1:1",
			"1Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (hch)", () => {
		assert.equal(p.parse("2 Te'aitamete 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Te'aitamete 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Te 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (hch)", () => {
		const samples = [
			"2 Te'aitamete 1:1",
			"2. Te'aitamete 1:1",
			"2Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (hch)", () => {
		assert.equal(p.parse("1 Kemɨtiuyɨ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kemɨtiuyɨ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Kem 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (hch)", () => {
		const samples = [
			"1 Kemɨtiuyɨ 1:1",
			"1. Kemɨtiuyɨ 1:1",
			"1Kem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (hch)", () => {
		assert.equal(p.parse("2 Kemɨtiuyɨ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kemɨtiuyɨ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Kem 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (hch)", () => {
		const samples = [
			"2 Kemɨtiuyɨ 1:1",
			"2. Kemɨtiuyɨ 1:1",
			"2Kem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (hch)", () => {
		assert.equal(p.parse("'Etsitɨraxi 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("'Ets 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (hch)", () => {
		const samples = [
			"'Etsitɨraxi 1:1",
			"'Ets 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (hch)", () => {
		assert.equal(p.parse("Nehemiyaxi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (hch)", () => {
		const samples = [
			"Nehemiyaxi 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (hch)", () => {
		assert.equal(p.parse("'Etsitexi 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("'Etsi 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (hch)", () => {
		const samples = [
			"'Etsitexi 1:1",
			"'Etsi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (hch)", () => {
		assert.equal(p.parse("Kuwi 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (hch)", () => {
		const samples = [
			"Kuwi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (hch)", () => {
		assert.equal(p.parse("Nɨawari 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Nɨa 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (hch)", () => {
		const samples = [
			"Nɨawari 1:1",
			"Nɨa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (hch)", () => {
		assert.equal(p.parse("Temaiwawemete 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Temai 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (hch)", () => {
		const samples = [
			"Temaiwawemete 1:1",
			"Temai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (hch)", () => {
		assert.equal(p.parse("Ti'ɨkitame 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("'Ɨki 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (hch)", () => {
		const samples = [
			"Ti'ɨkitame 1:1",
			"'Ɨki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (hch)", () => {
		assert.equal(p.parse("Kwikari 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Kwi 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (hch)", () => {
		const samples = [
			"Kwikari 1:1",
			"Kwi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (hch)", () => {
		assert.equal(p.parse("Keremiyaxi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ker 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (hch)", () => {
		const samples = [
			"Keremiyaxi 1:1",
			"Ker 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (hch)", () => {
		assert.equal(p.parse("'Etsekieri 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("'Etse 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (hch)", () => {
		const samples = [
			"'Etsekieri 1:1",
			"'Etse 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (hch)", () => {
		assert.equal(p.parse("Tanieri 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Tan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (hch)", () => {
		const samples = [
			"Tanieri 1:1",
			"Tan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (hch)", () => {
		assert.equal(p.parse("'Utseyaxi 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("'Uts 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (hch)", () => {
		const samples = [
			"'Utseyaxi 1:1",
			"'Uts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (hch)", () => {
		assert.equal(p.parse("Kuheri 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Kuh 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (hch)", () => {
		const samples = [
			"Kuheri 1:1",
			"Kuh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (hch)", () => {
		assert.equal(p.parse("'Amuxi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("'Amu 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (hch)", () => {
		const samples = [
			"'Amuxi 1:1",
			"'Amu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (hch)", () => {
		assert.equal(p.parse("'Awiriyaxi 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("'Awi 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (hch)", () => {
		const samples = [
			"'Awiriyaxi 1:1",
			"'Awi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (hch)", () => {
		assert.equal(p.parse("Kunatsi 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Kun 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (hch)", () => {
		const samples = [
			"Kunatsi 1:1",
			"Kun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (hch)", () => {
		assert.equal(p.parse("Mikeyaxi 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (hch)", () => {
		const samples = [
			"Mikeyaxi 1:1",
			"MiK 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (hch)", () => {
		assert.equal(p.parse("Nahumi 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (hch)", () => {
		const samples = [
			"Nahumi 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (hch)", () => {
		assert.equal(p.parse("'Awakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("'Awa 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (hch)", () => {
		const samples = [
			"'Awakuki 1:1",
			"'Awa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (hch)", () => {
		assert.equal(p.parse("Tsupuniyaxi 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Tsup 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (hch)", () => {
		const samples = [
			"Tsupuniyaxi 1:1",
			"Tsup 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (hch)", () => {
		assert.equal(p.parse("'Akehuxi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("'Ake 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (hch)", () => {
		const samples = [
			"'Akehuxi 1:1",
			"'Ake 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (hch)", () => {
		assert.equal(p.parse("Tsakariyaxi 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Tsak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (hch)", () => {
		const samples = [
			"Tsakariyaxi 1:1",
			"Tsak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (hch)", () => {
		assert.equal(p.parse("Marakiyaxi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mara 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (hch)", () => {
		const samples = [
			"Marakiyaxi 1:1",
			"Mara 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (hch)", () => {
		assert.equal(p.parse("Mateu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (hch)", () => {
		const samples = [
			"Mateu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (hch)", () => {
		assert.equal(p.parse("Marikuxi 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (hch)", () => {
		const samples = [
			"Marikuxi 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (hch)", () => {
		assert.equal(p.parse("Rukaxi 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Ruk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (hch)", () => {
		const samples = [
			"Rukaxi 1:1",
			"Ruk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (hch)", () => {
		assert.equal(p.parse("1Wa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Wani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Wani 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (hch)", () => {
		const samples = [
			"1Wa 1:1",
			"1 Wani 1:1",
			"1. Wani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (hch)", () => {
		assert.equal(p.parse("2Wa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Wani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Wani 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (hch)", () => {
		const samples = [
			"2Wa 1:1",
			"2 Wani 1:1",
			"2. Wani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (hch)", () => {
		assert.equal(p.parse("3 Wani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Wa 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (hch)", () => {
		const samples = [
			"3 Wani 1:1",
			"3Wa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (hch)", () => {
		assert.equal(p.parse("Wani 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Wa 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (hch)", () => {
		const samples = [
			"Wani 1:1",
			"Wa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (hch)", () => {
		assert.equal(p.parse("Nɨ'ariekate 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Nɨ'a 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (hch)", () => {
		const samples = [
			"Nɨ'ariekate 1:1",
			"Nɨ'a 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (hch)", () => {
		assert.equal(p.parse("Xumatari 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Xum 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (hch)", () => {
		const samples = [
			"Xumatari 1:1",
			"Xum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (hch)", () => {
		assert.equal(p.parse("1 Kurinitutari 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kurinitutari 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ku 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (hch)", () => {
		const samples = [
			"1 Kurinitutari 1:1",
			"1. Kurinitutari 1:1",
			"1Ku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (hch)", () => {
		assert.equal(p.parse("2 Kurinitutari 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kurinitutari 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ku 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (hch)", () => {
		const samples = [
			"2 Kurinitutari 1:1",
			"2. Kurinitutari 1:1",
			"2Ku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (hch)", () => {
		assert.equal(p.parse("Kurutsetari 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kur 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (hch)", () => {
		const samples = [
			"Kurutsetari 1:1",
			"Kur 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (hch)", () => {
		assert.equal(p.parse("Karatsiyatari 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kar 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (hch)", () => {
		const samples = [
			"Karatsiyatari 1:1",
			"Kar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (hch)", () => {
		assert.equal(p.parse("'Epetsutari 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("'Epe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (hch)", () => {
		const samples = [
			"'Epetsutari 1:1",
			"'Epe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (hch)", () => {
		assert.equal(p.parse("Piriputari 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pir 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (hch)", () => {
		const samples = [
			"Piriputari 1:1",
			"Pir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (hch)", () => {
		assert.equal(p.parse("1 Tetsarunikatari 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tetsarunikatari 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tets 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (hch)", () => {
		const samples = [
			"1 Tetsarunikatari 1:1",
			"1. Tetsarunikatari 1:1",
			"1Tets 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (hch)", () => {
		assert.equal(p.parse("2 Tetsarunikatari 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tetsarunikatari 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tets 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (hch)", () => {
		const samples = [
			"2 Tetsarunikatari 1:1",
			"2. Tetsarunikatari 1:1",
			"2Tets 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (hch)", () => {
		assert.equal(p.parse("1 Timuteu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timuteu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (hch)", () => {
		const samples = [
			"1 Timuteu 1:1",
			"1. Timuteu 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (hch)", () => {
		assert.equal(p.parse("2 Timuteu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timuteu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (hch)", () => {
		const samples = [
			"2 Timuteu 1:1",
			"2. Timuteu 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (hch)", () => {
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (hch)", () => {
		const samples = [
			"Titu 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (hch)", () => {
		assert.equal(p.parse("Kirimuni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Kir 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (hch)", () => {
		const samples = [
			"Kirimuni 1:1",
			"Kir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (hch)", () => {
		assert.equal(p.parse("Hepɨrayutsixi 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hep 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (hch)", () => {
		const samples = [
			"Hepɨrayutsixi 1:1",
			"Hep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (hch)", () => {
		assert.equal(p.parse("Tsatiyaku 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Tsat 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (hch)", () => {
		const samples = [
			"Tsatiyaku 1:1",
			"Tsat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (hch)", () => {
		assert.equal(p.parse("1 Pekuru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pekuru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (hch)", () => {
		const samples = [
			"1 Pekuru 1:1",
			"1. Pekuru 1:1",
			"1Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (hch)", () => {
		assert.equal(p.parse("2 Pekuru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pekuru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (hch)", () => {
		const samples = [
			"2 Pekuru 1:1",
			"2. Pekuru 1:1",
			"2Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (hch)", () => {
		assert.equal(p.parse("Kura 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (hch)", () => {
		const samples = [
			"Kura 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (hch)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (hch)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Wa - 3 Wani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Wa – 3 Wani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Wa — 3 Wani").osis(), "1John.1-3John.1");
	});
});
