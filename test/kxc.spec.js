import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kxc.js";

describe("Localized book Gen (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kxc)", () => {
		assert.equal(p.parse("Mataafa Uumata 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("uuma 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kxc)", () => {
		const samples = [
			"Mataafa Uumata 1:1",
			"uuma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (kxc)", () => {
		assert.equal(p.parse("Mataafa Sooketa 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("sooka 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (kxc)", () => {
		const samples = [
			"Mataafa Sooketa 1:1",
			"sooka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (kxc)", () => {
		assert.equal(p.parse("Mataafa orra Lewi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lewi 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (kxc)", () => {
		const samples = [
			"Mataafa orra Lewi 1:1",
			"Lewi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (kxc)", () => {
		assert.equal(p.parse("Mataafa Dikoota 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("dikoota 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (kxc)", () => {
		const samples = [
			"Mataafa Dikoota 1:1",
			"dikoota 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (kxc)", () => {
		assert.equal(p.parse("Pooyta Ermiyaasi 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("pooyi 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (kxc)", () => {
		const samples = [
			"Pooyta Ermiyaasi 1:1",
			"pooyi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kxc)", () => {
		assert.equal(p.parse("Keleshaata 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("kele 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kxc)", () => {
		const samples = [
			"Keleshaata 1:1",
			"kele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (kxc)", () => {
		assert.equal(p.parse("Mataafa oppa' Ooreta 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ooreta 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (kxc)", () => {
		const samples = [
			"Mataafa oppa' Ooreta 1:1",
			"ooreta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (kxc)", () => {
		assert.equal(p.parse("Mataafa Iyyaasu 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Iyya 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (kxc)", () => {
		const samples = [
			"Mataafa Iyyaasu 1:1",
			"Iyya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (kxc)", () => {
		assert.equal(p.parse("Mataafa Taanynyada 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("taanynya 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (kxc)", () => {
		const samples = [
			"Mataafa Taanynyada 1:1",
			"taanynya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (kxc)", () => {
		assert.equal(p.parse("Mataafa Rutti 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rutti 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (kxc)", () => {
		const samples = [
			"Mataafa Rutti 1:1",
			"Rutti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (kxc)", () => {
		assert.equal(p.parse("Xuuma Issayyaasi 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Issa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (kxc)", () => {
		const samples = [
			"Xuuma Issayyaasi 1:1",
			"Issa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (kxc)", () => {
		assert.equal(p.parse("Mataafa Saamu'eeli a paayyota 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Saamu a 1ta 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (kxc)", () => {
		const samples = [
			"Mataafa Saamu'eeli a paayyota 1:1",
			"Saamu a 1ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (kxc)", () => {
		assert.equal(p.parse("Mataafa Saamu'eeli a lammatta 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Saamu a 2ta 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (kxc)", () => {
		const samples = [
			"Mataafa Saamu'eeli a lammatta 1:1",
			"Saamu a 2ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (kxc)", () => {
		assert.equal(p.parse("Mataafa a Nuqussa a paayyota 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("nuqu a 1ta 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (kxc)", () => {
		const samples = [
			"Mataafa a Nuqussa a paayyota 1:1",
			"nuqu a 1ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (kxc)", () => {
		assert.equal(p.parse("Mataafa a Nuqussa a lammatta 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("nuqu a 2ta 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (kxc)", () => {
		const samples = [
			"Mataafa a Nuqussa a lammatta 1:1",
			"nuqu a 2ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (kxc)", () => {
		assert.equal(p.parse("Mataafa Otoowwa a paayyota 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("otoo a 1ta 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (kxc)", () => {
		const samples = [
			"Mataafa Otoowwa a paayyota 1:1",
			"otoo a 1ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (kxc)", () => {
		assert.equal(p.parse("Mataafa Otoowwa a lammatta 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("otoo a 2ta 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (kxc)", () => {
		const samples = [
			"Mataafa Otoowwa a lammatta 1:1",
			"otoo a 2ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (kxc)", () => {
		assert.equal(p.parse("Mataafa Isira 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Isi 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (kxc)", () => {
		const samples = [
			"Mataafa Isira 1:1",
			"Isi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (kxc)", () => {
		assert.equal(p.parse("Mataafa a Nehimya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehi 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (kxc)", () => {
		const samples = [
			"Mataafa a Nehimya 1:1",
			"Nehi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (kxc)", () => {
		assert.equal(p.parse("Mataafa Asteeri 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("As 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (kxc)", () => {
		const samples = [
			"Mataafa Asteeri 1:1",
			"As 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (kxc)", () => {
		assert.equal(p.parse("Mataafa Iyyoopi 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Iyyo 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (kxc)", () => {
		const samples = [
			"Mataafa Iyyoopi 1:1",
			"Iyyo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (kxc)", () => {
		assert.equal(p.parse("Mataafa Masmuureta 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Mas 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (kxc)", () => {
		const samples = [
			"Mataafa Masmuureta 1:1",
			"Mas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (kxc)", () => {
		assert.equal(p.parse("Mataafa Pahana 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("phana 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (kxc)", () => {
		const samples = [
			"Mataafa Pahana 1:1",
			"phana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (kxc)", () => {
		assert.equal(p.parse("Mataafa Dehaamta 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("deha 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (kxc)", () => {
		const samples = [
			"Mataafa Dehaamta 1:1",
			"deha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (kxc)", () => {
		assert.equal(p.parse("Masmuureta a masmuurewwa piisa qara jaallitto 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("jaala 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (kxc)", () => {
		const samples = [
			"Masmuureta a masmuurewwa piisa qara jaallitto 1:1",
			"jaala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (kxc)", () => {
		assert.equal(p.parse("Xuuma Ermiyaasi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Er 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (kxc)", () => {
		const samples = [
			"Xuuma Ermiyaasi 1:1",
			"Er 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (kxc)", () => {
		assert.equal(p.parse("Xuuma Hisqeeli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("His 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (kxc)", () => {
		const samples = [
			"Xuuma Hisqeeli 1:1",
			"His 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (kxc)", () => {
		assert.equal(p.parse("Xuuma Taani'eeli 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Taani 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (kxc)", () => {
		const samples = [
			"Xuuma Taani'eeli 1:1",
			"Taani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (kxc)", () => {
		assert.equal(p.parse("Hoose'i 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hoose 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (kxc)", () => {
		const samples = [
			"Hoose'i 1:1",
			"Hoose 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (kxc)", () => {
		assert.equal(p.parse("Xuuma Iyyu'eeli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Iyyu 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (kxc)", () => {
		const samples = [
			"Xuuma Iyyu'eeli 1:1",
			"Iyyu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (kxc)", () => {
		assert.equal(p.parse("Xuuma Amoosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (kxc)", () => {
		const samples = [
			"Xuuma Amoosi 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (kxc)", () => {
		assert.equal(p.parse("Xuuma Aptiyu 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Apti 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (kxc)", () => {
		const samples = [
			"Xuuma Aptiyu 1:1",
			"Apti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (kxc)", () => {
		assert.equal(p.parse("Xuuma Yoonaasi 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yoona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (kxc)", () => {
		const samples = [
			"Xuuma Yoonaasi 1:1",
			"Yoona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (kxc)", () => {
		assert.equal(p.parse("Xuuma Mikkiyaasi 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mikki 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (kxc)", () => {
		const samples = [
			"Xuuma Mikkiyaasi 1:1",
			"Mikki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (kxc)", () => {
		assert.equal(p.parse("Xuuma Nahoomi 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naho 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (kxc)", () => {
		const samples = [
			"Xuuma Nahoomi 1:1",
			"Naho 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (kxc)", () => {
		assert.equal(p.parse("Xuuma Inpaqoomi 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Inpa 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (kxc)", () => {
		const samples = [
			"Xuuma Inpaqoomi 1:1",
			"Inpa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (kxc)", () => {
		assert.equal(p.parse("Xuuma Sofooniyaasi 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofo 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (kxc)", () => {
		const samples = [
			"Xuuma Sofooniyaasi 1:1",
			"Sofo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (kxc)", () => {
		assert.equal(p.parse("Xuuma Hake 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hake 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (kxc)", () => {
		const samples = [
			"Xuuma Hake 1:1",
			"Hake 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (kxc)", () => {
		assert.equal(p.parse("Xuuma Sakkaariyaasi 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sakka 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (kxc)", () => {
		const samples = [
			"Xuuma Sakkaariyaasi 1:1",
			"Sakka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (kxc)", () => {
		assert.equal(p.parse("Xuuma Milkiyaasi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mil 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (kxc)", () => {
		const samples = [
			"Xuuma Milkiyaasi 1:1",
			"Mil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kxc)", () => {
		assert.equal(p.parse("Maatiyoosi 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Maati 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kxc)", () => {
		const samples = [
			"Maatiyoosi 1:1",
			"Maati 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kxc)", () => {
		assert.equal(p.parse("Mariqoosi 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Maari 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kxc)", () => {
		const samples = [
			"Mariqoosi 1:1",
			"Maari 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kxc)", () => {
		assert.equal(p.parse("Luqaasi 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luqa 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kxc)", () => {
		const samples = [
			"Luqaasi 1:1",
			"Luqa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kxc)", () => {
		assert.equal(p.parse("Yohaannisi a paayyota 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Yoha 1ta 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kxc)", () => {
		const samples = [
			"Yohaannisi a paayyota 1:1",
			"Yoha 1ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kxc)", () => {
		assert.equal(p.parse("Yohaannisi a lammatta 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Yoha 2ta 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kxc)", () => {
		const samples = [
			"Yohaannisi a lammatta 1:1",
			"Yoha 2ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kxc)", () => {
		assert.equal(p.parse("Yohaannisi a sessatta 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Yoha 3ta 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kxc)", () => {
		const samples = [
			"Yohaannisi a sessatta 1:1",
			"Yoha 3ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kxc)", () => {
		assert.equal(p.parse("Yohaannisi 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoha 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kxc)", () => {
		const samples = [
			"Yohaannisi 1:1",
			"Yoha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kxc)", () => {
		assert.equal(p.parse("Kodampaya 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("koda 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kxc)", () => {
		const samples = [
			"Kodampaya 1:1",
			"koda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kxc)", () => {
		assert.equal(p.parse("Roomi 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kxc)", () => {
		const samples = [
			"Roomi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kxc)", () => {
		assert.equal(p.parse("Qorontoosi a paayyota 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Qoro 1ta 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kxc)", () => {
		const samples = [
			"Qorontoosi a paayyota 1:1",
			"Qoro 1ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kxc)", () => {
		assert.equal(p.parse("Qorontoosi a lammatta 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Qoro 2ta 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kxc)", () => {
		const samples = [
			"Qorontoosi a lammatta 1:1",
			"Qoro 2ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kxc)", () => {
		assert.equal(p.parse("Qolaasiisi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Qola 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kxc)", () => {
		const samples = [
			"Qolaasiisi 1:1",
			"Qola 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kxc)", () => {
		assert.equal(p.parse("Kelaatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kelaati 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kxc)", () => {
		const samples = [
			"Kelaatiya 1:1",
			"Kelaati 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kxc)", () => {
		assert.equal(p.parse("Efesooni 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kxc)", () => {
		const samples = [
			"Efesooni 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kxc)", () => {
		assert.equal(p.parse("Filippisiyuusi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fili 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kxc)", () => {
		const samples = [
			"Filippisiyuusi 1:1",
			"Fili 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kxc)", () => {
		assert.equal(p.parse("Teseloonqe a paayyota 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tese a 1ta 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kxc)", () => {
		const samples = [
			"Teseloonqe a paayyota 1:1",
			"Tese a 1ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kxc)", () => {
		assert.equal(p.parse("Teseloonqe a lammatta 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tese a 2ta 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kxc)", () => {
		const samples = [
			"Teseloonqe a lammatta 1:1",
			"Tese a 2ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kxc)", () => {
		assert.equal(p.parse("Timotoosi a paayyota 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Timo 1ta 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kxc)", () => {
		const samples = [
			"Timotoosi a paayyota 1:1",
			"Timo 1ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kxc)", () => {
		assert.equal(p.parse("Timotoosi a lammatta 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Timo 2ta 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kxc)", () => {
		const samples = [
			"Timotoosi a lammatta 1:1",
			"Timo 2ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kxc)", () => {
		assert.equal(p.parse("Tiito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kxc)", () => {
		const samples = [
			"Tiito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kxc)", () => {
		assert.equal(p.parse("Filmoona 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kxc)", () => {
		const samples = [
			"Filmoona 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kxc)", () => {
		assert.equal(p.parse("ipro 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ip 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kxc)", () => {
		const samples = [
			"ipro 1:1",
			"Ip 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kxc)", () => {
		assert.equal(p.parse("Yayqoopi 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yay 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kxc)", () => {
		const samples = [
			"Yayqoopi 1:1",
			"Yay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kxc)", () => {
		assert.equal(p.parse("Petroosi a paayyota 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Peti 1ta 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kxc)", () => {
		const samples = [
			"Petroosi a paayyota 1:1",
			"Peti 1ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kxc)", () => {
		assert.equal(p.parse("Petiroosi a lammatta 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Peti 2ta 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kxc)", () => {
		const samples = [
			"Petiroosi a lammatta 1:1",
			"Peti 2ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kxc)", () => {
		assert.equal(p.parse("Yihuta 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yihu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kxc)", () => {
		const samples = [
			"Yihuta 1:1",
			"Yihu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kxc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kxc)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yohaannisi a paayyota - Yohaannisi a sessatta").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yohaannisi a paayyota – Yohaannisi a sessatta").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yohaannisi a paayyota — Yohaannisi a sessatta").osis(), "1John.1-3John.1");
	});
});
