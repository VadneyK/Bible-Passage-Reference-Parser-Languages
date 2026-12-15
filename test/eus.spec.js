import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/eus.js";

describe("Localized book Gen (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (eus)", () => {
		assert.equal(p.parse("Hasiera 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Jenesa 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (eus)", () => {
		const samples = [
			"Hasiera 1:1",
			"Jenesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (eus)", () => {
		assert.equal(p.parse("Ecsodoa 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Irteera 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (eus)", () => {
		const samples = [
			"Ecsodoa 1:1",
			"Irteera 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (eus)", () => {
		assert.equal(p.parse("Lebitarrena 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lebiticoa 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (eus)", () => {
		const samples = [
			"Lebitarrena 1:1",
			"Lebiticoa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (eus)", () => {
		assert.equal(p.parse("Zenbakiak 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nombreac 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (eus)", () => {
		const samples = [
			"Zenbakiak 1:1",
			"Nombreac 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (eus)", () => {
		assert.equal(p.parse("Ben Sirak 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (eus)", () => {
		const samples = [
			"Ben Sirak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (eus)", () => {
		assert.equal(p.parse("Jakinduria 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (eus)", () => {
		const samples = [
			"Jakinduria 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (eus)", () => {
		assert.equal(p.parse("Jeremias Profetaren Deithoreac 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Negar Kantak 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (eus)", () => {
		const samples = [
			"Jeremias Profetaren Deithoreac 1:1",
			"Negar Kantak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (eus)", () => {
		assert.equal(p.parse("Jeremiasen Gt. 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (eus)", () => {
		const samples = [
			"Jeremiasen Gt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (eus)", () => {
		assert.equal(p.parse("Apokalipsia 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (eus)", () => {
		const samples = [
			"Apokalipsia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (eus)", () => {
		assert.equal(p.parse("Deuteronomioa 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Duteronoma 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (eus)", () => {
		const samples = [
			"Deuteronomioa 1:1",
			"Duteronoma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (eus)", () => {
		assert.equal(p.parse("Josue 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (eus)", () => {
		const samples = [
			"Josue 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (eus)", () => {
		assert.equal(p.parse("Epaileak 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Juieac 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (eus)", () => {
		const samples = [
			"Epaileak 1:1",
			"Juieac 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (eus)", () => {
		assert.equal(p.parse("Erruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (eus)", () => {
		const samples = [
			"Erruth 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (eus)", () => {
		assert.equal(p.parse("Isaiasen Profecia 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isaias 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (eus)", () => {
		const samples = [
			"Isaiasen Profecia 1:1",
			"Isaias 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (eus)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (eus)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1. Samuel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (eus)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (eus)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2. Samuel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (eus)", () => {
		assert.equal(p.parse("1 Erregeak 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Erregeak 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (eus)", () => {
		const samples = [
			"1 Erregeak 1:1",
			"1. Erregeak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (eus)", () => {
		assert.equal(p.parse("2 Erregeak 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Erregeak 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (eus)", () => {
		const samples = [
			"2 Erregeak 1:1",
			"2. Erregeak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (eus)", () => {
		assert.equal(p.parse("1 Paralipomenac 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kronikak 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Paralipomenac 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kronikak 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (eus)", () => {
		const samples = [
			"1 Paralipomenac 1:1",
			"1 Kronikak 1:1",
			"1. Paralipomenac 1:1",
			"1. Kronikak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (eus)", () => {
		assert.equal(p.parse("2 Paralipomenac 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kronikak 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Paralipomenac 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kronikak 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (eus)", () => {
		const samples = [
			"2 Paralipomenac 1:1",
			"2 Kronikak 1:1",
			"2. Paralipomenac 1:1",
			"2. Kronikak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (eus)", () => {
		assert.equal(p.parse("Esdras 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (eus)", () => {
		const samples = [
			"Esdras 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (eus)", () => {
		assert.equal(p.parse("Nehemias 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (eus)", () => {
		const samples = [
			"Nehemias 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (eus)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (eus)", () => {
		const samples = [
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (eus)", () => {
		assert.equal(p.parse("Psalmoac 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salmoak 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salmoa 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmoa 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (eus)", () => {
		const samples = [
			"Psalmoac 1:1",
			"Salmoak 1:1",
			"Salmoa 1:1",
			"Psalmoa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (eus)", () => {
		assert.equal(p.parse("Esaera Zaharrak 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Erran-çaharrac 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (eus)", () => {
		const samples = [
			"Esaera Zaharrak 1:1",
			"Erran-çaharrac 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (eus)", () => {
		assert.equal(p.parse("Eclesiastesa 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kohelet 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (eus)", () => {
		const samples = [
			"Eclesiastesa 1:1",
			"Kohelet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (eus)", () => {
		assert.equal(p.parse("Salomonen Cantiquetaco Cantica 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Kantarik Ederrena 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (eus)", () => {
		const samples = [
			"Salomonen Cantiquetaco Cantica 1:1",
			"Kantarik Ederrena 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (eus)", () => {
		assert.equal(p.parse("Jeremiasen Profecia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremias 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (eus)", () => {
		const samples = [
			"Jeremiasen Profecia 1:1",
			"Jeremias 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (eus)", () => {
		assert.equal(p.parse("Ecequielen Profecia 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezekiel 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (eus)", () => {
		const samples = [
			"Ecequielen Profecia 1:1",
			"Ezekiel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (eus)", () => {
		assert.equal(p.parse("Oseeren Profecia 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Oseas 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (eus)", () => {
		const samples = [
			"Oseeren Profecia 1:1",
			"Oseas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (eus)", () => {
		assert.equal(p.parse("Joelen Profecia 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (eus)", () => {
		const samples = [
			"Joelen Profecia 1:1",
			"Joel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (eus)", () => {
		assert.equal(p.parse("Amosen Profecia 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (eus)", () => {
		const samples = [
			"Amosen Profecia 1:1",
			"Amos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (eus)", () => {
		assert.equal(p.parse("Abdiasen Profecia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abdias 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (eus)", () => {
		const samples = [
			"Abdiasen Profecia 1:1",
			"Abdias 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (eus)", () => {
		assert.equal(p.parse("Jonasen Profecia 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonas 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (eus)", () => {
		const samples = [
			"Jonasen Profecia 1:1",
			"Jonas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (eus)", () => {
		assert.equal(p.parse("Miqueasen Profecia 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mikeas 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (eus)", () => {
		const samples = [
			"Miqueasen Profecia 1:1",
			"Mikeas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (eus)", () => {
		assert.equal(p.parse("Nahumen Profecia 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (eus)", () => {
		const samples = [
			"Nahumen Profecia 1:1",
			"Nahum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (eus)", () => {
		assert.equal(p.parse("Habacuquen Profecia 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (eus)", () => {
		const samples = [
			"Habacuquen Profecia 1:1",
			"Habakuk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (eus)", () => {
		assert.equal(p.parse("Sophoniasen Profecia 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofonias 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (eus)", () => {
		const samples = [
			"Sophoniasen Profecia 1:1",
			"Sofonias 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (eus)", () => {
		assert.equal(p.parse("Agjeoren Profecia 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ageo 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (eus)", () => {
		const samples = [
			"Agjeoren Profecia 1:1",
			"Ageo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (eus)", () => {
		assert.equal(p.parse("Çacariasen Profecia 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zakarias 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (eus)", () => {
		const samples = [
			"Çacariasen Profecia 1:1",
			"Zakarias 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (eus)", () => {
		assert.equal(p.parse("Malaquiasen Profecia 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malakias 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (eus)", () => {
		const samples = [
			"Malaquiasen Profecia 1:1",
			"Malakias 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (eus)", () => {
		assert.equal(p.parse("Mateo 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (eus)", () => {
		const samples = [
			"Mateo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (eus)", () => {
		assert.equal(p.parse("Markos 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (eus)", () => {
		const samples = [
			"Markos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (eus)", () => {
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (eus)", () => {
		const samples = [
			"Lukas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (eus)", () => {
		assert.equal(p.parse("1 Joan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (eus)", () => {
		const samples = [
			"1 Joan 1:1",
			"1. Joan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (eus)", () => {
		assert.equal(p.parse("2 Joan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (eus)", () => {
		const samples = [
			"2 Joan 1:1",
			"2. Joan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (eus)", () => {
		assert.equal(p.parse("3 Joan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Joan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (eus)", () => {
		const samples = [
			"3 Joan 1:1",
			"3. Joan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (eus)", () => {
		assert.equal(p.parse("Joan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (eus)", () => {
		const samples = [
			"Joan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (eus)", () => {
		assert.equal(p.parse("Eginak 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (eus)", () => {
		const samples = [
			"Eginak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (eus)", () => {
		assert.equal(p.parse("Erromatarrei 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (eus)", () => {
		const samples = [
			"Erromatarrei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (eus)", () => {
		assert.equal(p.parse("1 Korintoarrei 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintoarrei 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (eus)", () => {
		const samples = [
			"1 Korintoarrei 1:1",
			"1. Korintoarrei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (eus)", () => {
		assert.equal(p.parse("2 Korintoarrei 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintoarrei 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (eus)", () => {
		const samples = [
			"2 Korintoarrei 1:1",
			"2. Korintoarrei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (eus)", () => {
		assert.equal(p.parse("Kolosarrei 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (eus)", () => {
		const samples = [
			"Kolosarrei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (eus)", () => {
		assert.equal(p.parse("Galaziarrei 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (eus)", () => {
		const samples = [
			"Galaziarrei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (eus)", () => {
		assert.equal(p.parse("Efesoarrei 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (eus)", () => {
		const samples = [
			"Efesoarrei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (eus)", () => {
		assert.equal(p.parse("Filipoarrei 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (eus)", () => {
		const samples = [
			"Filipoarrei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (eus)", () => {
		assert.equal(p.parse("1 Tesalonikarrei 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonikarrei 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (eus)", () => {
		const samples = [
			"1 Tesalonikarrei 1:1",
			"1. Tesalonikarrei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (eus)", () => {
		assert.equal(p.parse("2 Tesalonikarrei 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonikarrei 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (eus)", () => {
		const samples = [
			"2 Tesalonikarrei 1:1",
			"2. Tesalonikarrei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (eus)", () => {
		assert.equal(p.parse("1 Timoteori 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteori 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (eus)", () => {
		const samples = [
			"1 Timoteori 1:1",
			"1. Timoteori 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (eus)", () => {
		assert.equal(p.parse("2 Timoteori 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteori 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (eus)", () => {
		const samples = [
			"2 Timoteori 1:1",
			"2. Timoteori 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (eus)", () => {
		assert.equal(p.parse("Titori 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (eus)", () => {
		const samples = [
			"Titori 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (eus)", () => {
		assert.equal(p.parse("Filemoni 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (eus)", () => {
		const samples = [
			"Filemoni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (eus)", () => {
		assert.equal(p.parse("Hebrearrei 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (eus)", () => {
		const samples = [
			"Hebrearrei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (eus)", () => {
		assert.equal(p.parse("Santiago 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (eus)", () => {
		const samples = [
			"Santiago 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (eus)", () => {
		assert.equal(p.parse("1 Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pedro 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (eus)", () => {
		const samples = [
			"1 Pedro 1:1",
			"1. Pedro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (eus)", () => {
		assert.equal(p.parse("2 Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pedro 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (eus)", () => {
		const samples = [
			"2 Pedro 1:1",
			"2. Pedro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (eus)", () => {
		assert.equal(p.parse("Judas 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (eus)", () => {
		const samples = [
			"Judas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (eus)", () => {
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (eus)", () => {
		const samples = [
			"Tobit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (eus)", () => {
		assert.equal(p.parse("Judit 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (eus)", () => {
		const samples = [
			"Judit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (eus)", () => {
		assert.equal(p.parse("Baruk 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (eus)", () => {
		const samples = [
			"Baruk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (eus)", () => {
		assert.equal(p.parse("1 Makabearrak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makabearrak 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (eus)", () => {
		const samples = [
			"1 Makabearrak 1:1",
			"1. Makabearrak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (eus)", () => {
		assert.equal(p.parse("2 Makabearrak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makabearrak 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (eus)", () => {
		const samples = [
			"2 Makabearrak 1:1",
			"2. Makabearrak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (eus)", () => {
		assert.equal(p.parse("Danielen Profecia 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (eus)", () => {
		const samples = [
			"Danielen Profecia 1:1",
			"Daniel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (eus)", () => {
		assert.equal(p.parse("Ester Gr. 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (eus)", () => {
		const samples = [
			"Ester Gr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (eus)", () => {
		assert.equal(p.parse("Esther 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (eus)", () => {
		const samples = [
			"Esther 1:1",
			"Ester 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam,1Kgs (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam,1Kgs (eus)", () => {
		assert.equal(p.parse("1 Erregueac 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Erregueac 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam,1Kgs (eus)", () => {
		const samples = [
			"1 Erregueac 1:1",
			"1. Erregueac 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam,2Kgs (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam,2Kgs (eus)", () => {
		assert.equal(p.parse("2 Erregueac 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Erregueac 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam,2Kgs (eus)", () => {
		const samples = [
			"2 Erregueac 1:1",
			"2. Erregueac 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (eus)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Joan - 3 Joan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Joan – 3 Joan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Joan — 3 Joan").osis(), "1John.1-3John.1");
	});
});
describe("Custom tests (eus)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle custom tests", () => {
		assert.equal(p.parse("23. salmoa").osis(), "Ps.23");
		assert.deepEqual(p.parse("23. salmoa").osis_and_indices().map((found) => found.indices), [[0,10]]);
		assert.equal(p.parse("23. psalmoa").osis(), "Ps.23");
		assert.deepEqual(p.parse("23. psalmoa").osis_and_indices().map((found) => found.indices), [[0,11]]);
	});
});
