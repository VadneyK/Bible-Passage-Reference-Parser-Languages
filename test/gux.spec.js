import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gux.js";

describe("Localized book Gen (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (gux)", () => {
		assert.equal(p.parse("Mi cilima 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Cil 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (gux)", () => {
		const samples = [
			"Mi cilima 1:1",
			"Cil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (gux)", () => {
		assert.equal(p.parse("Mi Ñama 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ñam 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (gux)", () => {
		const samples = [
			"Mi Ñama 1:1",
			"Ñam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (gux)", () => {
		assert.equal(p.parse("Lefi Buolu Yaaba 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lef 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (gux)", () => {
		const samples = [
			"Lefi Buolu Yaaba 1:1",
			"Levi 1:1",
			"Lef 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (gux)", () => {
		assert.equal(p.parse("Mi Coadima 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Coa 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (gux)", () => {
		const samples = [
			"Mi Coadima 1:1",
			"Coa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (gux)", () => {
		assert.equal(p.parse("Jelemi Bubula 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Jeremi Bubula 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Jbu 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (gux)", () => {
		const samples = [
			"Jelemi Bubula 1:1",
			"Jeremi Bubula 1:1",
			"Jbu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gux)", () => {
		assert.equal(p.parse("Mi Doagidima 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Doa 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gux)", () => {
		const samples = [
			"Mi Doagidima 1:1",
			"Doa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (gux)", () => {
		assert.equal(p.parse("Mi Tiadima 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Tia 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (gux)", () => {
		const samples = [
			"Mi Tiadima 1:1",
			"Tia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (gux)", () => {
		assert.equal(p.parse("Josue 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (gux)", () => {
		const samples = [
			"Josue 1:1",
			"Jos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (gux)", () => {
		assert.equal(p.parse("Bi Bujiaba 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Buj 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (gux)", () => {
		const samples = [
			"Bi Bujiaba 1:1",
			"Buj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (gux)", () => {
		assert.equal(p.parse("Luta 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruti 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Lut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (gux)", () => {
		const samples = [
			"Luta 1:1",
			"Ruti 1:1",
			"Lut 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (gux)", () => {
		assert.equal(p.parse("Esayi 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Esa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (gux)", () => {
		const samples = [
			"Esayi 1:1",
			"Esa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (gux)", () => {
		assert.equal(p.parse("Samueli Tikpiali 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samueli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samueli 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (gux)", () => {
		const samples = [
			"Samueli Tikpiali 1:1",
			"1Sam 1:1",
			"1 Samueli 1:1",
			"1. Samueli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (gux)", () => {
		assert.equal(p.parse("Samueli Tilieli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samueli 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (gux)", () => {
		const samples = [
			"Samueli Tilieli 1:1",
			"2Sam 1:1",
			"2 Samueli 1:1",
			"2. Samueli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (gux)", () => {
		assert.equal(p.parse("Bi Badiba Tikpiali 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Bad 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Bi Badiba 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Bi Badiba 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (gux)", () => {
		const samples = [
			"Bi Badiba Tikpiali 1:1",
			"1Bad 1:1",
			"1 Bi Badiba 1:1",
			"1. Bi Badiba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (gux)", () => {
		assert.equal(p.parse("Bi Badiba Tilieli 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Bad 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Bi Badiba 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Bi Badiba 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (gux)", () => {
		const samples = [
			"Bi Badiba Tilieli 1:1",
			"2Bad 1:1",
			"2 Bi Badiba 1:1",
			"2. Bi Badiba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (gux)", () => {
		assert.equal(p.parse("Bi Badiba Jama Tikpiali 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Baj 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Bi Badiba Jama 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Bi Badiba Jama 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (gux)", () => {
		const samples = [
			"Bi Badiba Jama Tikpiali 1:1",
			"1Baj 1:1",
			"1 Bi Badiba Jama 1:1",
			"1. Bi Badiba Jama 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (gux)", () => {
		assert.equal(p.parse("Bi Badiba Jama Tilieli 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Baj 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Bi Badiba Jama 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Bi Badiba Jama 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (gux)", () => {
		const samples = [
			"Bi Badiba Jama Tilieli 1:1",
			"2Baj 1:1",
			"2 Bi Badiba Jama 1:1",
			"2. Bi Badiba Jama 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (gux)", () => {
		assert.equal(p.parse("Esidilasi 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esidirasi 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esd 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (gux)", () => {
		const samples = [
			"Esidilasi 1:1",
			"Esidirasi 1:1",
			"Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (gux)", () => {
		assert.equal(p.parse("Nehemi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (gux)", () => {
		const samples = [
			"Nehemi 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (gux)", () => {
		assert.equal(p.parse("Esiteri 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esita 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (gux)", () => {
		const samples = [
			"Esiteri 1:1",
			"Esita 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (gux)", () => {
		assert.equal(p.parse("Joba 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jobi 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jb 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (gux)", () => {
		const samples = [
			"Joba 1:1",
			"Jobi 1:1",
			"Job 1:1",
			"Jb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (gux)", () => {
		assert.equal(p.parse("Pisoma 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Pisomi 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Pis 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (gux)", () => {
		const samples = [
			"Pisoma 1:1",
			"Pisomi 1:1",
			"Pis 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (gux)", () => {
		assert.equal(p.parse("Mi Kpanjama 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Kpan 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Kpa 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (gux)", () => {
		const samples = [
			"Mi Kpanjama 1:1",
			"Kpan 1:1",
			"Kpa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (gux)", () => {
		assert.equal(p.parse("O Yanfuodaano 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("O Yanfodaano 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Yanf 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Yfd 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (gux)", () => {
		const samples = [
			"O Yanfuodaano 1:1",
			"O Yanfodaano 1:1",
			"Yanf 1:1",
			"Yfd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (gux)", () => {
		assert.equal(p.parse("I Yani 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Yani 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Yan 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (gux)", () => {
		const samples = [
			"I Yani 1:1",
			"Yani 1:1",
			"Yan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (gux)", () => {
		assert.equal(p.parse("Jelemi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jel 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (gux)", () => {
		const samples = [
			"Jelemi 1:1",
			"Jeremi 1:1",
			"Jel 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (gux)", () => {
		assert.equal(p.parse("Esekieli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Esk 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (gux)", () => {
		const samples = [
			"Esekieli 1:1",
			"Esk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (gux)", () => {
		assert.equal(p.parse("Danieli 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (gux)", () => {
		const samples = [
			"Danieli 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (gux)", () => {
		assert.equal(p.parse("Ose 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (gux)", () => {
		const samples = [
			"Ose 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (gux)", () => {
		assert.equal(p.parse("Joeli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (gux)", () => {
		const samples = [
			"Joeli 1:1",
			"Jl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (gux)", () => {
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (gux)", () => {
		const samples = [
			"Amosi 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (gux)", () => {
		assert.equal(p.parse("Abidiasi 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (gux)", () => {
		const samples = [
			"Abidiasi 1:1",
			"Abd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (gux)", () => {
		assert.equal(p.parse("Jonasa 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonasi 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (gux)", () => {
		const samples = [
			"Jonasa 1:1",
			"Jonasi 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (gux)", () => {
		assert.equal(p.parse("Mise 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mis 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (gux)", () => {
		const samples = [
			"Mise 1:1",
			"Mis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (gux)", () => {
		assert.equal(p.parse("Nahumi 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (gux)", () => {
		const samples = [
			"Nahumi 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (gux)", () => {
		assert.equal(p.parse("Habakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (gux)", () => {
		const samples = [
			"Habakuki 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (gux)", () => {
		assert.equal(p.parse("Sofoni 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (gux)", () => {
		const samples = [
			"Sofoni 1:1",
			"Sof 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (gux)", () => {
		assert.equal(p.parse("Age 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Aje 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (gux)", () => {
		const samples = [
			"Age 1:1",
			"Aje 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (gux)", () => {
		assert.equal(p.parse("Sakali 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sakari 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (gux)", () => {
		const samples = [
			"Sakali 1:1",
			"Sakari 1:1",
			"Sak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (gux)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (gux)", () => {
		const samples = [
			"Malaki 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gux)", () => {
		assert.equal(p.parse("Matiyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matie 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gux)", () => {
		const samples = [
			"Matiyu 1:1",
			"Matie 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gux)", () => {
		assert.equal(p.parse("Marki 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Maka 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gux)", () => {
		const samples = [
			"Marki 1:1",
			"Maka 1:1",
			"Mak 1:1",
			"Mrk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gux)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luki 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gux)", () => {
		const samples = [
			"Luka 1:1",
			"Luki 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gux)", () => {
		assert.equal(p.parse("Jan Tikpiali 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gux)", () => {
		const samples = [
			"Jan Tikpiali 1:1",
			"1Jan 1:1",
			"1 Jan 1:1",
			"1. Jan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gux)", () => {
		assert.equal(p.parse("Jan Tilieli 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gux)", () => {
		const samples = [
			"Jan Tilieli 1:1",
			"2Jan 1:1",
			"2 Jan 1:1",
			"2. Jan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gux)", () => {
		assert.equal(p.parse("Jan Titaali 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gux)", () => {
		const samples = [
			"Jan Titaali 1:1",
			"3 Jan 1:1",
			"3Jan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gux)", () => {
		assert.equal(p.parse("Jan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (gux)", () => {
		const samples = [
			"Jan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gux)", () => {
		assert.equal(p.parse("Jesu Tondiba Tuona 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Jtt 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gux)", () => {
		const samples = [
			"Jesu Tondiba Tuona 1:1",
			"Jtt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gux)", () => {
		assert.equal(p.parse("Loma Yaaba 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Loma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Lom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gux)", () => {
		const samples = [
			"Loma Yaaba 1:1",
			"Loma 1:1",
			"Lom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gux)", () => {
		assert.equal(p.parse("1 Korenti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korenti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kolinta Yaaba Tikpiali 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kol 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gux)", () => {
		const samples = [
			"1 Korenti 1:1",
			"1. Korenti 1:1",
			"Kolinta Yaaba Tikpiali 1:1",
			"1Kol 1:1",
			"1Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gux)", () => {
		assert.equal(p.parse("2 Korenti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korenti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Kolinta Yaaba Tilieli 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kol 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gux)", () => {
		const samples = [
			"2 Korenti 1:1",
			"2. Korenti 1:1",
			"Kolinta Yaaba Tilieli 1:1",
			"2Kol 1:1",
			"2Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gux)", () => {
		assert.equal(p.parse("Kolosa Yaaba 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolo 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (gux)", () => {
		const samples = [
			"Kolosa Yaaba 1:1",
			"Kolosi 1:1",
			"Kolo 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gux)", () => {
		assert.equal(p.parse("Galati Yaaba 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galati 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gux)", () => {
		const samples = [
			"Galati Yaaba 1:1",
			"Galati 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gux)", () => {
		assert.equal(p.parse("Efesa Yaaba 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesa 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gux)", () => {
		const samples = [
			"Efesa Yaaba 1:1",
			"Efesa 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gux)", () => {
		assert.equal(p.parse("Filipa Yaaba 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filp 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gux)", () => {
		const samples = [
			"Filipa Yaaba 1:1",
			"Filipi 1:1",
			"Filp 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gux)", () => {
		assert.equal(p.parse("1 Tesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tesalonika Yaaba Tikpiali 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gux)", () => {
		const samples = [
			"1 Tesaloniki 1:1",
			"1. Tesaloniki 1:1",
			"Tesalonika Yaaba Tikpiali 1:1",
			"1Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gux)", () => {
		assert.equal(p.parse("2 Tesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tesalonika Yaaba Tilieli 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gux)", () => {
		const samples = [
			"2 Tesaloniki 1:1",
			"2. Tesaloniki 1:1",
			"Tesalonika Yaaba Tilieli 1:1",
			"2Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gux)", () => {
		assert.equal(p.parse("Timote Tikpiali 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gux)", () => {
		const samples = [
			"Timote Tikpiali 1:1",
			"1Tim 1:1",
			"1 Timote 1:1",
			"1. Timote 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gux)", () => {
		assert.equal(p.parse("Timote Tilieli 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gux)", () => {
		const samples = [
			"Timote Tilieli 1:1",
			"2Tim 1:1",
			"2 Timote 1:1",
			"2. Timote 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gux)", () => {
		assert.equal(p.parse("Tita 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gux)", () => {
		const samples = [
			"Tita 1:1",
			"Titi 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gux)", () => {
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemo 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gux)", () => {
		const samples = [
			"Filemon 1:1",
			"Filemo 1:1",
			"File 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gux)", () => {
		assert.equal(p.parse("Hebilunba 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebilunba 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebl 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gux)", () => {
		const samples = [
			"Hebilunba 1:1",
			"Ebilunba 1:1",
			"Ebl 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gux)", () => {
		assert.equal(p.parse("Jaka 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jaki 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gux)", () => {
		const samples = [
			"Jaka 1:1",
			"Jaki 1:1",
			"Jak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gux)", () => {
		assert.equal(p.parse("1 Pieri 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pieri 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pieli Tikpiali 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pie 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gux)", () => {
		const samples = [
			"1 Pieri 1:1",
			"1. Pieri 1:1",
			"Pieli Tikpiali 1:1",
			"1Pie 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gux)", () => {
		assert.equal(p.parse("2 Pieri 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pieri 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pieli Tilieli 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pie 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gux)", () => {
		const samples = [
			"2 Pieri 1:1",
			"2. Pieri 1:1",
			"Pieli Tilieli 1:1",
			"2Pie 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gux)", () => {
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gux)", () => {
		const samples = [
			"Juda 1:1",
			"Jude 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle titles (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (gux)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle translations (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (gux)", () => {
		assert.deepEqual(p.parse("Lev 1 (GUX03)").osis_and_translations(), [["Lev.1","GUX03"]]);
		assert.deepEqual(p.parse("Lev 1 (BGP)").osis_and_translations(), [["Lev.1","BGP"]]);
	});
});
describe("Parser helper should handle book ranges (gux)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gux)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Jan Tikpiali - Jan Titaali").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Jan Tikpiali – Jan Titaali").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Jan Tikpiali — Jan Titaali").osis(), "1John.1-3John.1");
	});
});
