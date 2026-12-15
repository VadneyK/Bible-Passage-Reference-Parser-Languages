import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/sil.js";

describe("Localized book Gen (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (sil)", () => {
		assert.equal(p.parse("Wɩaa Dɩ-suomuŋ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (sil)", () => {
		const samples = [
			"Wɩaa Dɩ-suomuŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (sil)", () => {
		assert.equal(p.parse("Mosis Kɛŋ Iziral Tɩŋŋaa Lɩɩ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (sil)", () => {
		const samples = [
			"Mosis Kɛŋ Iziral Tɩŋŋaa Lɩɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (sil)", () => {
		assert.equal(p.parse("Levi Doho Nɩaa 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (sil)", () => {
		const samples = [
			"Levi Doho Nɩaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (sil)", () => {
		assert.equal(p.parse("Nambaba 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (sil)", () => {
		const samples = [
			"Nambaba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (sil)", () => {
		assert.equal(p.parse("Jembiee 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (sil)", () => {
		const samples = [
			"Jembiee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (sil)", () => {
		assert.equal(p.parse("Jɔɔŋ Wʋnaalaa 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (sil)", () => {
		const samples = [
			"Jɔɔŋ Wʋnaalaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (sil)", () => {
		assert.equal(p.parse("Mosis Bɩra Wulli Wɩa Wombiiŋ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (sil)", () => {
		const samples = [
			"Mosis Bɩra Wulli Wɩa Wombiiŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (sil)", () => {
		assert.equal(p.parse("Josua 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (sil)", () => {
		const samples = [
			"Josua 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (sil)", () => {
		assert.equal(p.parse("Sɩpaalaaraa 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (sil)", () => {
		const samples = [
			"Sɩpaalaaraa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (sil)", () => {
		assert.equal(p.parse("Ruf 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (sil)", () => {
		const samples = [
			"Ruf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (sil)", () => {
		assert.equal(p.parse("Azaaya 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (sil)", () => {
		const samples = [
			"Azaaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (sil)", () => {
		assert.equal(p.parse("1 Samʋɛl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samʋɛl 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (sil)", () => {
		const samples = [
			"1 Samʋɛl 1:1",
			"1. Samʋɛl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (sil)", () => {
		assert.equal(p.parse("2 Samʋɛl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samʋɛl 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (sil)", () => {
		const samples = [
			"2 Samʋɛl 1:1",
			"2. Samʋɛl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (sil)", () => {
		assert.equal(p.parse("1 Kuoroo 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kuoroo 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (sil)", () => {
		const samples = [
			"1 Kuoroo 1:1",
			"1. Kuoroo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (sil)", () => {
		assert.equal(p.parse("2 Kuoroo 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kuoroo 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (sil)", () => {
		const samples = [
			"2 Kuoroo 1:1",
			"2. Kuoroo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (sil)", () => {
		assert.equal(p.parse("1 Iziral Tɩŋŋaa Naabarɩŋ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Iziral Tɩŋŋaa Naabarɩŋ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (sil)", () => {
		const samples = [
			"1 Iziral Tɩŋŋaa Naabarɩŋ 1:1",
			"1. Iziral Tɩŋŋaa Naabarɩŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (sil)", () => {
		assert.equal(p.parse("2 Iziral Tɩŋŋaa Naabarɩŋ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Iziral Tɩŋŋaa Naabarɩŋ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (sil)", () => {
		const samples = [
			"2 Iziral Tɩŋŋaa Naabarɩŋ 1:1",
			"2. Iziral Tɩŋŋaa Naabarɩŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (sil)", () => {
		assert.equal(p.parse("Ɛzɩra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (sil)", () => {
		const samples = [
			"Ɛzɩra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (sil)", () => {
		assert.equal(p.parse("Nɛhɩmaaya 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (sil)", () => {
		const samples = [
			"Nɛhɩmaaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (sil)", () => {
		assert.equal(p.parse("Ɛsɩta 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (sil)", () => {
		const samples = [
			"Ɛsɩta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (sil)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (sil)", () => {
		const samples = [
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (sil)", () => {
		assert.equal(p.parse("Wɩa Yɩɩlaa 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (sil)", () => {
		const samples = [
			"Wɩa Yɩɩlaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (sil)", () => {
		assert.equal(p.parse("Namagaba 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (sil)", () => {
		const samples = [
			"Namagaba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (sil)", () => {
		assert.equal(p.parse("Tɩɩcha 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (sil)", () => {
		const samples = [
			"Tɩɩcha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (sil)", () => {
		assert.equal(p.parse("Solomoŋ Yɩɩl-sɩmɩŋ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (sil)", () => {
		const samples = [
			"Solomoŋ Yɩɩl-sɩmɩŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (sil)", () => {
		assert.equal(p.parse("Jɛrɩmaaya 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (sil)", () => {
		const samples = [
			"Jɛrɩmaaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (sil)", () => {
		assert.equal(p.parse("Ɛzɩkɩɛl 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (sil)", () => {
		const samples = [
			"Ɛzɩkɩɛl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (sil)", () => {
		assert.equal(p.parse("Danɩɛl 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (sil)", () => {
		const samples = [
			"Danɩɛl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (sil)", () => {
		assert.equal(p.parse("Hosia 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (sil)", () => {
		const samples = [
			"Hosia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (sil)", () => {
		assert.equal(p.parse("Jowɛl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (sil)", () => {
		const samples = [
			"Jowɛl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (sil)", () => {
		assert.equal(p.parse("Amɔs 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (sil)", () => {
		const samples = [
			"Amɔs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (sil)", () => {
		assert.equal(p.parse("Obadaaya 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (sil)", () => {
		const samples = [
			"Obadaaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (sil)", () => {
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (sil)", () => {
		const samples = [
			"Jona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (sil)", () => {
		assert.equal(p.parse("Mɩka 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (sil)", () => {
		const samples = [
			"Mɩka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (sil)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (sil)", () => {
		const samples = [
			"Nahum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (sil)", () => {
		assert.equal(p.parse("Habaku 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (sil)", () => {
		const samples = [
			"Habaku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (sil)", () => {
		assert.equal(p.parse("Zefanaaya 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (sil)", () => {
		const samples = [
			"Zefanaaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (sil)", () => {
		assert.equal(p.parse("Hagaɩ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (sil)", () => {
		const samples = [
			"Hagaɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (sil)", () => {
		assert.equal(p.parse("Zɛkarɩya 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (sil)", () => {
		const samples = [
			"Zɛkarɩya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (sil)", () => {
		assert.equal(p.parse("Malakaɩ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (sil)", () => {
		const samples = [
			"Malakaɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (sil)", () => {
		assert.equal(p.parse("Matiu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (sil)", () => {
		const samples = [
			"Matiu 1:1",
			"Mat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (sil)", () => {
		assert.equal(p.parse("Maak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (sil)", () => {
		const samples = [
			"Maak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (sil)", () => {
		assert.equal(p.parse("Luuk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (sil)", () => {
		const samples = [
			"Luuk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (sil)", () => {
		assert.equal(p.parse("1 Jɔɔŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jɔɔŋ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (sil)", () => {
		const samples = [
			"1 Jɔɔŋ 1:1",
			"1. Jɔɔŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (sil)", () => {
		assert.equal(p.parse("2 Jɔɔŋ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jɔɔŋ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (sil)", () => {
		const samples = [
			"2 Jɔɔŋ 1:1",
			"2. Jɔɔŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (sil)", () => {
		assert.equal(p.parse("3 Jɔɔŋ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jɔɔŋ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (sil)", () => {
		const samples = [
			"3 Jɔɔŋ 1:1",
			"3. Jɔɔŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (sil)", () => {
		assert.equal(p.parse("Jɔɔŋ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (sil)", () => {
		const samples = [
			"Jɔɔŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (sil)", () => {
		assert.equal(p.parse("Yesu nanz. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tɩntɩŋŋaa 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (sil)", () => {
		const samples = [
			"Yesu nanz. 1:1",
			"Tɩntɩŋŋaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (sil)", () => {
		assert.equal(p.parse("Rom Tɩŋŋaa 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (sil)", () => {
		const samples = [
			"Rom Tɩŋŋaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (sil)", () => {
		assert.equal(p.parse("1 Kɔrɩntɩ Nɩaa 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kɔr. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔrɩntɩ Nɩaa 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔr. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (sil)", () => {
		const samples = [
			"1 Kɔrɩntɩ Nɩaa 1:1",
			"1 Kɔr. 1:1",
			"1. Kɔrɩntɩ Nɩaa 1:1",
			"1. Kɔr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (sil)", () => {
		assert.equal(p.parse("2 Kɔrɩntɩ Nɩaa 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔrɩntɩ Nɩaa 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (sil)", () => {
		const samples = [
			"2 Kɔrɩntɩ Nɩaa 1:1",
			"2. Kɔrɩntɩ Nɩaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (sil)", () => {
		assert.equal(p.parse("Koloosi Nɩaa 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (sil)", () => {
		const samples = [
			"Koloosi Nɩaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (sil)", () => {
		assert.equal(p.parse("Galiisia Nɩaa 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (sil)", () => {
		const samples = [
			"Galiisia Nɩaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (sil)", () => {
		assert.equal(p.parse("Ɛfɛsɩs Nɩaa 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (sil)", () => {
		const samples = [
			"Ɛfɛsɩs Nɩaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (sil)", () => {
		assert.equal(p.parse("Fɩlɩpa Nɩaa 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (sil)", () => {
		const samples = [
			"Fɩlɩpa Nɩaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (sil)", () => {
		assert.equal(p.parse("1 Tɛsalonaaka Nɩaa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsalonaaka Nɩaa 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (sil)", () => {
		const samples = [
			"1 Tɛsalonaaka Nɩaa 1:1",
			"1. Tɛsalonaaka Nɩaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (sil)", () => {
		assert.equal(p.parse("2 Tɛsalonaaka Nɩaa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsalonaaka Nɩaa 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (sil)", () => {
		const samples = [
			"2 Tɛsalonaaka Nɩaa 1:1",
			"2. Tɛsalonaaka Nɩaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (sil)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (sil)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1. Timoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (sil)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (sil)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2. Timoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (sil)", () => {
		assert.equal(p.parse("Taatɩs 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (sil)", () => {
		const samples = [
			"Taatɩs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (sil)", () => {
		assert.equal(p.parse("Fɩlɩmɔŋ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (sil)", () => {
		const samples = [
			"Fɩlɩmɔŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (sil)", () => {
		assert.equal(p.parse("Hiburu Tɩŋŋaa 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (sil)", () => {
		const samples = [
			"Hiburu Tɩŋŋaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (sil)", () => {
		assert.equal(p.parse("Jeems 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (sil)", () => {
		const samples = [
			"Jeems 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (sil)", () => {
		assert.equal(p.parse("1 Pɩɩta 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pɩɩta 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (sil)", () => {
		const samples = [
			"1 Pɩɩta 1:1",
			"1. Pɩɩta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (sil)", () => {
		assert.equal(p.parse("2 Pɩɩta 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pɩɩta 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (sil)", () => {
		const samples = [
			"2 Pɩɩta 1:1",
			"2. Pɩɩta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (sil)", () => {
		assert.equal(p.parse("Juud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (sil)", () => {
		const samples = [
			"Juud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (sil)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (sil)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jɔɔŋ - 3 Jɔɔŋ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jɔɔŋ – 3 Jɔɔŋ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jɔɔŋ — 3 Jɔɔŋ").osis(), "1John.1-3John.1");
	});
});
