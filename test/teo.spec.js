import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/teo.js";

describe("Localized book Gen (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (teo)", () => {
		assert.equal(p.parse("Ageun 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Age 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (teo)", () => {
		const samples = [
			"Ageun 1:1",
			"Age 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (teo)", () => {
		assert.equal(p.parse("Anyoun 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Any 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (teo)", () => {
		const samples = [
			"Anyoun 1:1",
			"Any 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (teo)", () => {
		assert.equal(p.parse("Ilebin 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Leb 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (teo)", () => {
		const samples = [
			"Ilebin 1:1",
			"Leb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (teo)", () => {
		assert.equal(p.parse("Aimario 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (teo)", () => {
		const samples = [
			"Aimario 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (teo)", () => {
		assert.equal(p.parse("Akuudian 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Aku 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (teo)", () => {
		const samples = [
			"Akuudian 1:1",
			"Aku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (teo)", () => {
		assert.equal(p.parse("Apukokinio 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apuk 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apu 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (teo)", () => {
		const samples = [
			"Apukokinio 1:1",
			"Apuk 1:1",
			"Apu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (teo)", () => {
		assert.equal(p.parse("Ikisila 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ikis 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (teo)", () => {
		const samples = [
			"Ikisila 1:1",
			"Ikis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (teo)", () => {
		assert.equal(p.parse("Yosua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (teo)", () => {
		const samples = [
			"Yosua 1:1",
			"Yos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (teo)", () => {
		assert.equal(p.parse("Ikatubok 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Tub 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (teo)", () => {
		const samples = [
			"Ikatubok 1:1",
			"Tub 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (teo)", () => {
		assert.equal(p.parse("Rusi 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rus 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (teo)", () => {
		const samples = [
			"Rusi 1:1",
			"Rus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (teo)", () => {
		assert.equal(p.parse("Isaia 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (teo)", () => {
		const samples = [
			"Isaia 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (teo)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (teo)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1 Sam 1:1",
			"1. Samuel 1:1",
			"1. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (teo)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (teo)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2 Sam 1:1",
			"2. Samuel 1:1",
			"2. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (teo)", () => {
		assert.equal(p.parse("1 Ikabakan 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Ika 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Ikabakan 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Ika 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (teo)", () => {
		const samples = [
			"1 Ikabakan 1:1",
			"1 Ika 1:1",
			"1. Ikabakan 1:1",
			"1. Ika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (teo)", () => {
		assert.equal(p.parse("2 Ikabakan 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Ika 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Ikabakan 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Ika 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (teo)", () => {
		const samples = [
			"2 Ikabakan 1:1",
			"2 Ika 1:1",
			"2. Ikabakan 1:1",
			"2. Ika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (teo)", () => {
		assert.equal(p.parse("1 Aisiitonokin 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Siit 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Aisiitonokin 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Siit 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (teo)", () => {
		const samples = [
			"1 Aisiitonokin 1:1",
			"1 Siit 1:1",
			"1. Aisiitonokin 1:1",
			"1. Siit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (teo)", () => {
		assert.equal(p.parse("2 Aisiltonokin 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Siit 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Aisiltonokin 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Siit 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (teo)", () => {
		const samples = [
			"2 Aisiltonokin 1:1",
			"2 Siit 1:1",
			"2. Aisiltonokin 1:1",
			"2. Siit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (teo)", () => {
		assert.equal(p.parse("Esera 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (teo)", () => {
		const samples = [
			"Esera 1:1",
			"Esr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (teo)", () => {
		assert.equal(p.parse("Nekemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nek 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (teo)", () => {
		const samples = [
			"Nekemia 1:1",
			"Nek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (teo)", () => {
		assert.equal(p.parse("Esita 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (teo)", () => {
		const samples = [
			"Esita 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (teo)", () => {
		assert.equal(p.parse("Yob 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (teo)", () => {
		const samples = [
			"Yob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (teo)", () => {
		assert.equal(p.parse("Isabulin 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Isab 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sab 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (teo)", () => {
		const samples = [
			"Isabulin 1:1",
			"Isab 1:1",
			"Sab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (teo)", () => {
		assert.equal(p.parse("Awaragasia 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Awar 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Awa 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (teo)", () => {
		const samples = [
			"Awaragasia 1:1",
			"Awar 1:1",
			"Awa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (teo)", () => {
		assert.equal(p.parse("Ekalimonokinan 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Lim 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (teo)", () => {
		const samples = [
			"Ekalimonokinan 1:1",
			"Lim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (teo)", () => {
		assert.equal(p.parse("Ekosio 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Eko 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (teo)", () => {
		const samples = [
			"Ekosio 1:1",
			"Eko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (teo)", () => {
		assert.equal(p.parse("Yeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (teo)", () => {
		const samples = [
			"Yeremia 1:1",
			"Yer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (teo)", () => {
		assert.equal(p.parse("Esekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Esk 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (teo)", () => {
		const samples = [
			"Esekiel 1:1",
			"Esk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (teo)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (teo)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (teo)", () => {
		assert.equal(p.parse("Kosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Kos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (teo)", () => {
		const samples = [
			"Kosea 1:1",
			"Kos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (teo)", () => {
		assert.equal(p.parse("Yoel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yoe 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (teo)", () => {
		const samples = [
			"Yoel 1:1",
			"Yoe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (teo)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (teo)", () => {
		const samples = [
			"Amos 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (teo)", () => {
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (teo)", () => {
		const samples = [
			"Obadia 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (teo)", () => {
		assert.equal(p.parse("Yon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (teo)", () => {
		const samples = [
			"Yon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (teo)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (teo)", () => {
		const samples = [
			"Mika 1:1",
			"MiK 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (teo)", () => {
		assert.equal(p.parse("Nakum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nak 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (teo)", () => {
		const samples = [
			"Nakum 1:1",
			"Nak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (teo)", () => {
		assert.equal(p.parse("Kabakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Kbk 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (teo)", () => {
		const samples = [
			"Kabakuk 1:1",
			"Kbk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (teo)", () => {
		assert.equal(p.parse("Sepania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sep 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (teo)", () => {
		const samples = [
			"Sepania 1:1",
			"Sep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (teo)", () => {
		assert.equal(p.parse("Kagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Kag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (teo)", () => {
		const samples = [
			"Kagai 1:1",
			"Kag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (teo)", () => {
		assert.equal(p.parse("Sekaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sek 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (teo)", () => {
		const samples = [
			"Sekaria 1:1",
			"Sek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (teo)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (teo)", () => {
		const samples = [
			"Malaki 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (teo)", () => {
		assert.equal(p.parse("Matayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (teo)", () => {
		const samples = [
			"Matayo 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (teo)", () => {
		assert.equal(p.parse("Marako 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mariko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (teo)", () => {
		const samples = [
			"Marako 1:1",
			"Mariko 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (teo)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (teo)", () => {
		const samples = [
			"Luka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (teo)", () => {
		assert.equal(p.parse("1 Yokana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yok 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yokana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yok 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (teo)", () => {
		const samples = [
			"1 Yokana 1:1",
			"1 Yoana 1:1",
			"1 Yoa 1:1",
			"1 Yok 1:1",
			"1. Yokana 1:1",
			"1. Yoana 1:1",
			"1. Yoa 1:1",
			"1. Yok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (teo)", () => {
		assert.equal(p.parse("2 Yokana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yok 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yokana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yok 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (teo)", () => {
		const samples = [
			"2 Yokana 1:1",
			"2 Yoana 1:1",
			"2 Yoa 1:1",
			"2 Yok 1:1",
			"2. Yokana 1:1",
			"2. Yoana 1:1",
			"2. Yoa 1:1",
			"2. Yok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (teo)", () => {
		assert.equal(p.parse("3 Yokana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoa 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yok 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yokana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yoana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yoa 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yok 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (teo)", () => {
		const samples = [
			"3 Yokana 1:1",
			"3 Yoana 1:1",
			"3 Yoa 1:1",
			"3 Yok 1:1",
			"3. Yokana 1:1",
			"3. Yoana 1:1",
			"3. Yoa 1:1",
			"3. Yok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (teo)", () => {
		assert.equal(p.parse("Yokana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoa 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yok 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (teo)", () => {
		const samples = [
			"Yokana 1:1",
			"Yoana 1:1",
			"Yoa 1:1",
			"Yok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (teo)", () => {
		assert.equal(p.parse("Aswamisio 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Asom 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Asw 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (teo)", () => {
		const samples = [
			"Aswamisio 1:1",
			"Asom 1:1",
			"Asw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (teo)", () => {
		assert.equal(p.parse("Iromayon 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("iRom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (teo)", () => {
		const samples = [
			"Iromayon 1:1",
			"iRom 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (teo)", () => {
		assert.equal(p.parse("1 Ikorinton 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ikor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ikorinton 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ikor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (teo)", () => {
		const samples = [
			"1 Ikorinton 1:1",
			"1 Ikor 1:1",
			"1 Kor 1:1",
			"1. Ikorinton 1:1",
			"1. Ikor 1:1",
			"1. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (teo)", () => {
		assert.equal(p.parse("2 Ikorinton 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ikor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ikorinton 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ikor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (teo)", () => {
		const samples = [
			"2 Ikorinton 1:1",
			"2 Ikor 1:1",
			"2 Kor 1:1",
			"2. Ikorinton 1:1",
			"2. Ikor 1:1",
			"2. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (teo)", () => {
		assert.equal(p.parse("Ikolosayon 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Ikolosain 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Ikol 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (teo)", () => {
		const samples = [
			"Ikolosayon 1:1",
			"Ikolosain 1:1",
			"Ikol 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (teo)", () => {
		assert.equal(p.parse("Igalatian 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("iGal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (teo)", () => {
		const samples = [
			"Igalatian 1:1",
			"iGal 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (teo)", () => {
		assert.equal(p.parse("Ipeson 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ipes 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Pes 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (teo)", () => {
		const samples = [
			"Ipeson 1:1",
			"Ipes 1:1",
			"Pes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (teo)", () => {
		assert.equal(p.parse("Ipilipin 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Ipil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (teo)", () => {
		const samples = [
			"Ipilipin 1:1",
			"Ipil 1:1",
			"Pil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (teo)", () => {
		assert.equal(p.parse("1 Isesalonikan 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Itesalonikan 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Itesa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Isesalonikan 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Itesalonikan 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Itesa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ses 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (teo)", () => {
		const samples = [
			"1 Isesalonikan 1:1",
			"1 Itesalonikan 1:1",
			"1 Itesa 1:1",
			"1 Ses 1:1",
			"1. Isesalonikan 1:1",
			"1. Itesalonikan 1:1",
			"1. Itesa 1:1",
			"1. Ses 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (teo)", () => {
		assert.equal(p.parse("2 Isesalonikan 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Itesalonikan 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Itesa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Isesalonikan 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Itesalonikan 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Itesa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ses 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (teo)", () => {
		const samples = [
			"2 Isesalonikan 1:1",
			"2 Itesalonikan 1:1",
			"2 Itesa 1:1",
			"2 Ses 1:1",
			"2. Isesalonikan 1:1",
			"2. Itesalonikan 1:1",
			"2. Itesa 1:1",
			"2. Ses 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (teo)", () => {
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (teo)", () => {
		const samples = [
			"1 Timoteo 1:1",
			"1 Timoti 1:1",
			"1 Tim 1:1",
			"1. Timoteo 1:1",
			"1. Timoti 1:1",
			"1. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (teo)", () => {
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (teo)", () => {
		const samples = [
			"2 Timoteo 1:1",
			"2 Timoti 1:1",
			"2 Tim 1:1",
			"2. Timoteo 1:1",
			"2. Timoti 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (teo)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (teo)", () => {
		const samples = [
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (teo)", () => {
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pilemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Plm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (teo)", () => {
		const samples = [
			"Filemon 1:1",
			"Pilemon 1:1",
			"Fil 1:1",
			"Plm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (teo)", () => {
		assert.equal(p.parse("Iburanian 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Iburayon 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibur 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Bur 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (teo)", () => {
		const samples = [
			"Iburanian 1:1",
			"Iburayon 1:1",
			"Ibur 1:1",
			"Bur 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (teo)", () => {
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yakob 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (teo)", () => {
		const samples = [
			"Yakobo 1:1",
			"Yakob 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (teo)", () => {
		assert.equal(p.parse("1 Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (teo)", () => {
		const samples = [
			"1 Petero 1:1",
			"1 Pet 1:1",
			"1. Petero 1:1",
			"1. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (teo)", () => {
		assert.equal(p.parse("2 Petero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (teo)", () => {
		const samples = [
			"2 Petero 1:1",
			"2 Pet 1:1",
			"2. Petero 1:1",
			"2. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (teo)", () => {
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (teo)", () => {
		const samples = [
			"Yuda 1:1",
			"Yud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num,Mark (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num,Mark (teo)", () => {
		assert.equal(p.parse("Mar 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num,Mark (teo)", () => {
		const samples = [
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (teo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (teo)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yokana - 3 Yokana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yokana – 3 Yokana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yokana — 3 Yokana").osis(), "1John.1-3John.1");
	});
});
