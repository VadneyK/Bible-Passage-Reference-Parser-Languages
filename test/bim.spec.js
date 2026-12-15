import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bim.js";

describe("Localized book Gen (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (bim)", () => {
		assert.equal(p.parse("Pinpiik 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (bim)", () => {
		const samples = [
			"Pinpiik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (bim)", () => {
		assert.equal(p.parse("Nyinu 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (bim)", () => {
		const samples = [
			"Nyinu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (bim)", () => {
		assert.equal(p.parse("Liifai teeb 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (bim)", () => {
		const samples = [
			"Liifai teeb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (bim)", () => {
		assert.equal(p.parse("Nikant 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (bim)", () => {
		const samples = [
			"Nikant 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (bim)", () => {
		assert.equal(p.parse("Fabinii 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (bim)", () => {
		const samples = [
			"Fabinii 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bim)", () => {
		assert.equal(p.parse("Fiitu 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bim)", () => {
		const samples = [
			"Fiitu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (bim)", () => {
		assert.equal(p.parse("Sennu 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (bim)", () => {
		const samples = [
			"Sennu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (bim)", () => {
		assert.equal(p.parse("Joosua 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (bim)", () => {
		const samples = [
			"Joosua 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (bim)", () => {
		assert.equal(p.parse("Barbuura 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (bim)", () => {
		const samples = [
			"Barbuura 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (bim)", () => {
		assert.equal(p.parse("Ruf 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (bim)", () => {
		const samples = [
			"Ruf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (bim)", () => {
		assert.equal(p.parse("Aisaya 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (bim)", () => {
		const samples = [
			"Aisaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (bim)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (bim)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1. Samuel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (bim)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (bim)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2. Samuel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (bim)", () => {
		assert.equal(p.parse("1 Kpanbara 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kpanbara 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (bim)", () => {
		const samples = [
			"1 Kpanbara 1:1",
			"1. Kpanbara 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (bim)", () => {
		assert.equal(p.parse("2 Kpanbara 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kpanbara 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (bim)", () => {
		const samples = [
			"2 Kpanbara 1:1",
			"2. Kpanbara 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (bim)", () => {
		assert.equal(p.parse("1 Barkperii 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Barkperii 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (bim)", () => {
		const samples = [
			"1 Barkperii 1:1",
			"1. Barkperii 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (bim)", () => {
		assert.equal(p.parse("2 Barkperii 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Barkperii 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (bim)", () => {
		const samples = [
			"2 Barkperii 1:1",
			"2. Barkperii 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (bim)", () => {
		assert.equal(p.parse("Esra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (bim)", () => {
		const samples = [
			"Esra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (bim)", () => {
		assert.equal(p.parse("Nehemaya 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (bim)", () => {
		const samples = [
			"Nehemaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (bim)", () => {
		assert.equal(p.parse("Estaa 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (bim)", () => {
		const samples = [
			"Estaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (bim)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (bim)", () => {
		const samples = [
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (bim)", () => {
		assert.equal(p.parse("Yaŋ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (bim)", () => {
		const samples = [
			"Yaŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (bim)", () => {
		assert.equal(p.parse("Barjokit 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (bim)", () => {
		const samples = [
			"Barjokit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (bim)", () => {
		assert.equal(p.parse("Banntɔɔ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (bim)", () => {
		const samples = [
			"Banntɔɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (bim)", () => {
		assert.equal(p.parse("Yankpaŋii 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (bim)", () => {
		const samples = [
			"Yankpaŋii 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (bim)", () => {
		assert.equal(p.parse("Jeremaya 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (bim)", () => {
		const samples = [
			"Jeremaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (bim)", () => {
		assert.equal(p.parse("Esekiel 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (bim)", () => {
		const samples = [
			"Esekiel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (bim)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (bim)", () => {
		const samples = [
			"Daniel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (bim)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (bim)", () => {
		const samples = [
			"Hosea 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (bim)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (bim)", () => {
		const samples = [
			"Joel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (bim)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (bim)", () => {
		const samples = [
			"Amos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (bim)", () => {
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (bim)", () => {
		const samples = [
			"Obadia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (bim)", () => {
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (bim)", () => {
		const samples = [
			"Jona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (bim)", () => {
		assert.equal(p.parse("Maika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (bim)", () => {
		const samples = [
			"Maika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (bim)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (bim)", () => {
		const samples = [
			"Nahum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (bim)", () => {
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (bim)", () => {
		const samples = [
			"Habakuk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (bim)", () => {
		assert.equal(p.parse("Sefania 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (bim)", () => {
		const samples = [
			"Sefania 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (bim)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (bim)", () => {
		const samples = [
			"Hagai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (bim)", () => {
		assert.equal(p.parse("Sekaria 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (bim)", () => {
		const samples = [
			"Sekaria 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (bim)", () => {
		assert.equal(p.parse("Malakai 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (bim)", () => {
		const samples = [
			"Malakai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bim)", () => {
		assert.equal(p.parse("Matiu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bim)", () => {
		const samples = [
			"Matiu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bim)", () => {
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bim)", () => {
		const samples = [
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bim)", () => {
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bim)", () => {
		const samples = [
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bim)", () => {
		assert.equal(p.parse("1 Jɔɔnn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jɔɔnn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bim)", () => {
		const samples = [
			"1 Jɔɔnn 1:1",
			"1. Jɔɔnn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bim)", () => {
		assert.equal(p.parse("2 Jɔɔnn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jɔɔnn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bim)", () => {
		const samples = [
			"2 Jɔɔnn 1:1",
			"2. Jɔɔnn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bim)", () => {
		assert.equal(p.parse("3 Jɔɔnn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jɔɔnn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bim)", () => {
		const samples = [
			"3 Jɔɔnn 1:1",
			"3. Jɔɔnn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bim)", () => {
		assert.equal(p.parse("Jɔɔnn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bim)", () => {
		const samples = [
			"Jɔɔnn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bim)", () => {
		assert.equal(p.parse("Toona 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bim)", () => {
		const samples = [
			"Toona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bim)", () => {
		assert.equal(p.parse("Rom Teeb 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bim)", () => {
		const samples = [
			"Rom Teeb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bim)", () => {
		assert.equal(p.parse("1 Korint teeb 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korint teeb 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bim)", () => {
		const samples = [
			"1 Korint teeb 1:1",
			"1 Kor. 1:1",
			"1. Korint teeb 1:1",
			"1. Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bim)", () => {
		assert.equal(p.parse("2 Korint teeb 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korint teeb 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bim)", () => {
		const samples = [
			"2 Korint teeb 1:1",
			"2 Kor. 1:1",
			"2. Korint teeb 1:1",
			"2. Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bim)", () => {
		assert.equal(p.parse("Kolosa teeb 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bim)", () => {
		const samples = [
			"Kolosa teeb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bim)", () => {
		assert.equal(p.parse("Galasia teeb 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bim)", () => {
		const samples = [
			"Galasia teeb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bim)", () => {
		assert.equal(p.parse("Efesus teeb 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bim)", () => {
		const samples = [
			"Efesus teeb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bim)", () => {
		assert.equal(p.parse("Filipi teeb 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bim)", () => {
		const samples = [
			"Filipi teeb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bim)", () => {
		assert.equal(p.parse("1 Tesalonika teeb 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonika teeb 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bim)", () => {
		const samples = [
			"1 Tesalonika teeb 1:1",
			"1. Tesalonika teeb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bim)", () => {
		assert.equal(p.parse("2 Tesalonika teeb 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonika teeb 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bim)", () => {
		const samples = [
			"2 Tesalonika teeb 1:1",
			"2. Tesalonika teeb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bim)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bim)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1. Timoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bim)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bim)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2. Timoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bim)", () => {
		assert.equal(p.parse("Taitus 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bim)", () => {
		const samples = [
			"Taitus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bim)", () => {
		assert.equal(p.parse("Filemonn 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bim)", () => {
		const samples = [
			"Filemonn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bim)", () => {
		assert.equal(p.parse("Hiibru teeb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bim)", () => {
		const samples = [
			"Hiibru teeb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bim)", () => {
		assert.equal(p.parse("Jeems 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jems 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bim)", () => {
		const samples = [
			"Jeems 1:1",
			"Jems 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bim)", () => {
		assert.equal(p.parse("1 Piita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piita 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bim)", () => {
		const samples = [
			"1 Piita 1:1",
			"1. Piita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bim)", () => {
		assert.equal(p.parse("2 Piita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piita 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bim)", () => {
		const samples = [
			"2 Piita 1:1",
			"2. Piita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bim)", () => {
		assert.equal(p.parse("Juud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bim)", () => {
		const samples = [
			"Juud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bim)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bim)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jɔɔnn - 3 Jɔɔnn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jɔɔnn – 3 Jɔɔnn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jɔɔnn — 3 Jɔɔnn").osis(), "1John.1-3John.1");
	});
});
