import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ojb.js";

describe("Localized book Gen (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ojb)", () => {
		assert.equal(p.parse("Cenisihs 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ᒉᓂᓯᔅ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ojb)", () => {
		const samples = [
			"Cenisihs 1:1",
			"ᒉᓂᓯᔅ 1:1",
			"Gen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ojb)", () => {
		assert.equal(p.parse("Ekihsatahs 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ᐁᑭᓴᑕᔅ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exo 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ojb)", () => {
		const samples = [
			"Ekihsatahs 1:1",
			"ᐁᑭᓴᑕᔅ 1:1",
			"Exo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ojb)", () => {
		assert.equal(p.parse("Lipitikahs 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ᓬᐃᐱᑎᑲᔅ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ojb)", () => {
		const samples = [
			"Lipitikahs 1:1",
			"ᓬᐃᐱᑎᑲᔅ 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ojb)", () => {
		assert.equal(p.parse("Akintaahsonan 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ᐊᑭᑖᓱᓇᓐ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ojb)", () => {
		const samples = [
			"Akintaahsonan 1:1",
			"ᐊᑭᑖᓱᓇᓐ 1:1",
			"Num 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ojb)", () => {
		assert.equal(p.parse("Maanentamowin 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ᒫᓀᑕᒧᐎᓐ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ojb)", () => {
		const samples = [
			"Maanentamowin 1:1",
			"ᒫᓀᑕᒧᐎᓐ 1:1",
			"Lam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ojb)", () => {
		assert.equal(p.parse("Kihkentamooshiwewin 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ᑭᑫᑕᒨᔑᐌᐎᓐ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ojb)", () => {
		const samples = [
			"Kihkentamooshiwewin 1:1",
			"ᑭᑫᑕᒨᔑᐌᐎᓐ 1:1",
			"Rev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ojb)", () => {
		assert.equal(p.parse("Tootaraanamii 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ᑑᑕᕒᐋᓇᒦ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deu 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ojb)", () => {
		const samples = [
			"Tootaraanamii 1:1",
			"ᑑᑕᕒᐋᓇᒦ 1:1",
			"Deu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ojb)", () => {
		assert.equal(p.parse("Caahshowaa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ᒑᔓᐙ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ojb)", () => {
		const samples = [
			"Caahshowaa 1:1",
			"Jos 1:1",
			"ᒑᔓᐙ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ojb)", () => {
		assert.equal(p.parse("Onaahkonikek 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ᐅᓈᑯᓂᑫᒃ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jdg 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ojb)", () => {
		const samples = [
			"Onaahkonikek 1:1",
			"ᐅᓈᑯᓂᑫᒃ 1:1",
			"Jdg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ojb)", () => {
		assert.equal(p.parse("Oroot 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ᐅᕒᐆᑦ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ojb)", () => {
		const samples = [
			"Oroot 1:1",
			"ᐅᕒᐆᑦ 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ojb)", () => {
		assert.equal(p.parse("Aaiseya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ᐋᐃᓭᔭ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ojb)", () => {
		const samples = [
			"Aaiseya 1:1",
			"ᐋᐃᓭᔭ 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ojb)", () => {
		assert.equal(p.parse("1 Saamiyoo 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ᓵᒥᔫ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Saamiyoo 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ᓵᒥᔫ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sa 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ojb)", () => {
		const samples = [
			"1 Saamiyoo 1:1",
			"1 ᓵᒥᔫ 1:1",
			"1. Saamiyoo 1:1",
			"1. ᓵᒥᔫ 1:1",
			"1Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ojb)", () => {
		assert.equal(p.parse("2 Saamiyoo 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ᓵᒥᔫ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Saamiyoo 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ᓵᒥᔫ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sa 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ojb)", () => {
		const samples = [
			"2 Saamiyoo 1:1",
			"2 ᓵᒥᔫ 1:1",
			"2. Saamiyoo 1:1",
			"2. ᓵᒥᔫ 1:1",
			"2Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ojb)", () => {
		assert.equal(p.parse("1 Kihciokimaak 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 ᑭᒋᐅᑭᒫᒃ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kihciokimaak 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ᑭᒋᐅᑭᒫᒃ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Ki 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ojb)", () => {
		const samples = [
			"1 Kihciokimaak 1:1",
			"1 ᑭᒋᐅᑭᒫᒃ 1:1",
			"1. Kihciokimaak 1:1",
			"1. ᑭᒋᐅᑭᒫᒃ 1:1",
			"1Ki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ojb)", () => {
		assert.equal(p.parse("2 Kihciokimaak 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 ᑭᒋᐅᑭᒫᒃ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kihciokimaak 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ᑭᒋᐅᑭᒫᒃ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Ki 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ojb)", () => {
		const samples = [
			"2 Kihciokimaak 1:1",
			"2 ᑭᒋᐅᑭᒫᒃ 1:1",
			"2. Kihciokimaak 1:1",
			"2. ᑭᒋᐅᑭᒫᒃ 1:1",
			"2Ki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ojb)", () => {
		assert.equal(p.parse("Esara 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ᐁᓴᕒᐊ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ojb)", () => {
		const samples = [
			"Esara 1:1",
			"ᐁᓴᕒᐊ 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ojb)", () => {
		assert.equal(p.parse("Niiyamaaya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ᓃᔭᒫᔭ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ojb)", () => {
		const samples = [
			"Niiyamaaya 1:1",
			"ᓃᔭᒫᔭ 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ojb)", () => {
		assert.equal(p.parse("Ehstar 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ᐁᔅᑕᕒ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ojb)", () => {
		const samples = [
			"Ehstar 1:1",
			"ᐁᔅᑕᕒ 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ojb)", () => {
		assert.equal(p.parse("Coop 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ᒎᑉ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ojb)", () => {
		const samples = [
			"Coop 1:1",
			"Job 1:1",
			"ᒎᑉ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ojb)", () => {
		assert.equal(p.parse("Nikamonan 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ᓂᑲᒧᓇᓐ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psa 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ojb)", () => {
		const samples = [
			"Nikamonan 1:1",
			"ᓂᑲᒧᓇᓐ 1:1",
			"Psa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ojb)", () => {
		assert.equal(p.parse("Kakiihtaawikiishwewinan 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ᑲᑮᑖᐎᑮᔗᐎᓇᓐ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pro 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ojb)", () => {
		const samples = [
			"Kakiihtaawikiishwewinan 1:1",
			"ᑲᑮᑖᐎᑮᔗᐎᓇᓐ 1:1",
			"Pro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ojb)", () => {
		assert.equal(p.parse("Kaakihkentaahsotc 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ᑳᑭᑫᑖᓱᒡ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecc 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ojb)", () => {
		const samples = [
			"Kaakihkentaahsotc 1:1",
			"ᑳᑭᑫᑖᓱᒡ 1:1",
			"Ecc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ojb)", () => {
		assert.equal(p.parse("Swaalaman Onikamonan 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ᔂᓬᐊᒪᓐ ᐅᓂᑲᒧᓇᓐ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Sng 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ojb)", () => {
		const samples = [
			"Swaalaman Onikamonan 1:1",
			"ᔂᓬᐊᒪᓐ ᐅᓂᑲᒧᓇᓐ 1:1",
			"Sng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ojb)", () => {
		assert.equal(p.parse("Ceramaaya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ᒉᕒᐊᒫᔭ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ojb)", () => {
		const samples = [
			"Ceramaaya 1:1",
			"ᒉᕒᐊᒫᔭ 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ojb)", () => {
		assert.equal(p.parse("Iisiihkiyoo 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ᐄᓰᑭᔫ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezk 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ojb)", () => {
		const samples = [
			"Iisiihkiyoo 1:1",
			"ᐄᓰᑭᔫ 1:1",
			"Ezk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ojb)", () => {
		assert.equal(p.parse("Taaniyoo 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ᑖᓂᔫ 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ojb)", () => {
		const samples = [
			"Taaniyoo 1:1",
			"Dan 1:1",
			"ᑖᓂᔫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ojb)", () => {
		assert.equal(p.parse("Hosiiya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ᐅᓰᔭ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ojb)", () => {
		const samples = [
			"Hosiiya 1:1",
			"Hosea 1:1",
			"ᐅᓰᔭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ojb)", () => {
		assert.equal(p.parse("Coowel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ᒎᐌᓬ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ojb)", () => {
		const samples = [
			"Coowel 1:1",
			"Joel 1:1",
			"ᒎᐌᓬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ojb)", () => {
		assert.equal(p.parse("Emahs 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ᐁᒪᔅ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ojb)", () => {
		const samples = [
			"Emahs 1:1",
			"Amos 1:1",
			"ᐁᒪᔅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ojb)", () => {
		assert.equal(p.parse("Oopitaaya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ᐆᐱᑖᔭ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ojb)", () => {
		const samples = [
			"Oopitaaya 1:1",
			"ᐆᐱᑖᔭ 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ojb)", () => {
		assert.equal(p.parse("Coona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ᒎᓇ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ojb)", () => {
		const samples = [
			"Coona 1:1",
			"Jon 1:1",
			"ᒎᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ojb)", () => {
		assert.equal(p.parse("Maaihka 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ᒫᐃᑲ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ojb)", () => {
		const samples = [
			"Maaihka 1:1",
			"Mic 1:1",
			"ᒫᐃᑲ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ojb)", () => {
		assert.equal(p.parse("Neham 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ᓀᐊᒻ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ojb)", () => {
		const samples = [
			"Neham 1:1",
			"Nah 1:1",
			"ᓀᐊᒻ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ojb)", () => {
		assert.equal(p.parse("Haapakahk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ᐋᐸᑲᒃ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ojb)", () => {
		const samples = [
			"Haapakahk 1:1",
			"ᐋᐸᑲᒃ 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ojb)", () => {
		assert.equal(p.parse("Sehpanaaya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ᓭᐸᓈᔭ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ojb)", () => {
		const samples = [
			"Sehpanaaya 1:1",
			"Zeph 1:1",
			"ᓭᐸᓈᔭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ojb)", () => {
		assert.equal(p.parse("Haakeaai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ᐋᑫᐋᐃ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ojb)", () => {
		const samples = [
			"Haakeaai 1:1",
			"ᐋᑫᐋᐃ 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ojb)", () => {
		assert.equal(p.parse("Sehkaraaya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ᓭᑲᕒᐋᔭ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ojb)", () => {
		const samples = [
			"Sehkaraaya 1:1",
			"ᓭᑲᕒᐋᔭ 1:1",
			"Zech 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ojb)", () => {
		assert.equal(p.parse("Maalahkaai 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ᒫᓬᐊᑳᐃ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ojb)", () => {
		const samples = [
			"Maalahkaai 1:1",
			"ᒫᓬᐊᑳᐃ 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ojb)", () => {
		assert.equal(p.parse("Maahtiyo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ᒫᑎᔪ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ojb)", () => {
		const samples = [
			"Maahtiyo 1:1",
			"Mat 1:1",
			"ᒫᑎᔪ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ojb)", () => {
		assert.equal(p.parse("Maarhk 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ᒫᕒᒃ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ojb)", () => {
		const samples = [
			"Maarhk 1:1",
			"Mrk 1:1",
			"ᒫᕒᒃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ojb)", () => {
		assert.equal(p.parse("Lok 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ᓬᐅᒃ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ojb)", () => {
		const samples = [
			"Lok 1:1",
			"Luk 1:1",
			"ᓬᐅᒃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ojb)", () => {
		assert.equal(p.parse("1Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Cwaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ᒞᓐ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Cwaan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ᒞᓐ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ojb)", () => {
		const samples = [
			"1Jn 1:1",
			"1 Cwaan 1:1",
			"1 ᒞᓐ 1:1",
			"1. Cwaan 1:1",
			"1. ᒞᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ojb)", () => {
		assert.equal(p.parse("2Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Cwaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ᒞᓐ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Cwaan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ᒞᓐ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ojb)", () => {
		const samples = [
			"2Jn 1:1",
			"2 Cwaan 1:1",
			"2 ᒞᓐ 1:1",
			"2. Cwaan 1:1",
			"2. ᒞᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ojb)", () => {
		assert.equal(p.parse("3 Cwaan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ᒞᓐ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ojb)", () => {
		const samples = [
			"3 Cwaan 1:1",
			"3 ᒞᓐ 1:1",
			"3Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ojb)", () => {
		assert.equal(p.parse("Cwaan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jhn 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ᒞᓐ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ojb)", () => {
		const samples = [
			"Cwaan 1:1",
			"Jhn 1:1",
			"ᒞᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ojb)", () => {
		assert.equal(p.parse("Ishihcikewinan 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ᐃᔑᒋᑫᐎᓇᓐ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Act 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ojb)", () => {
		const samples = [
			"Ishihcikewinan 1:1",
			"ᐃᔑᒋᑫᐎᓇᓐ 1:1",
			"Act 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ojb)", () => {
		assert.equal(p.parse("Oroomanak 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ᐅᕒᐆᒪᓇᒃ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ojb)", () => {
		const samples = [
			"Oroomanak 1:1",
			"ᐅᕒᐆᒪᓇᒃ 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ojb)", () => {
		assert.equal(p.parse("1 Karintiyanak 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ᑲᕒᐃᑎᔭᓇᒃ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Karintiyanak 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ᑲᕒᐃᑎᔭᓇᒃ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Co 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ojb)", () => {
		const samples = [
			"1 Karintiyanak 1:1",
			"1 ᑲᕒᐃᑎᔭᓇᒃ 1:1",
			"1. Karintiyanak 1:1",
			"1. ᑲᕒᐃᑎᔭᓇᒃ 1:1",
			"1Co 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ojb)", () => {
		assert.equal(p.parse("2 Karintiyanak 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ᑲᕒᐃᑎᔭᓇᒃ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Karintiyanak 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ᑲᕒᐃᑎᔭᓇᒃ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Co 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ojb)", () => {
		const samples = [
			"2 Karintiyanak 1:1",
			"2 ᑲᕒᐃᑎᔭᓇᒃ 1:1",
			"2. Karintiyanak 1:1",
			"2. ᑲᕒᐃᑎᔭᓇᒃ 1:1",
			"2Co 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ojb)", () => {
		assert.equal(p.parse("Kalaahshiyanak 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ᑲᓬᐋᔑᔭᓇᒃ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ojb)", () => {
		const samples = [
			"Kalaahshiyanak 1:1",
			"ᑲᓬᐋᔑᔭᓇᒃ 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ojb)", () => {
		assert.equal(p.parse("Kalehshiyanak 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ᑲᓬᐁᔑᔭᓇᒃ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ojb)", () => {
		const samples = [
			"Kalehshiyanak 1:1",
			"ᑲᓬᐁᔑᔭᓇᒃ 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ojb)", () => {
		assert.equal(p.parse("Ihpiishiyanak 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ᐃᐲᔑᔭᓇᒃ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ojb)", () => {
		const samples = [
			"Ihpiishiyanak 1:1",
			"ᐃᐲᔑᔭᓇᒃ 1:1",
			"Eph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ojb)", () => {
		assert.equal(p.parse("Pilipiyanak 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ᐱᓬᐃᐱᔭᓇᒃ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Php 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ojb)", () => {
		const samples = [
			"Pilipiyanak 1:1",
			"ᐱᓬᐃᐱᔭᓇᒃ 1:1",
			"Php 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ojb)", () => {
		assert.equal(p.parse("1 Tehsalooniyanak 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ᑌᓴᓬᐆᓂᔭᓇᒃ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tehsalooniyanak 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ᑌᓴᓬᐆᓂᔭᓇᒃ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Th 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ojb)", () => {
		const samples = [
			"1 Tehsalooniyanak 1:1",
			"1 ᑌᓴᓬᐆᓂᔭᓇᒃ 1:1",
			"1. Tehsalooniyanak 1:1",
			"1. ᑌᓴᓬᐆᓂᔭᓇᒃ 1:1",
			"1Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ojb)", () => {
		assert.equal(p.parse("2 Tehsalooniyanak 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ᑌᓴᓬᐆᓂᔭᓇᒃ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tehsalooniyanak 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ᑌᓴᓬᐆᓂᔭᓇᒃ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Th 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ojb)", () => {
		const samples = [
			"2 Tehsalooniyanak 1:1",
			"2 ᑌᓴᓬᐆᓂᔭᓇᒃ 1:1",
			"2. Tehsalooniyanak 1:1",
			"2. ᑌᓴᓬᐆᓂᔭᓇᒃ 1:1",
			"2Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ojb)", () => {
		assert.equal(p.parse("1 Timahti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ᑎᒪᑎ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timahti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ᑎᒪᑎ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ojb)", () => {
		const samples = [
			"1 Timahti 1:1",
			"1 ᑎᒪᑎ 1:1",
			"1. Timahti 1:1",
			"1. ᑎᒪᑎ 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ojb)", () => {
		assert.equal(p.parse("2 Timahti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ᑎᒪᑎ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timahti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ᑎᒪᑎ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ojb)", () => {
		const samples = [
			"2 Timahti 1:1",
			"2 ᑎᒪᑎ 1:1",
			"2. Timahti 1:1",
			"2. ᑎᒪᑎ 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ojb)", () => {
		assert.equal(p.parse("Taitahs 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ᑕᐃᑕᔅ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ojb)", () => {
		const samples = [
			"Taitahs 1:1",
			"Titus 1:1",
			"ᑕᐃᑕᔅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ojb)", () => {
		assert.equal(p.parse("Paailiiman 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Philem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ᐹᐃᓬᐄᒪᓐ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ojb)", () => {
		const samples = [
			"Paailiiman 1:1",
			"Philem 1:1",
			"ᐹᐃᓬᐄᒪᓐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ojb)", () => {
		assert.equal(p.parse("Hiiparoowak 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ᐄᐸᕒᐆᐗᒃ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ojb)", () => {
		const samples = [
			"Hiiparoowak 1:1",
			"ᐄᐸᕒᐆᐗᒃ 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ojb)", () => {
		assert.equal(p.parse("Ciimis 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ᒌᒥᔅ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ojb)", () => {
		const samples = [
			"Ciimis 1:1",
			"Jas 1:1",
			"ᒌᒥᔅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ojb)", () => {
		assert.equal(p.parse("1 Piitar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ᐲᑕᕒ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piitar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ᐲᑕᕒ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ojb)", () => {
		const samples = [
			"1 Piitar 1:1",
			"1 ᐲᑕᕒ 1:1",
			"1. Piitar 1:1",
			"1. ᐲᑕᕒ 1:1",
			"1Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ojb)", () => {
		assert.equal(p.parse("2 Piitar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ᐲᑕᕒ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piitar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ᐲᑕᕒ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ojb)", () => {
		const samples = [
			"2 Piitar 1:1",
			"2 ᐲᑕᕒ 1:1",
			"2. Piitar 1:1",
			"2. ᐲᑕᕒ 1:1",
			"2Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ojb)", () => {
		assert.equal(p.parse("Coot 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ᒎᑦ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ojb)", () => {
		const samples = [
			"Coot 1:1",
			"Jud 1:1",
			"ᒎᑦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (ojb)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (ojb)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle 'ff' (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (ojb)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (ojb)", () => {
		assert.deepEqual(p.parse("Lev 1 (OJBR)").osis_and_translations(), [["Lev.1","OJBR"]]);
		assert.deepEqual(p.parse("Lev 1 (OJBS)").osis_and_translations(), [["Lev.1","OJBS"]]);
	});
});
describe("Parser helper should handle book ranges (ojb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ojb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn - 3 Cwaan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn – 3 Cwaan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn — 3 Cwaan").osis(), "1John.1-3John.1");
	});
});
