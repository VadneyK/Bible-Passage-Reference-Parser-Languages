import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/swk.js";

describe("Localized book Gen (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (swk)", () => {
		assert.equal(p.parse("Kutoma 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Kut. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (swk)", () => {
		const samples = [
			"Kutoma 1:1",
			"Kut. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (swk)", () => {
		assert.equal(p.parse("Kubuluka 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kub. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (swk)", () => {
		const samples = [
			"Kubuluka 1:1",
			"Kub. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (swk)", () => {
		assert.equal(p.parse("Levitiko 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (swk)", () => {
		const samples = [
			"Levitiko 1:1",
			"Lev. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (swk)", () => {
		assert.equal(p.parse("Kalembera 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kal. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (swk)", () => {
		const samples = [
			"Kalembera 1:1",
			"Kal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (swk)", () => {
		assert.equal(p.parse("Chiliro 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Chil. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (swk)", () => {
		const samples = [
			"Chiliro 1:1",
			"Chil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (swk)", () => {
		assert.equal(p.parse("Chidziwiso 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Chid. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (swk)", () => {
		const samples = [
			"Chidziwiso 1:1",
			"Chid. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (swk)", () => {
		assert.equal(p.parse("Deuteronomo 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (swk)", () => {
		const samples = [
			"Deuteronomo 1:1",
			"Deut. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (swk)", () => {
		assert.equal(p.parse("Yoswa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yos. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (swk)", () => {
		const samples = [
			"Yoswa 1:1",
			"Yos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (swk)", () => {
		assert.equal(p.parse("Atongi 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ato. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (swk)", () => {
		const samples = [
			"Atongi 1:1",
			"Ato. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (swk)", () => {
		assert.equal(p.parse("Rut. 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rute 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (swk)", () => {
		const samples = [
			"Rut. 1:1",
			"Rute 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (swk)", () => {
		assert.equal(p.parse("Yesaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yes. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (swk)", () => {
		const samples = [
			"Yesaya 1:1",
			"Yes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (swk)", () => {
		assert.equal(p.parse("1 Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (swk)", () => {
		const samples = [
			"1 Samuele 1:1",
			"1. Samuele 1:1",
			"1Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (swk)", () => {
		assert.equal(p.parse("2 Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (swk)", () => {
		const samples = [
			"2 Samuele 1:1",
			"2. Samuele 1:1",
			"2Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (swk)", () => {
		assert.equal(p.parse("1 Mafumu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Mafumu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Maf. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (swk)", () => {
		const samples = [
			"1 Mafumu 1:1",
			"1. Mafumu 1:1",
			"1Maf. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (swk)", () => {
		assert.equal(p.parse("2 Mafumu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Mafumu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Maf. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (swk)", () => {
		const samples = [
			"2 Mafumu 1:1",
			"2. Mafumu 1:1",
			"2Maf. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (swk)", () => {
		assert.equal(p.parse("1 Mbiri 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Mbiri 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Mbi. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (swk)", () => {
		const samples = [
			"1 Mbiri 1:1",
			"1. Mbiri 1:1",
			"1Mbi. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (swk)", () => {
		assert.equal(p.parse("2 Mbiri 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Mbiri 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Mbi. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (swk)", () => {
		const samples = [
			"2 Mbiri 1:1",
			"2. Mbiri 1:1",
			"2Mbi. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (swk)", () => {
		assert.equal(p.parse("Ezara 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr. 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (swk)", () => {
		const samples = [
			"Ezara 1:1",
			"Ezr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (swk)", () => {
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (swk)", () => {
		const samples = [
			"Nehemia 1:1",
			"Neh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (swk)", () => {
		assert.equal(p.parse("Estere 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (swk)", () => {
		const samples = [
			"Estere 1:1",
			"Est. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (swk)", () => {
		assert.equal(p.parse("Yob. 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Yobu 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (swk)", () => {
		const samples = [
			"Yob. 1:1",
			"Yobu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (swk)", () => {
		assert.equal(p.parse("MaSalimo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Mas. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (swk)", () => {
		const samples = [
			"MaSalimo 1:1",
			"Mas. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (swk)", () => {
		assert.equal(p.parse("Miyambi 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Miy. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (swk)", () => {
		const samples = [
			"Miyambi 1:1",
			"Miy. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (swk)", () => {
		assert.equal(p.parse("Nyakulalika 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Nyak. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (swk)", () => {
		const samples = [
			"Nyakulalika 1:1",
			"Nyak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (swk)", () => {
		assert.equal(p.parse("Nyimbo Za Solomoni 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Nyim. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (swk)", () => {
		const samples = [
			"Nyimbo Za Solomoni 1:1",
			"Nyim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (swk)", () => {
		assert.equal(p.parse("Yeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (swk)", () => {
		const samples = [
			"Yeremia 1:1",
			"Yer. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (swk)", () => {
		assert.equal(p.parse("Ezekiele 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezk. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (swk)", () => {
		const samples = [
			"Ezekiele 1:1",
			"Ezk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (swk)", () => {
		assert.equal(p.parse("Daniele 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (swk)", () => {
		const samples = [
			"Daniele 1:1",
			"Dan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (swk)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (swk)", () => {
		const samples = [
			"Hosea 1:1",
			"Hos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (swk)", () => {
		assert.equal(p.parse("Yowele 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yow. 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (swk)", () => {
		const samples = [
			"Yowele 1:1",
			"Yow. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (swk)", () => {
		assert.equal(p.parse("Amose 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (swk)", () => {
		const samples = [
			"Amose 1:1",
			"Amo. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (swk)", () => {
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (swk)", () => {
		const samples = [
			"Obadia 1:1",
			"Oba. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (swk)", () => {
		assert.equal(p.parse("Yon. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (swk)", () => {
		const samples = [
			"Yon. 1:1",
			"Yona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (swk)", () => {
		assert.equal(p.parse("Mik. 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (swk)", () => {
		const samples = [
			"Mik. 1:1",
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (swk)", () => {
		assert.equal(p.parse("Nahumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (swk)", () => {
		const samples = [
			"Nahumu 1:1",
			"Nah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (swk)", () => {
		assert.equal(p.parse("Habakuku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (swk)", () => {
		const samples = [
			"Habakuku 1:1",
			"Hab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (swk)", () => {
		assert.equal(p.parse("Zefania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (swk)", () => {
		const samples = [
			"Zefania 1:1",
			"Zef. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (swk)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (swk)", () => {
		const samples = [
			"Hagai 1:1",
			"Hag. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (swk)", () => {
		assert.equal(p.parse("Zekaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zek. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (swk)", () => {
		const samples = [
			"Zekaria 1:1",
			"Zek. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (swk)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (swk)", () => {
		const samples = [
			"Malaki 1:1",
			"Mal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (swk)", () => {
		assert.equal(p.parse("Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (swk)", () => {
		const samples = [
			"Mateo 1:1",
			"Mt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (swk)", () => {
		assert.equal(p.parse("Maliko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (swk)", () => {
		const samples = [
			"Maliko 1:1",
			"Mk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (swk)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (swk)", () => {
		const samples = [
			"Luka 1:1",
			"Lk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (swk)", () => {
		assert.equal(p.parse("1Yoh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohani 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (swk)", () => {
		const samples = [
			"1Yoh. 1:1",
			"1 Yohani 1:1",
			"1. Yohani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (swk)", () => {
		assert.equal(p.parse("2Yoh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohani 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (swk)", () => {
		const samples = [
			"2Yoh. 1:1",
			"2 Yohani 1:1",
			"2. Yohani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (swk)", () => {
		assert.equal(p.parse("3 Yohani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yoh. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (swk)", () => {
		const samples = [
			"3 Yohani 1:1",
			"3Yoh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (swk)", () => {
		assert.equal(p.parse("Yohani 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (swk)", () => {
		const samples = [
			"Yohani 1:1",
			"Yoh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (swk)", () => {
		assert.equal(p.parse("Mabasa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mab. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (swk)", () => {
		const samples = [
			"Mabasa 1:1",
			"Mab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (swk)", () => {
		assert.equal(p.parse("Arom. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("aRoma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (swk)", () => {
		const samples = [
			"Arom. 1:1",
			"aRoma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (swk)", () => {
		assert.equal(p.parse("1 Akorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Akorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Akor. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (swk)", () => {
		const samples = [
			"1 Akorinto 1:1",
			"1. Akorinto 1:1",
			"1Akor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (swk)", () => {
		assert.equal(p.parse("2 Akorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Akorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Akor. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (swk)", () => {
		const samples = [
			"2 Akorinto 1:1",
			"2. Akorinto 1:1",
			"2Akor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (swk)", () => {
		assert.equal(p.parse("aKolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Akol. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (swk)", () => {
		const samples = [
			"aKolose 1:1",
			"Akol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (swk)", () => {
		assert.equal(p.parse("Agalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Agal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (swk)", () => {
		const samples = [
			"Agalatia 1:1",
			"Agal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (swk)", () => {
		assert.equal(p.parse("aEfeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Aef. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (swk)", () => {
		const samples = [
			"aEfeso 1:1",
			"Aef. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (swk)", () => {
		assert.equal(p.parse("aFilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Afil. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (swk)", () => {
		const samples = [
			"aFilipi 1:1",
			"Afil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (swk)", () => {
		assert.equal(p.parse("1 Atesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Atesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Ates. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (swk)", () => {
		const samples = [
			"1 Atesalonika 1:1",
			"1. Atesalonika 1:1",
			"1Ates. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (swk)", () => {
		assert.equal(p.parse("2 Atesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Atesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Ates. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (swk)", () => {
		const samples = [
			"2 Atesalonika 1:1",
			"2. Atesalonika 1:1",
			"2Ates. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (swk)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (swk)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1. Timoti 1:1",
			"1Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (swk)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (swk)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2. Timoti 1:1",
			"2Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (swk)", () => {
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (swk)", () => {
		const samples = [
			"Tit. 1:1",
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (swk)", () => {
		assert.equal(p.parse("Filemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fil. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (swk)", () => {
		const samples = [
			"Filemoni 1:1",
			"Fil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (swk)", () => {
		assert.equal(p.parse("aHeberi 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Aheb. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (swk)", () => {
		const samples = [
			"aHeberi 1:1",
			"Aheb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (swk)", () => {
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (swk)", () => {
		const samples = [
			"Yakobo 1:1",
			"Yak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (swk)", () => {
		assert.equal(p.parse("1 Peturo 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peturo 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (swk)", () => {
		const samples = [
			"1 Peturo 1:1",
			"1. Peturo 1:1",
			"1Pet. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (swk)", () => {
		assert.equal(p.parse("2 Peturo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peturo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (swk)", () => {
		const samples = [
			"2 Peturo 1:1",
			"2. Peturo 1:1",
			"2Pet. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (swk)", () => {
		assert.equal(p.parse("Yud. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (swk)", () => {
		const samples = [
			"Yud. 1:1",
			"Yuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (swk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (swk)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoh. - 3 Yohani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoh. – 3 Yohani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoh. — 3 Yohani").osis(), "1John.1-3John.1");
	});
});
