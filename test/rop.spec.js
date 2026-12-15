import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/rop.js";

describe("Localized book Gen (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (rop)", () => {
		assert.equal(p.parse("Jenasis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Jen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (rop)", () => {
		const samples = [
			"Jenasis 1:1",
			"Jen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (rop)", () => {
		assert.equal(p.parse("Eksadas 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Eksa 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (rop)", () => {
		const samples = [
			"Eksadas 1:1",
			"Eksa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (rop)", () => {
		assert.equal(p.parse("Labidakas 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Labid 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (rop)", () => {
		const samples = [
			"Labidakas 1:1",
			"Labid 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (rop)", () => {
		assert.equal(p.parse("Nambas 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nam 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (rop)", () => {
		const samples = [
			"Nambas 1:1",
			"Nam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (rop)", () => {
		assert.equal(p.parse("Leminteishans 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lem 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (rop)", () => {
		const samples = [
			"Leminteishans 1:1",
			"Lem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (rop)", () => {
		assert.equal(p.parse("Rebaleishan 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Reb 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (rop)", () => {
		const samples = [
			"Rebaleishan 1:1",
			"Reb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (rop)", () => {
		assert.equal(p.parse("Dyudaranami 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dyud 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (rop)", () => {
		const samples = [
			"Dyudaranami 1:1",
			"Dyud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (rop)", () => {
		assert.equal(p.parse("Joshuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (rop)", () => {
		const samples = [
			"Joshuwa 1:1",
			"Josh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (rop)", () => {
		assert.equal(p.parse("Jadjis 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jadj 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (rop)", () => {
		const samples = [
			"Jadjis 1:1",
			"Jadj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (rop)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (rop)", () => {
		const samples = [
			"Ruth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (rop)", () => {
		assert.equal(p.parse("Aisaiya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Aisai 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (rop)", () => {
		const samples = [
			"Aisaiya 1:1",
			"Aisai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (rop)", () => {
		assert.equal(p.parse("1 Semyul 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sem 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Semyul 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sem 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Fes Semyul 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Fes Sem 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Fes. Semyul 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Fes. Sem 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (rop)", () => {
		const samples = [
			"1 Semyul 1:1",
			"1 Sem 1:1",
			"1. Semyul 1:1",
			"1. Sem 1:1",
			"Fes Semyul 1:1",
			"Fes Sem 1:1",
			"Fes. Semyul 1:1",
			"Fes. Sem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (rop)", () => {
		assert.equal(p.parse("2 Semyul 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sem 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Semyul 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sem 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Sekan Semyul 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Sekan Sem 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Sekan. Semyul 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Sekan. Sem 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (rop)", () => {
		const samples = [
			"2 Semyul 1:1",
			"2 Sem 1:1",
			"2. Semyul 1:1",
			"2. Sem 1:1",
			"Sekan Semyul 1:1",
			"Sekan Sem 1:1",
			"Sekan. Semyul 1:1",
			"Sekan. Sem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (rop)", () => {
		assert.equal(p.parse("1 Kings 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 King 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kings 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. King 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Fes Kings 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Fes King 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Fes. Kings 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Fes. King 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (rop)", () => {
		const samples = [
			"1 Kings 1:1",
			"1 King 1:1",
			"1. Kings 1:1",
			"1. King 1:1",
			"Fes Kings 1:1",
			"Fes King 1:1",
			"Fes. Kings 1:1",
			"Fes. King 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (rop)", () => {
		assert.equal(p.parse("2 Kings 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 King 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kings 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. King 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Sekan Kings 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Sekan King 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Sekan. Kings 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Sekan. King 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (rop)", () => {
		const samples = [
			"2 Kings 1:1",
			"2 King 1:1",
			"2. Kings 1:1",
			"2. King 1:1",
			"Sekan Kings 1:1",
			"Sekan King 1:1",
			"Sekan. Kings 1:1",
			"Sekan. King 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (rop)", () => {
		assert.equal(p.parse("1 Kranakuls 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kran 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kranakuls 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kran 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Fes Kranakuls 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Fes Kran 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Fes. Kranakuls 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Fes. Kran 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (rop)", () => {
		const samples = [
			"1 Kranakuls 1:1",
			"1 Kran 1:1",
			"1. Kranakuls 1:1",
			"1. Kran 1:1",
			"Fes Kranakuls 1:1",
			"Fes Kran 1:1",
			"Fes. Kranakuls 1:1",
			"Fes. Kran 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (rop)", () => {
		assert.equal(p.parse("2 Kranakuls 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kran 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kranakuls 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kran 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Sekan Kranakuls 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Sekan Kran 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Sekan. Kranakuls 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Sekan. Kran 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (rop)", () => {
		const samples = [
			"2 Kranakuls 1:1",
			"2 Kran 1:1",
			"2. Kranakuls 1:1",
			"2. Kran 1:1",
			"Sekan Kranakuls 1:1",
			"Sekan Kran 1:1",
			"Sekan. Kranakuls 1:1",
			"Sekan. Kran 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (rop)", () => {
		assert.equal(p.parse("Esra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (rop)", () => {
		const samples = [
			"Esra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (rop)", () => {
		assert.equal(p.parse("Niyamaiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Niya 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (rop)", () => {
		const samples = [
			"Niyamaiya 1:1",
			"Niya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (rop)", () => {
		assert.equal(p.parse("Esta 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (rop)", () => {
		const samples = [
			"Esta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (rop)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (rop)", () => {
		const samples = [
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (rop)", () => {
		assert.equal(p.parse("Ola Saam 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Saam 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (rop)", () => {
		const samples = [
			"Ola Saam 1:1",
			"Saam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (rop)", () => {
		assert.equal(p.parse("Prabebs 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prab 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (rop)", () => {
		const samples = [
			"Prabebs 1:1",
			"Prab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (rop)", () => {
		assert.equal(p.parse("Aklisiyestis 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Akli 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (rop)", () => {
		const samples = [
			"Aklisiyestis 1:1",
			"Akli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (rop)", () => {
		assert.equal(p.parse("Brabli Gudwan Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (rop)", () => {
		const samples = [
			"Brabli Gudwan Song 1:1",
			"Song 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (rop)", () => {
		assert.equal(p.parse("Jeramaiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jera 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (rop)", () => {
		const samples = [
			"Jeramaiya 1:1",
			"Jera 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (rop)", () => {
		assert.equal(p.parse("Isikiyel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Isik 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (rop)", () => {
		const samples = [
			"Isikiyel 1:1",
			"Isik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (rop)", () => {
		assert.equal(p.parse("Denyul 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Den 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (rop)", () => {
		const samples = [
			"Denyul 1:1",
			"Den 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (rop)", () => {
		assert.equal(p.parse("Hoseiya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (rop)", () => {
		const samples = [
			"Hoseiya 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (rop)", () => {
		assert.equal(p.parse("Jowal 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (rop)", () => {
		const samples = [
			"Jowal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (rop)", () => {
		assert.equal(p.parse("Eimos 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (rop)", () => {
		const samples = [
			"Eimos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (rop)", () => {
		assert.equal(p.parse("Obadaiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (rop)", () => {
		const samples = [
			"Obadaiya 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (rop)", () => {
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (rop)", () => {
		const samples = [
			"Jona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (rop)", () => {
		assert.equal(p.parse("Maika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (rop)", () => {
		const samples = [
			"Maika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (rop)", () => {
		assert.equal(p.parse("Neiham 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nei 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (rop)", () => {
		const samples = [
			"Neiham 1:1",
			"Nei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (rop)", () => {
		assert.equal(p.parse("Hebakak 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Heba 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (rop)", () => {
		const samples = [
			"Hebakak 1:1",
			"Heba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (rop)", () => {
		assert.equal(p.parse("Sefanaiya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (rop)", () => {
		const samples = [
			"Sefanaiya 1:1",
			"Sef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (rop)", () => {
		assert.equal(p.parse("Hegai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Heg 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (rop)", () => {
		const samples = [
			"Hegai 1:1",
			"Heg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (rop)", () => {
		assert.equal(p.parse("Sekaraiya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sek 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (rop)", () => {
		const samples = [
			"Sekaraiya 1:1",
			"Sek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (rop)", () => {
		assert.equal(p.parse("Melakai 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mel 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (rop)", () => {
		const samples = [
			"Melakai 1:1",
			"Mel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (rop)", () => {
		assert.equal(p.parse("Methyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Meth 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (rop)", () => {
		const samples = [
			"Methyu 1:1",
			"Meth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (rop)", () => {
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (rop)", () => {
		const samples = [
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (rop)", () => {
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (rop)", () => {
		const samples = [
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (rop)", () => {
		assert.equal(p.parse("Thed Jon 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jon 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (rop)", () => {
		const samples = [
			"Thed Jon 1:1",
			"3 Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (rop)", () => {
		assert.equal(p.parse("1 Jon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Fes Jon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Fes. Jon 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (rop)", () => {
		const samples = [
			"1 Jon 1:1",
			"1. Jon 1:1",
			"Fes Jon 1:1",
			"Fes. Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (rop)", () => {
		assert.equal(p.parse("2 Jon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Sekan Jon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Sekan. Jon 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (rop)", () => {
		const samples = [
			"2 Jon 1:1",
			"2. Jon 1:1",
			"Sekan Jon 1:1",
			"Sekan. Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (rop)", () => {
		assert.equal(p.parse("Jon 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (rop)", () => {
		const samples = [
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (rop)", () => {
		assert.equal(p.parse("Eks 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (rop)", () => {
		const samples = [
			"Eks 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (rop)", () => {
		assert.equal(p.parse("Romans 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (rop)", () => {
		const samples = [
			"Romans 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (rop)", () => {
		assert.equal(p.parse("1 Karinthiyans 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Karin 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Karinthiyans 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Karin 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Fes Karinthiyans 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Fes Karin 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Fes. Karinthiyans 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Fes. Karin 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (rop)", () => {
		const samples = [
			"1 Karinthiyans 1:1",
			"1 Karin 1:1",
			"1. Karinthiyans 1:1",
			"1. Karin 1:1",
			"Fes Karinthiyans 1:1",
			"Fes Karin 1:1",
			"Fes. Karinthiyans 1:1",
			"Fes. Karin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (rop)", () => {
		assert.equal(p.parse("2 Karinthiyans 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Karin 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Karinthiyans 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Karin 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Sekan Karinthiyans 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Sekan Karin 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Sekan. Karinthiyans 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Sekan. Karin 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (rop)", () => {
		const samples = [
			"2 Karinthiyans 1:1",
			"2 Karin 1:1",
			"2. Karinthiyans 1:1",
			"2. Karin 1:1",
			"Sekan Karinthiyans 1:1",
			"Sekan Karin 1:1",
			"Sekan. Karinthiyans 1:1",
			"Sekan. Karin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (rop)", () => {
		assert.equal(p.parse("Kaloshans 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kalosh 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (rop)", () => {
		const samples = [
			"Kaloshans 1:1",
			"Kalosh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (rop)", () => {
		assert.equal(p.parse("Galeishans 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galei 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (rop)", () => {
		const samples = [
			"Galeishans 1:1",
			"Galei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (rop)", () => {
		assert.equal(p.parse("Ifishans 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ifi 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (rop)", () => {
		const samples = [
			"Ifishans 1:1",
			"Ifi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (rop)", () => {
		assert.equal(p.parse("Falipiyans 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Falip 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (rop)", () => {
		const samples = [
			"Falipiyans 1:1",
			"Falip 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (rop)", () => {
		assert.equal(p.parse("1 Thesaloniyans 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thesaloniyans 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Fes Thesaloniyans 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Fes Thes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Fes. Thesaloniyans 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Fes. Thes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (rop)", () => {
		const samples = [
			"1 Thesaloniyans 1:1",
			"1 Thes 1:1",
			"1. Thesaloniyans 1:1",
			"1. Thes 1:1",
			"Fes Thesaloniyans 1:1",
			"Fes Thes 1:1",
			"Fes. Thesaloniyans 1:1",
			"Fes. Thes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (rop)", () => {
		assert.equal(p.parse("2 Thesaloniyans 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thesaloniyans 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Sekan Thesaloniyans 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Sekan Thes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Sekan. Thesaloniyans 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Sekan. Thes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (rop)", () => {
		const samples = [
			"2 Thesaloniyans 1:1",
			"2 Thes 1:1",
			"2. Thesaloniyans 1:1",
			"2. Thes 1:1",
			"Sekan Thesaloniyans 1:1",
			"Sekan Thes 1:1",
			"Sekan. Thesaloniyans 1:1",
			"Sekan. Thes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (rop)", () => {
		assert.equal(p.parse("1 Timathi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timathi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Fes Timathi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Fes Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Fes. Timathi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Fes. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (rop)", () => {
		const samples = [
			"1 Timathi 1:1",
			"1 Tim 1:1",
			"1. Timathi 1:1",
			"1. Tim 1:1",
			"Fes Timathi 1:1",
			"Fes Tim 1:1",
			"Fes. Timathi 1:1",
			"Fes. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (rop)", () => {
		assert.equal(p.parse("2 Timathi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timathi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Sekan Timathi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Sekan Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Sekan. Timathi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Sekan. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (rop)", () => {
		const samples = [
			"2 Timathi 1:1",
			"2 Tim 1:1",
			"2. Timathi 1:1",
			"2. Tim 1:1",
			"Sekan Timathi 1:1",
			"Sekan Tim 1:1",
			"Sekan. Timathi 1:1",
			"Sekan. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (rop)", () => {
		assert.equal(p.parse("Taidas 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tai 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (rop)", () => {
		const samples = [
			"Taidas 1:1",
			"Tai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (rop)", () => {
		assert.equal(p.parse("Failiman 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fai 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (rop)", () => {
		const samples = [
			"Failiman 1:1",
			"Fai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (rop)", () => {
		assert.equal(p.parse("Hibrus 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hib 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (rop)", () => {
		const samples = [
			"Hibrus 1:1",
			"Hib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (rop)", () => {
		assert.equal(p.parse("Jeims 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (rop)", () => {
		const samples = [
			"Jeims 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (rop)", () => {
		assert.equal(p.parse("1 Pida 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pida 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Fes Pida 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Fes. Pida 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (rop)", () => {
		const samples = [
			"1 Pida 1:1",
			"1. Pida 1:1",
			"Fes Pida 1:1",
			"Fes. Pida 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (rop)", () => {
		assert.equal(p.parse("2 Pida 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pida 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Sekan Pida 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Sekan. Pida 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (rop)", () => {
		const samples = [
			"2 Pida 1:1",
			"2. Pida 1:1",
			"Sekan Pida 1:1",
			"Sekan. Pida 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (rop)", () => {
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (rop)", () => {
		const samples = [
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (rop)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (rop)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jon - Thed Jon").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jon – Thed Jon").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jon — Thed Jon").osis(), "1John.1-3John.1");
	});
});
