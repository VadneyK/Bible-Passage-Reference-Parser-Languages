import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kuj.js";

describe("Localized book Gen (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kuj)", () => {
		assert.equal(p.parse("Ögötanga 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ögt 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kuj)", () => {
		const samples = [
			"Ögötanga 1:1",
			"Ögt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (kuj)", () => {
		assert.equal(p.parse("Ëgeetëko 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ëgt 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (kuj)", () => {
		const samples = [
			"Ëgeetëko 1:1",
			"Ëgt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (kuj)", () => {
		assert.equal(p.parse("Abharawi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Abhar 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (kuj)", () => {
		const samples = [
			"Abharawi 1:1",
			"Abhar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (kuj)", () => {
		assert.equal(p.parse("Ëbharo 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Ëbh 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (kuj)", () => {
		const samples = [
			"Ëbharo 1:1",
			"Ëbh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (kuj)", () => {
		assert.equal(p.parse("Sira 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (kuj)", () => {
		const samples = [
			"Sira 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (kuj)", () => {
		assert.equal(p.parse("Öbhöng'aini bho Sureimani 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Öbh 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (kuj)", () => {
		const samples = [
			"Öbhöng'aini bho Sureimani 1:1",
			"Öbh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (kuj)", () => {
		assert.equal(p.parse("Ikuuro 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Iku 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (kuj)", () => {
		const samples = [
			"Ikuuro 1:1",
			"Iku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kuj)", () => {
		assert.equal(p.parse("Okohonyorroa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Öbhöhönyöro 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Öbhö 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Okoh 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kuj)", () => {
		const samples = [
			"Okohonyorroa 1:1",
			"Öbhöhönyöro 1:1",
			"Öbhö 1:1",
			"Okoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (kuj)", () => {
		assert.equal(p.parse("Ëhëëtöko ya Amarago 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ëhë 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (kuj)", () => {
		const samples = [
			"Ëhëëtöko ya Amarago 1:1",
			"Ëhë 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (kuj)", () => {
		assert.equal(p.parse("Yosua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (kuj)", () => {
		const samples = [
			"Yosua 1:1",
			"Yos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (kuj)", () => {
		assert.equal(p.parse("Abhahökania 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Abh 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (kuj)", () => {
		const samples = [
			"Abhahökania 1:1",
			"Abh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (kuj)", () => {
		assert.equal(p.parse("Ruti 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (kuj)", () => {
		const samples = [
			"Ruti 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (kuj)", () => {
		assert.equal(p.parse("Isaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (kuj)", () => {
		const samples = [
			"Isaya 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (kuj)", () => {
		assert.equal(p.parse("1 Samueri 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samueri 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (kuj)", () => {
		const samples = [
			"1 Samueri 1:1",
			"1 Sam 1:1",
			"1. Samueri 1:1",
			"1. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (kuj)", () => {
		assert.equal(p.parse("2 Samueri 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samueri 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (kuj)", () => {
		const samples = [
			"2 Samueri 1:1",
			"2 Sam 1:1",
			"2. Samueri 1:1",
			"2. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (kuj)", () => {
		assert.equal(p.parse("1 Abhagambi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Gam 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Abhagambi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Gam 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (kuj)", () => {
		const samples = [
			"1 Abhagambi 1:1",
			"1 Gam 1:1",
			"1. Abhagambi 1:1",
			"1. Gam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (kuj)", () => {
		assert.equal(p.parse("2 Abhagambi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Gam 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Abhagambi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Gam 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (kuj)", () => {
		const samples = [
			"2 Abhagambi 1:1",
			"2 Gam 1:1",
			"2. Abhagambi 1:1",
			"2. Gam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (kuj)", () => {
		assert.equal(p.parse("1 Amang'ana gi Ichinkaaga 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Ich 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Amang'ana gi Ichinkaaga 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Ich 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (kuj)", () => {
		const samples = [
			"1 Amang'ana gi Ichinkaaga 1:1",
			"1 Ich 1:1",
			"1. Amang'ana gi Ichinkaaga 1:1",
			"1. Ich 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (kuj)", () => {
		assert.equal(p.parse("2 Amang'ana gi Ichinkaaga 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Ich 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Amang'ana gi Ichinkaaga 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Ich 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (kuj)", () => {
		const samples = [
			"2 Amang'ana gi Ichinkaaga 1:1",
			"2 Ich 1:1",
			"2. Amang'ana gi Ichinkaaga 1:1",
			"2. Ich 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (kuj)", () => {
		assert.equal(p.parse("Esira 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (kuj)", () => {
		const samples = [
			"Esira 1:1",
			"Esr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (kuj)", () => {
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (kuj)", () => {
		const samples = [
			"Nehemia 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (kuj)", () => {
		assert.equal(p.parse("Ayubhu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ayb 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (kuj)", () => {
		const samples = [
			"Ayubhu 1:1",
			"Ayb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (kuj)", () => {
		assert.equal(p.parse("Ësabhuri 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sab 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (kuj)", () => {
		const samples = [
			"Ësabhuri 1:1",
			"Sab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (kuj)", () => {
		assert.equal(p.parse("Ibhirengiö 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ibh 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (kuj)", () => {
		const samples = [
			"Ibhirengiö 1:1",
			"Ibh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (kuj)", () => {
		assert.equal(p.parse("Umurundia 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Umu 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (kuj)", () => {
		const samples = [
			"Umurundia 1:1",
			"Umu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (kuj)", () => {
		assert.equal(p.parse("Irisiringio rë Ëtegerio 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Iri 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (kuj)", () => {
		const samples = [
			"Irisiringio rë Ëtegerio 1:1",
			"Iri 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (kuj)", () => {
		assert.equal(p.parse("Yeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (kuj)", () => {
		const samples = [
			"Yeremia 1:1",
			"Yer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (kuj)", () => {
		assert.equal(p.parse("Esekieri 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ese 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (kuj)", () => {
		const samples = [
			"Esekieri 1:1",
			"Ese 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (kuj)", () => {
		assert.equal(p.parse("Tanieri 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Tan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (kuj)", () => {
		const samples = [
			"Tanieri 1:1",
			"Tan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (kuj)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (kuj)", () => {
		const samples = [
			"Hosea 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (kuj)", () => {
		assert.equal(p.parse("Yoeri 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yoe 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (kuj)", () => {
		const samples = [
			"Yoeri 1:1",
			"Yoe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (kuj)", () => {
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (kuj)", () => {
		const samples = [
			"Amosi 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (kuj)", () => {
		assert.equal(p.parse("Obhatia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (kuj)", () => {
		const samples = [
			"Obhatia 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (kuj)", () => {
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (kuj)", () => {
		const samples = [
			"Yona 1:1",
			"Yon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (kuj)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (kuj)", () => {
		const samples = [
			"Mika 1:1",
			"MiK 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (kuj)", () => {
		assert.equal(p.parse("Nahumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (kuj)", () => {
		const samples = [
			"Nahumu 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (kuj)", () => {
		assert.equal(p.parse("Habhakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hak 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (kuj)", () => {
		const samples = [
			"Habhakuki 1:1",
			"Hak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (kuj)", () => {
		assert.equal(p.parse("Sebhania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Seb 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (kuj)", () => {
		const samples = [
			"Sebhania 1:1",
			"Seb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (kuj)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (kuj)", () => {
		const samples = [
			"Hagai 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (kuj)", () => {
		assert.equal(p.parse("Sekaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sek 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (kuj)", () => {
		const samples = [
			"Sekaria 1:1",
			"Sek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (kuj)", () => {
		assert.equal(p.parse("Maraki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mari 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (kuj)", () => {
		const samples = [
			"Maraki 1:1",
			"Mari 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kuj)", () => {
		assert.equal(p.parse("Mataayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kuj)", () => {
		const samples = [
			"Mataayo 1:1",
			"Matayo 1:1",
			"Mat 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kuj)", () => {
		assert.equal(p.parse("Maarikö 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mariko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kuj)", () => {
		const samples = [
			"Maarikö 1:1",
			"Mariko 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kuj)", () => {
		assert.equal(p.parse("Ruuka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Ruka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Ruk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Rk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kuj)", () => {
		const samples = [
			"Ruuka 1:1",
			"Ruka 1:1",
			"Ruk 1:1",
			"Rk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kuj)", () => {
		assert.equal(p.parse("1 Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yöhana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yöh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yöhana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yöh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kuj)", () => {
		const samples = [
			"1 Yohana 1:1",
			"1 Yöhana 1:1",
			"1 Yoh 1:1",
			"1 Yöh 1:1",
			"1. Yohana 1:1",
			"1. Yöhana 1:1",
			"1. Yoh 1:1",
			"1. Yöh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kuj)", () => {
		assert.equal(p.parse("2 Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yöhana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yöh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yöhana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yöh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kuj)", () => {
		const samples = [
			"2 Yohana 1:1",
			"2 Yöhana 1:1",
			"2 Yoh 1:1",
			"2 Yöh 1:1",
			"2. Yohana 1:1",
			"2. Yöhana 1:1",
			"2. Yoh 1:1",
			"2. Yöh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kuj)", () => {
		assert.equal(p.parse("3 Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yöhana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yöh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yöhana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yoh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yöh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kuj)", () => {
		const samples = [
			"3 Yohana 1:1",
			"3 Yöhana 1:1",
			"3 Yoh 1:1",
			"3 Yöh 1:1",
			"3. Yohana 1:1",
			"3. Yöhana 1:1",
			"3. Yoh 1:1",
			"3. Yöh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kuj)", () => {
		assert.equal(p.parse("Yohana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yöhana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yöh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kuj)", () => {
		const samples = [
			"Yohana 1:1",
			"Yöhana 1:1",
			"Yoh 1:1",
			"Yöh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kuj)", () => {
		assert.equal(p.parse("Amakora 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Amaköra 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Amak 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ama 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kuj)", () => {
		const samples = [
			"Amakora 1:1",
			"Amaköra 1:1",
			"Amak 1:1",
			"Ama 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kuj)", () => {
		assert.equal(p.parse("Abaruumi 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Abharumi 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rum 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kuj)", () => {
		const samples = [
			"Abaruumi 1:1",
			"Abharumi 1:1",
			"Rum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kuj)", () => {
		assert.equal(p.parse("1 Abaköriinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Abhakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ko 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kö 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Abaköriinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Abhakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ko 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kö 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kuj)", () => {
		const samples = [
			"1 Abaköriinto 1:1",
			"1 Abhakorinto 1:1",
			"1 Ko 1:1",
			"1 Kö 1:1",
			"1. Abaköriinto 1:1",
			"1. Abhakorinto 1:1",
			"1. Ko 1:1",
			"1. Kö 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kuj)", () => {
		assert.equal(p.parse("2 Abaköriinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Abhakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ko 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kö 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Abaköriinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Abhakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ko 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kö 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kuj)", () => {
		const samples = [
			"2 Abaköriinto 1:1",
			"2 Abhakorinto 1:1",
			"2 Ko 1:1",
			"2 Kö 1:1",
			"2. Abaköriinto 1:1",
			"2. Abhakorinto 1:1",
			"2. Ko 1:1",
			"2. Kö 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kuj)", () => {
		assert.equal(p.parse("Abhakorosai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Abakörösai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Körö 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kor 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kuj)", () => {
		const samples = [
			"Abhakorosai 1:1",
			"Abakörösai 1:1",
			"Körö 1:1",
			"Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kuj)", () => {
		assert.equal(p.parse("Abhagaratia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Abagaratia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gar 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kuj)", () => {
		const samples = [
			"Abhagaratia 1:1",
			"Abagaratia 1:1",
			"Gar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kuj)", () => {
		assert.equal(p.parse("Abhaebheso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Abaëbëëso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eb 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kuj)", () => {
		const samples = [
			"Abhaebheso 1:1",
			"Abaëbëëso 1:1",
			"Eb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kuj)", () => {
		assert.equal(p.parse("Abhabhiribi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Ababiribi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Bhi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Bir 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kuj)", () => {
		const samples = [
			"Abhabhiribi 1:1",
			"Ababiribi 1:1",
			"Bhi 1:1",
			"Bir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kuj)", () => {
		assert.equal(p.parse("1 Abhatesaronike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Abatesaronike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Abh 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Abhatesaronike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Abatesaronike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Abh 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kuj)", () => {
		const samples = [
			"1 Abhatesaronike 1:1",
			"1 Abatesaronike 1:1",
			"1 Abh 1:1",
			"1 Te 1:1",
			"1. Abhatesaronike 1:1",
			"1. Abatesaronike 1:1",
			"1. Abh 1:1",
			"1. Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kuj)", () => {
		assert.equal(p.parse("2 Abhatesaronike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Abatesaronike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Abh 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Abhatesaronike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Abatesaronike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Abh 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kuj)", () => {
		const samples = [
			"2 Abhatesaronike 1:1",
			"2 Abatesaronike 1:1",
			"2 Abh 1:1",
			"2 Te 1:1",
			"2. Abhatesaronike 1:1",
			"2. Abatesaronike 1:1",
			"2. Abh 1:1",
			"2. Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kuj)", () => {
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kuj)", () => {
		const samples = [
			"1 Timoteo 1:1",
			"1 Tim 1:1",
			"1. Timoteo 1:1",
			"1. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kuj)", () => {
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kuj)", () => {
		const samples = [
			"2 Timoteo 1:1",
			"2 Tim 1:1",
			"2. Timoteo 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kuj)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kuj)", () => {
		const samples = [
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kuj)", () => {
		assert.equal(p.parse("Bhiremoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Biremööni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Bhir 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Bire 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kuj)", () => {
		const samples = [
			"Bhiremoni 1:1",
			"Biremööni 1:1",
			"Bhir 1:1",
			"Bire 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kuj)", () => {
		assert.equal(p.parse("Abhaebhurania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Abaibrania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kuj)", () => {
		const samples = [
			"Abhaebhurania 1:1",
			"Abaibrania 1:1",
			"Ibr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kuj)", () => {
		assert.equal(p.parse("Yakobho 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaköbö 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kuj)", () => {
		const samples = [
			"Yakobho 1:1",
			"Yaköbö 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kuj)", () => {
		assert.equal(p.parse("1 Bëëtërö 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Bhetero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Bët 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Bhe 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Bëëtërö 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Bhetero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Bët 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Bhe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kuj)", () => {
		const samples = [
			"1 Bëëtërö 1:1",
			"1 Bhetero 1:1",
			"1 Bët 1:1",
			"1 Bhe 1:1",
			"1. Bëëtërö 1:1",
			"1. Bhetero 1:1",
			"1. Bët 1:1",
			"1. Bhe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kuj)", () => {
		assert.equal(p.parse("2 Bëëtërö 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Bhetero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Bët 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Bhe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Bëëtërö 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Bhetero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Bët 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Bhe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kuj)", () => {
		const samples = [
			"2 Bëëtërö 1:1",
			"2 Bhetero 1:1",
			"2 Bët 1:1",
			"2 Bhe 1:1",
			"2. Bëëtërö 1:1",
			"2. Bhetero 1:1",
			"2. Bët 1:1",
			"2. Bhe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kuj)", () => {
		assert.equal(p.parse("Yuuta 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuta 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kuj)", () => {
		const samples = [
			"Yuuta 1:1",
			"Yuta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (kuj)", () => {
		assert.equal(p.parse("Tobhiti 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (kuj)", () => {
		const samples = [
			"Tobhiti 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (kuj)", () => {
		assert.equal(p.parse("Yutiti 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (kuj)", () => {
		const samples = [
			"Yutiti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (kuj)", () => {
		assert.equal(p.parse("Bharuku 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bhar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (kuj)", () => {
		const samples = [
			"Bharuku 1:1",
			"Bhar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (kuj)", () => {
		assert.equal(p.parse("1 Abamakabhayo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Abamakabhayo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Mak 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (kuj)", () => {
		const samples = [
			"1 Abamakabhayo 1:1",
			"1 Mak 1:1",
			"1. Abamakabhayo 1:1",
			"1. Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (kuj)", () => {
		assert.equal(p.parse("2 Abamakabhayo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Abamakabhayo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Mak 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (kuj)", () => {
		const samples = [
			"2 Abamakabhayo 1:1",
			"2 Mak 1:1",
			"2. Abamakabhayo 1:1",
			"2. Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (kuj)", () => {
		assert.equal(p.parse("Esita (Ikigiriki) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("EsG 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (kuj)", () => {
		const samples = [
			"Esita (Ikigiriki) 1:1",
			"EsG 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (kuj)", () => {
		assert.equal(p.parse("Esita 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (kuj)", () => {
		const samples = [
			"Esita 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude,Jdt (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude,Jdt (kuj)", () => {
		assert.equal(p.parse("Yut 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude,Jdt (kuj)", () => {
		const samples = [
			"Yut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kuj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kuj)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohana - 3 Yohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohana – 3 Yohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohana — 3 Yohana").osis(), "1John.1-3John.1");
	});
});
