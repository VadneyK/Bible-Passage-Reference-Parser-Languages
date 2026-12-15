import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mrh.js";

describe("Localized book Gen (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (mrh)", () => {
		assert.equal(p.parse("Âthaona 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Âtn 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (mrh)", () => {
		const samples = [
			"Âthaona 1:1",
			"Âtn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (mrh)", () => {
		assert.equal(p.parse("Puasaina 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Pua 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (mrh)", () => {
		const samples = [
			"Puasaina 1:1",
			"Pua 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (mrh)", () => {
		assert.equal(p.parse("Theihthaina 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Ttn 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (mrh)", () => {
		const samples = [
			"Theihthaina 1:1",
			"Ttn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (mrh)", () => {
		assert.equal(p.parse("Maluhreina 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Maluh 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (mrh)", () => {
		const samples = [
			"Maluhreina 1:1",
			"Maluh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (mrh)", () => {
		assert.equal(p.parse("Chaphôhtuna 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Chap 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (mrh)", () => {
		const samples = [
			"Chaphôhtuna 1:1",
			"Chap 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mrh)", () => {
		assert.equal(p.parse("Biephuah 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Biep 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mrh)", () => {
		const samples = [
			"Biephuah 1:1",
			"Biep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (mrh)", () => {
		assert.equal(p.parse("Ryhpachaneina 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ryhpa 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (mrh)", () => {
		const samples = [
			"Ryhpachaneina 1:1",
			"Ryhpa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (mrh)", () => {
		assert.equal(p.parse("Zawsua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Zsua 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (mrh)", () => {
		const samples = [
			"Zawsua 1:1",
			"Zsua 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (mrh)", () => {
		assert.equal(p.parse("Ryureituhpazy 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Rrt 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (mrh)", () => {
		const samples = [
			"Ryureituhpazy 1:1",
			"Rrt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (mrh)", () => {
		assert.equal(p.parse("Ruthi 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (mrh)", () => {
		const samples = [
			"Ruthi 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (mrh)", () => {
		assert.equal(p.parse("Isai 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (mrh)", () => {
		const samples = [
			"Isai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (mrh)", () => {
		assert.equal(p.parse("1 Samuela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (mrh)", () => {
		const samples = [
			"1 Samuela 1:1",
			"1 Sam 1:1",
			"1. Samuela 1:1",
			"1. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (mrh)", () => {
		assert.equal(p.parse("2 Samuela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (mrh)", () => {
		const samples = [
			"2 Samuela 1:1",
			"2 Sam 1:1",
			"2. Samuela 1:1",
			"2. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (mrh)", () => {
		assert.equal(p.parse("1 Abeizy 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Abei 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Abeizy 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Abei 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (mrh)", () => {
		const samples = [
			"1 Abeizy 1:1",
			"1 Abei 1:1",
			"1. Abeizy 1:1",
			"1. Abei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (mrh)", () => {
		assert.equal(p.parse("2 Abeizy 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Abei 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Abeizy 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Abei 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (mrh)", () => {
		const samples = [
			"2 Abeizy 1:1",
			"2 Abei 1:1",
			"2. Abeizy 1:1",
			"2. Abei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (mrh)", () => {
		assert.equal(p.parse("1 Thâtihzyrona 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Ttr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Thâtihzyrona 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Ttr 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (mrh)", () => {
		const samples = [
			"1 Thâtihzyrona 1:1",
			"1 Ttr 1:1",
			"1. Thâtihzyrona 1:1",
			"1. Ttr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (mrh)", () => {
		assert.equal(p.parse("2 Thâtihzyrona 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Ttr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Thâtihzyrona 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Ttr 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (mrh)", () => {
		const samples = [
			"2 Thâtihzyrona 1:1",
			"2 Ttr 1:1",
			"2. Thâtihzyrona 1:1",
			"2. Ttr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (mrh)", () => {
		assert.equal(p.parse("Ezrâ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (mrh)", () => {
		const samples = [
			"Ezrâ 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (mrh)", () => {
		assert.equal(p.parse("Nehemiah 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (mrh)", () => {
		const samples = [
			"Nehemiah 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (mrh)", () => {
		assert.equal(p.parse("Estheri 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (mrh)", () => {
		const samples = [
			"Estheri 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (mrh)", () => {
		assert.equal(p.parse("Zawbâ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Zbâ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (mrh)", () => {
		const samples = [
			"Zawbâ 1:1",
			"Zbâ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (mrh)", () => {
		assert.equal(p.parse("Biesozy 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Bies 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (mrh)", () => {
		const samples = [
			"Biesozy 1:1",
			"Bies 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (mrh)", () => {
		assert.equal(p.parse("Biechhotuhpa 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Biech 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (mrh)", () => {
		const samples = [
			"Biechhotuhpa 1:1",
			"Biech 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (mrh)", () => {
		assert.equal(p.parse("Hlazy Hla 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Hhl 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (mrh)", () => {
		const samples = [
			"Hlazy Hla 1:1",
			"Hhl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (mrh)", () => {
		assert.equal(p.parse("Hlazy 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Hla 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (mrh)", () => {
		const samples = [
			"Hlazy 1:1",
			"Hla 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (mrh)", () => {
		assert.equal(p.parse("Zeremiah 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Zer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (mrh)", () => {
		const samples = [
			"Zeremiah 1:1",
			"Zer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (mrh)", () => {
		assert.equal(p.parse("Ezekia 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezk 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (mrh)", () => {
		const samples = [
			"Ezekia 1:1",
			"Ezk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (mrh)", () => {
		assert.equal(p.parse("Dâniah 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dân 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (mrh)", () => {
		const samples = [
			"Dâniah 1:1",
			"Dân 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (mrh)", () => {
		assert.equal(p.parse("Hôsia 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hôs 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (mrh)", () => {
		const samples = [
			"Hôsia 1:1",
			"Hôs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (mrh)", () => {
		assert.equal(p.parse("Zôela 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Zôe 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (mrh)", () => {
		const samples = [
			"Zôela 1:1",
			"Zôe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (mrh)", () => {
		assert.equal(p.parse("Amôsâ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ams 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (mrh)", () => {
		const samples = [
			"Amôsâ 1:1",
			"Ams 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (mrh)", () => {
		assert.equal(p.parse("Ôbadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ôbd 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (mrh)", () => {
		const samples = [
			"Ôbadia 1:1",
			"Ôbd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (mrh)", () => {
		assert.equal(p.parse("Zawna 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Zna 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (mrh)", () => {
		const samples = [
			"Zawna 1:1",
			"Zna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (mrh)", () => {
		assert.equal(p.parse("Mikâ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (mrh)", () => {
		const samples = [
			"Mikâ 1:1",
			"MiK 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (mrh)", () => {
		assert.equal(p.parse("Nâhu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nâh 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (mrh)", () => {
		const samples = [
			"Nâhu 1:1",
			"Nâh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (mrh)", () => {
		assert.equal(p.parse("Habaku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (mrh)", () => {
		const samples = [
			"Habaku 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (mrh)", () => {
		assert.equal(p.parse("Zephania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zep 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (mrh)", () => {
		const samples = [
			"Zephania 1:1",
			"Zep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (mrh)", () => {
		assert.equal(p.parse("Hâkai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hâk 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (mrh)", () => {
		const samples = [
			"Hâkai 1:1",
			"Hâk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (mrh)", () => {
		assert.equal(p.parse("Zekaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zkr 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (mrh)", () => {
		const samples = [
			"Zekaria 1:1",
			"Zkr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (mrh)", () => {
		assert.equal(p.parse("Malakhai 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (mrh)", () => {
		const samples = [
			"Malakhai 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mrh)", () => {
		assert.equal(p.parse("Mathai 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mrh)", () => {
		const samples = [
			"Mathai 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mrh)", () => {
		assert.equal(p.parse("Mâka 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mka 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mrh)", () => {
		const samples = [
			"Mâka 1:1",
			"Mka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mrh)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mrh)", () => {
		const samples = [
			"Luka 1:1",
			"Lka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mrh)", () => {
		assert.equal(p.parse("1 Zawhâna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Zhn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zawhâna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zhn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mrh)", () => {
		const samples = [
			"1 Zawhâna 1:1",
			"1 Zhn 1:1",
			"1. Zawhâna 1:1",
			"1. Zhn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mrh)", () => {
		assert.equal(p.parse("2 Zawhâna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Zhn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zawhâna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zhn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mrh)", () => {
		const samples = [
			"2 Zawhâna 1:1",
			"2 Zhn 1:1",
			"2. Zawhâna 1:1",
			"2. Zhn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mrh)", () => {
		assert.equal(p.parse("3 Zawhâna 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Zhn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Zawhâna 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Zhn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mrh)", () => {
		const samples = [
			"3 Zawhâna 1:1",
			"3 Zhn 1:1",
			"3. Zawhâna 1:1",
			"3. Zhn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mrh)", () => {
		assert.equal(p.parse("Zawhâna 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Zhn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mrh)", () => {
		const samples = [
			"Zawhâna 1:1",
			"Zhn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mrh)", () => {
		assert.equal(p.parse("Hmotaopazy 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hmt 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mrh)", () => {
		const samples = [
			"Hmotaopazy 1:1",
			"Hmt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mrh)", () => {
		assert.equal(p.parse("Rawma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mrh)", () => {
		const samples = [
			"Rawma 1:1",
			"Rma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mrh)", () => {
		assert.equal(p.parse("1 Kawrini 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kaw 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kawrini 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kaw 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mrh)", () => {
		const samples = [
			"1 Kawrini 1:1",
			"1 Kaw 1:1",
			"1. Kawrini 1:1",
			"1. Kaw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mrh)", () => {
		assert.equal(p.parse("2 Kawrini 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kaw 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kawrini 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kaw 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mrh)", () => {
		const samples = [
			"2 Kawrini 1:1",
			"2 Kaw 1:1",
			"2. Kawrini 1:1",
			"2. Kaw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mrh)", () => {
		assert.equal(p.parse("Kaolaosâ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kao 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mrh)", () => {
		const samples = [
			"Kaolaosâ 1:1",
			"Kao 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mrh)", () => {
		assert.equal(p.parse("Kalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mrh)", () => {
		const samples = [
			"Kalatia 1:1",
			"Kal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mrh)", () => {
		assert.equal(p.parse("Ephesi 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mrh)", () => {
		const samples = [
			"Ephesi 1:1",
			"Eph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mrh)", () => {
		assert.equal(p.parse("Philipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mrh)", () => {
		const samples = [
			"Philipi 1:1",
			"Phil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mrh)", () => {
		assert.equal(p.parse("1 Thysalawnika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thys 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thysalawnika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thys 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mrh)", () => {
		const samples = [
			"1 Thysalawnika 1:1",
			"1 Thys 1:1",
			"1. Thysalawnika 1:1",
			"1. Thys 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mrh)", () => {
		assert.equal(p.parse("2 Thysalawnika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thys 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thysalawnika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thys 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mrh)", () => {
		const samples = [
			"2 Thysalawnika 1:1",
			"2 Thys 1:1",
			"2. Thysalawnika 1:1",
			"2. Thys 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mrh)", () => {
		assert.equal(p.parse("1 Timawthy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timawthy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mrh)", () => {
		const samples = [
			"1 Timawthy 1:1",
			"1 Tim 1:1",
			"1. Timawthy 1:1",
			"1. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mrh)", () => {
		assert.equal(p.parse("2 Timawthy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timawthy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mrh)", () => {
		const samples = [
			"2 Timawthy 1:1",
			"2 Tim 1:1",
			"2. Timawthy 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mrh)", () => {
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mrh)", () => {
		const samples = [
			"Titu 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mrh)", () => {
		assert.equal(p.parse("Philemaw 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Philm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mrh)", () => {
		const samples = [
			"Philemaw 1:1",
			"Philm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mrh)", () => {
		assert.equal(p.parse("Hebrai 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mrh)", () => {
		const samples = [
			"Hebrai 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mrh)", () => {
		assert.equal(p.parse("Zâmie 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Zâm 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mrh)", () => {
		const samples = [
			"Zâmie 1:1",
			"Zâm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mrh)", () => {
		assert.equal(p.parse("1 Pity 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pity 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pit 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mrh)", () => {
		const samples = [
			"1 Pity 1:1",
			"1 Pit 1:1",
			"1. Pity 1:1",
			"1. Pit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mrh)", () => {
		assert.equal(p.parse("2 Pity 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pity 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pit 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mrh)", () => {
		const samples = [
			"2 Pity 1:1",
			"2 Pit 1:1",
			"2. Pity 1:1",
			"2. Pit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mrh)", () => {
		assert.equal(p.parse("Zudâh 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Zud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mrh)", () => {
		const samples = [
			"Zudâh 1:1",
			"Zud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mrh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mrh)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zawhâna - 3 Zawhâna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zawhâna – 3 Zawhâna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Zawhâna — 3 Zawhâna").osis(), "1John.1-3John.1");
	});
});
