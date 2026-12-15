import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/sid.js";

describe("Localized book Gen (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (sid)", () => {
		assert.equal(p.parse("Kalaqama 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Kal 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (sid)", () => {
		const samples = [
			"Kalaqama 1:1",
			"Kal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (sid)", () => {
		assert.equal(p.parse("Fulo 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ful 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (sid)", () => {
		const samples = [
			"Fulo 1:1",
			"Ful 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (sid)", () => {
		assert.equal(p.parse("Leewaawoota 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lew 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (sid)", () => {
		const samples = [
			"Leewaawoota 1:1",
			"Lew 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (sid)", () => {
		assert.equal(p.parse("Kiiro 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kir 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (sid)", () => {
		const samples = [
			"Kiiro 1:1",
			"Kir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (sid)", () => {
		assert.equal(p.parse("Ermiyaasi Qurto 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Erq 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (sid)", () => {
		const samples = [
			"Ermiyaasi Qurto 1:1",
			"Erq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (sid)", () => {
		assert.equal(p.parse("Yohaannis Ajuuja 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Aju 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (sid)", () => {
		const samples = [
			"Yohaannis Ajuuja 1:1",
			"Aju 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (sid)", () => {
		assert.equal(p.parse("Marro 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (sid)", () => {
		const samples = [
			"Marro 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (sid)", () => {
		assert.equal(p.parse("Iyyaasu 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Iya 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (sid)", () => {
		const samples = [
			"Iyyaasu 1:1",
			"Iya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (sid)", () => {
		assert.equal(p.parse("Ejjeetto 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Eje 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (sid)", () => {
		const samples = [
			"Ejjeetto 1:1",
			"Eje 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (sid)", () => {
		assert.equal(p.parse("Ruuti 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (sid)", () => {
		const samples = [
			"Ruuti 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (sid)", () => {
		assert.equal(p.parse("Isayaasi 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (sid)", () => {
		const samples = [
			"Isayaasi 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (sid)", () => {
		assert.equal(p.parse("Umi Saamueeli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Umi. Saamueeli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (sid)", () => {
		const samples = [
			"Umi Saamueeli 1:1",
			"Umi. Saamueeli 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (sid)", () => {
		assert.equal(p.parse("Layinki Saamueeli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Layinki. Saamueeli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (sid)", () => {
		const samples = [
			"Layinki Saamueeli 1:1",
			"Layinki. Saamueeli 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (sid)", () => {
		assert.equal(p.parse("Umi Mootoolla 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Umi. Mootoolla 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Mot 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (sid)", () => {
		const samples = [
			"Umi Mootoolla 1:1",
			"Umi. Mootoolla 1:1",
			"1Mot 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (sid)", () => {
		assert.equal(p.parse("Layinki Mootoolla 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Layinki. Mootoolla 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Mot 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (sid)", () => {
		const samples = [
			"Layinki Mootoolla 1:1",
			"Layinki. Mootoolla 1:1",
			"2Mot 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (sid)", () => {
		assert.equal(p.parse("Umi Duduwo 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Umi. Duduwo 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Dud 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (sid)", () => {
		const samples = [
			"Umi Duduwo 1:1",
			"Umi. Duduwo 1:1",
			"1Dud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (sid)", () => {
		assert.equal(p.parse("Layinki Duduwo 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Layinki. Duduwo 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Dud 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (sid)", () => {
		const samples = [
			"Layinki Duduwo 1:1",
			"Layinki. Duduwo 1:1",
			"2Dud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (sid)", () => {
		assert.equal(p.parse("Izira 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Izi 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (sid)", () => {
		const samples = [
			"Izira 1:1",
			"Izi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (sid)", () => {
		assert.equal(p.parse("Nehimiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (sid)", () => {
		const samples = [
			"Nehimiya 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (sid)", () => {
		assert.equal(p.parse("Asteeri 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ast 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (sid)", () => {
		const samples = [
			"Asteeri 1:1",
			"Ast 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (sid)", () => {
		assert.equal(p.parse("Iyyoobi 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Iyo 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (sid)", () => {
		const samples = [
			"Iyyoobi 1:1",
			"Iyo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (sid)", () => {
		assert.equal(p.parse("Lawishsha 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Law 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (sid)", () => {
		const samples = [
			"Lawishsha 1:1",
			"Law 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (sid)", () => {
		assert.equal(p.parse("Rosiisaancho 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ros 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (sid)", () => {
		const samples = [
			"Rosiisaancho 1:1",
			"Ros 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (sid)", () => {
		assert.equal(p.parse("Faarso Roore Faarso 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Farf 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (sid)", () => {
		const samples = [
			"Faarso Roore Faarso 1:1",
			"Farf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (sid)", () => {
		assert.equal(p.parse("Faarso 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Far 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (sid)", () => {
		const samples = [
			"Faarso 1:1",
			"Far 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (sid)", () => {
		assert.equal(p.parse("Ermiyaasi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Erm 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (sid)", () => {
		const samples = [
			"Ermiyaasi 1:1",
			"Erm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (sid)", () => {
		assert.equal(p.parse("Hiziqeeli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hiz 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (sid)", () => {
		const samples = [
			"Hiziqeeli 1:1",
			"Hiz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (sid)", () => {
		assert.equal(p.parse("Daanieeli 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (sid)", () => {
		const samples = [
			"Daanieeli 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (sid)", () => {
		assert.equal(p.parse("Hoosei 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (sid)", () => {
		const samples = [
			"Hoosei 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (sid)", () => {
		assert.equal(p.parse("Iyueeli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Iyu 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (sid)", () => {
		const samples = [
			"Iyueeli 1:1",
			"Iyu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (sid)", () => {
		assert.equal(p.parse("Amootsi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (sid)", () => {
		const samples = [
			"Amootsi 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (sid)", () => {
		assert.equal(p.parse("Abidiyu 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abi 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (sid)", () => {
		const samples = [
			"Abidiyu 1:1",
			"Abi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (sid)", () => {
		assert.equal(p.parse("Yoonaasi 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (sid)", () => {
		const samples = [
			"Yoonaasi 1:1",
			"Yon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (sid)", () => {
		assert.equal(p.parse("Mikiyaasi 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (sid)", () => {
		const samples = [
			"Mikiyaasi 1:1",
			"MiK 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (sid)", () => {
		assert.equal(p.parse("Nahoomi 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (sid)", () => {
		const samples = [
			"Nahoomi 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (sid)", () => {
		assert.equal(p.parse("Imbaaqoomi 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Imb 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (sid)", () => {
		const samples = [
			"Imbaaqoomi 1:1",
			"Imb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (sid)", () => {
		assert.equal(p.parse("Soffooniyaasi 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (sid)", () => {
		const samples = [
			"Soffooniyaasi 1:1",
			"Sof 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (sid)", () => {
		assert.equal(p.parse("Hage 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (sid)", () => {
		const samples = [
			"Hage 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (sid)", () => {
		assert.equal(p.parse("Zakkaariyaasi 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (sid)", () => {
		const samples = [
			"Zakkaariyaasi 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (sid)", () => {
		assert.equal(p.parse("Milkiyaasi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mil 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (sid)", () => {
		const samples = [
			"Milkiyaasi 1:1",
			"Mil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (sid)", () => {
		assert.equal(p.parse("Maatewoosi 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (sid)", () => {
		const samples = [
			"Maatewoosi 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (sid)", () => {
		assert.equal(p.parse("Maarqoosi 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Maq 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (sid)", () => {
		const samples = [
			"Maarqoosi 1:1",
			"Maq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (sid)", () => {
		assert.equal(p.parse("Luqaasi 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luq 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (sid)", () => {
		const samples = [
			"Luqaasi 1:1",
			"Luq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (sid)", () => {
		assert.equal(p.parse("1Yoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Umi Yohaannisi 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Umi. Yohaannisi 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (sid)", () => {
		const samples = [
			"1Yoh 1:1",
			"Umi Yohaannisi 1:1",
			"Umi. Yohaannisi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (sid)", () => {
		assert.equal(p.parse("2Yoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Layinki Yohaannisi 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Layinki. Yohaannisi 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (sid)", () => {
		const samples = [
			"2Yoh 1:1",
			"Layinki Yohaannisi 1:1",
			"Layinki. Yohaannisi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (sid)", () => {
		assert.equal(p.parse("Sayikki Yohaannisi 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yoh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (sid)", () => {
		const samples = [
			"Sayikki Yohaannisi 1:1",
			"3Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (sid)", () => {
		assert.equal(p.parse("Yohaannisi 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (sid)", () => {
		const samples = [
			"Yohaannisi 1:1",
			"Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (sid)", () => {
		assert.equal(p.parse("Soqqamaasinete Looso 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Soq 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (sid)", () => {
		const samples = [
			"Soqqamaasinete Looso 1:1",
			"Soq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (sid)", () => {
		assert.equal(p.parse("Roomu Sokka 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (sid)", () => {
		const samples = [
			"Roomu Sokka 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (sid)", () => {
		assert.equal(p.parse("Umi Qorontoosi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Umi. Qorontoosi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Qor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (sid)", () => {
		const samples = [
			"Umi Qorontoosi 1:1",
			"Umi. Qorontoosi 1:1",
			"1Qor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (sid)", () => {
		assert.equal(p.parse("Layinki Qorontoosi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Layinki. Qorontoosi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Qor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (sid)", () => {
		const samples = [
			"Layinki Qorontoosi 1:1",
			"Layinki. Qorontoosi 1:1",
			"2Qor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (sid)", () => {
		assert.equal(p.parse("Qolasiyaasi Sokka 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Qol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (sid)", () => {
		const samples = [
			"Qolasiyaasi Sokka 1:1",
			"Qol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (sid)", () => {
		assert.equal(p.parse("Galatiyu Sokka 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (sid)", () => {
		const samples = [
			"Galatiyu Sokka 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (sid)", () => {
		assert.equal(p.parse("Efesooni Sokka 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (sid)", () => {
		const samples = [
			"Efesooni Sokka 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (sid)", () => {
		assert.equal(p.parse("Filiphisiyusi Sokka 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (sid)", () => {
		const samples = [
			"Filiphisiyusi Sokka 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (sid)", () => {
		assert.equal(p.parse("Umi Teselonqe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Umi. Teselonqe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (sid)", () => {
		const samples = [
			"Umi Teselonqe 1:1",
			"Umi. Teselonqe 1:1",
			"1Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (sid)", () => {
		assert.equal(p.parse("Layinki Teselonqe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Layinki. Teselonqe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (sid)", () => {
		const samples = [
			"Layinki Teselonqe 1:1",
			"Layinki. Teselonqe 1:1",
			"2Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (sid)", () => {
		assert.equal(p.parse("Umi Ximootewoosi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Umi. Ximootewoosi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Xim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (sid)", () => {
		const samples = [
			"Umi Ximootewoosi 1:1",
			"Umi. Ximootewoosi 1:1",
			"1Xim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (sid)", () => {
		assert.equal(p.parse("Layinki Ximootewoosi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Layinki. Ximootewoosi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Xim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (sid)", () => {
		const samples = [
			"Layinki Ximootewoosi 1:1",
			"Layinki. Ximootewoosi 1:1",
			"2Xim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (sid)", () => {
		assert.equal(p.parse("Tiito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (sid)", () => {
		const samples = [
			"Tiito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (sid)", () => {
		assert.equal(p.parse("Filimoona 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Film 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (sid)", () => {
		const samples = [
			"Filimoona 1:1",
			"Film 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (sid)", () => {
		assert.equal(p.parse("Ibiraawoota 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibi 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (sid)", () => {
		const samples = [
			"Ibiraawoota 1:1",
			"Ibi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (sid)", () => {
		assert.equal(p.parse("Yaiqoobi 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yai 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (sid)", () => {
		const samples = [
			"Yaiqoobi 1:1",
			"Yai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (sid)", () => {
		assert.equal(p.parse("Umi Pheexiroosi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Umi. Pheexiroosi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Phe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (sid)", () => {
		const samples = [
			"Umi Pheexiroosi 1:1",
			"Umi. Pheexiroosi 1:1",
			"1Phe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (sid)", () => {
		assert.equal(p.parse("Layinki Pheexiroosi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Layinki. Pheexiroosi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Phe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (sid)", () => {
		const samples = [
			"Layinki Pheexiroosi 1:1",
			"Layinki. Pheexiroosi 1:1",
			"2Phe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (sid)", () => {
		assert.equal(p.parse("Yihuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yih 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (sid)", () => {
		const samples = [
			"Yihuda 1:1",
			"Yih 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (sid)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (sid)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoh - Sayikki Yohaannisi").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoh – Sayikki Yohaannisi").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoh — Sayikki Yohaannisi").osis(), "1John.1-3John.1");
	});
});
