import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ven.js";

describe("Localized book Gen (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ven)", () => {
		assert.equal(p.parse("Genesi 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ven)", () => {
		const samples = [
			"Genesi 1:1",
			"Gen. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ven)", () => {
		assert.equal(p.parse("Ekisoda 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ek. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ven)", () => {
		const samples = [
			"Ekisoda 1:1",
			"Ek. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ven)", () => {
		assert.equal(p.parse("Livitiko 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Liv. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ven)", () => {
		const samples = [
			"Livitiko 1:1",
			"Liv. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ven)", () => {
		assert.equal(p.parse("Numeri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ven)", () => {
		const samples = [
			"Numeri 1:1",
			"Num. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ven)", () => {
		assert.equal(p.parse("Zwililo 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ven)", () => {
		const samples = [
			"Zwililo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ven)", () => {
		assert.equal(p.parse("Nzumbululo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Nzumb. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ven)", () => {
		const samples = [
			"Nzumbululo 1:1",
			"Nzumb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ven)", () => {
		assert.equal(p.parse("Dotoronomio 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dot. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ven)", () => {
		const samples = [
			"Dotoronomio 1:1",
			"Dot. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ven)", () => {
		assert.equal(p.parse("Joshua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ven)", () => {
		const samples = [
			"Joshua 1:1",
			"Josh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ven)", () => {
		assert.equal(p.parse("Vharangaphanḓa 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Rangap. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ven)", () => {
		const samples = [
			"Vharangaphanḓa 1:1",
			"Rangap. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ven)", () => {
		assert.equal(p.parse("Rute 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ven)", () => {
		const samples = [
			"Rute 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ven)", () => {
		assert.equal(p.parse("Yesaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yes. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ven)", () => {
		const samples = [
			"Yesaya 1:1",
			"Yes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ven)", () => {
		assert.equal(p.parse("1 Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ven)", () => {
		const samples = [
			"1 Samuele 1:1",
			"1 Sam. 1:1",
			"1. Samuele 1:1",
			"1. Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ven)", () => {
		assert.equal(p.parse("2 Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ven)", () => {
		const samples = [
			"2 Samuele 1:1",
			"2 Sam. 1:1",
			"2. Samuele 1:1",
			"2. Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ven)", () => {
		assert.equal(p.parse("1 Mahosi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Mah. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Mahosi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Mah. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ven)", () => {
		const samples = [
			"1 Mahosi 1:1",
			"1 Mah. 1:1",
			"1. Mahosi 1:1",
			"1. Mah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ven)", () => {
		assert.equal(p.parse("2 Mahosi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Mah. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Mahosi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Mah. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ven)", () => {
		const samples = [
			"2 Mahosi 1:1",
			"2 Mah. 1:1",
			"2. Mahosi 1:1",
			"2. Mah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ven)", () => {
		assert.equal(p.parse("1 Koronika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Koron. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Koronika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Koron. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ven)", () => {
		const samples = [
			"1 Koronika 1:1",
			"1 Koron. 1:1",
			"1. Koronika 1:1",
			"1. Koron. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ven)", () => {
		assert.equal(p.parse("2 Koronika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Koron. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Koronika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Koron. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ven)", () => {
		const samples = [
			"2 Koronika 1:1",
			"2 Koron. 1:1",
			"2. Koronika 1:1",
			"2. Koron. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ven)", () => {
		assert.equal(p.parse("Esra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ven)", () => {
		const samples = [
			"Esra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ven)", () => {
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ven)", () => {
		const samples = [
			"Nehemia 1:1",
			"Neh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ven)", () => {
		assert.equal(p.parse("Estere 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ven)", () => {
		const samples = [
			"Estere 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ven)", () => {
		assert.equal(p.parse("Jobo 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ven)", () => {
		const samples = [
			"Jobo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ven)", () => {
		assert.equal(p.parse("Dziphisalema 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ven)", () => {
		const samples = [
			"Dziphisalema 1:1",
			"Ps. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ven)", () => {
		assert.equal(p.parse("Mirero 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Mir. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ven)", () => {
		const samples = [
			"Mirero 1:1",
			"Mir. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ven)", () => {
		assert.equal(p.parse("Mufunzi 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ven)", () => {
		const samples = [
			"Mufunzi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ven)", () => {
		assert.equal(p.parse("Luimboimbo 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Luimbo. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ven)", () => {
		const samples = [
			"Luimboimbo 1:1",
			"Luimbo. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ven)", () => {
		assert.equal(p.parse("Jeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ven)", () => {
		const samples = [
			"Jeremia 1:1",
			"Jer. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ven)", () => {
		assert.equal(p.parse("Esekiele 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Esek. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ven)", () => {
		const samples = [
			"Esekiele 1:1",
			"Esek. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ven)", () => {
		assert.equal(p.parse("Daniele 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ven)", () => {
		const samples = [
			"Daniele 1:1",
			"Dan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ven)", () => {
		assert.equal(p.parse("Hosia 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ven)", () => {
		const samples = [
			"Hosia 1:1",
			"Hos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ven)", () => {
		assert.equal(p.parse("Juele 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ven)", () => {
		const samples = [
			"Juele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ven)", () => {
		assert.equal(p.parse("Amusi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ven)", () => {
		const samples = [
			"Amusi 1:1",
			"Am. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ven)", () => {
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ven)", () => {
		const samples = [
			"Obadia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ven)", () => {
		assert.equal(p.parse("Jonasi 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ven)", () => {
		const samples = [
			"Jonasi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ven)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ven)", () => {
		const samples = [
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ven)", () => {
		assert.equal(p.parse("Nahumi 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ven)", () => {
		const samples = [
			"Nahumi 1:1",
			"Nah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ven)", () => {
		assert.equal(p.parse("Habakuku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ven)", () => {
		const samples = [
			"Habakuku 1:1",
			"Hab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ven)", () => {
		assert.equal(p.parse("Tsefania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Tsef. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ven)", () => {
		const samples = [
			"Tsefania 1:1",
			"Tsef. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ven)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ven)", () => {
		const samples = [
			"Hagai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ven)", () => {
		assert.equal(p.parse("Zakaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ven)", () => {
		const samples = [
			"Zakaria 1:1",
			"Zak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ven)", () => {
		assert.equal(p.parse("Malakia 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ven)", () => {
		const samples = [
			"Malakia 1:1",
			"Mal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ven)", () => {
		assert.equal(p.parse("Matiosi 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ven)", () => {
		const samples = [
			"Matiosi 1:1",
			"Mat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ven)", () => {
		assert.equal(p.parse("Markosi 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ven)", () => {
		const samples = [
			"Markosi 1:1",
			"Mar. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ven)", () => {
		assert.equal(p.parse("Lukasi 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ven)", () => {
		const samples = [
			"Lukasi 1:1",
			"Luk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ven)", () => {
		assert.equal(p.parse("1 Johanisi 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Joh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johanisi 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joh. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ven)", () => {
		const samples = [
			"1 Johanisi 1:1",
			"1 Joh. 1:1",
			"1. Johanisi 1:1",
			"1. Joh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ven)", () => {
		assert.equal(p.parse("2 Johanisi 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Joh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johanisi 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joh. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ven)", () => {
		const samples = [
			"2 Johanisi 1:1",
			"2 Joh. 1:1",
			"2. Johanisi 1:1",
			"2. Joh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ven)", () => {
		assert.equal(p.parse("3 Johanisi 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Joh. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Johanisi 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Joh. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ven)", () => {
		const samples = [
			"3 Johanisi 1:1",
			"3 Joh. 1:1",
			"3. Johanisi 1:1",
			"3. Joh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ven)", () => {
		assert.equal(p.parse("Johanisi 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joh. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ven)", () => {
		const samples = [
			"Johanisi 1:1",
			"Joh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ven)", () => {
		assert.equal(p.parse("Mishumo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mish. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ven)", () => {
		const samples = [
			"Mishumo 1:1",
			"Mish. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ven)", () => {
		assert.equal(p.parse("Vharoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ven)", () => {
		const samples = [
			"Vharoma 1:1",
			"Rom. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ven)", () => {
		assert.equal(p.parse("1 Vhakorinta 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korint. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Vhakorinta 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korint. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ven)", () => {
		const samples = [
			"1 Vhakorinta 1:1",
			"1 Korint. 1:1",
			"1. Vhakorinta 1:1",
			"1. Korint. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ven)", () => {
		assert.equal(p.parse("2 Vhakorinta 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korint. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Vhakorinta 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korint. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ven)", () => {
		const samples = [
			"2 Vhakorinta 1:1",
			"2 Korint. 1:1",
			"2. Vhakorinta 1:1",
			"2. Korint. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ven)", () => {
		assert.equal(p.parse("Vhakolosa 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ven)", () => {
		const samples = [
			"Vhakolosa 1:1",
			"Kol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ven)", () => {
		assert.equal(p.parse("Vhagalata 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ven)", () => {
		const samples = [
			"Vhagalata 1:1",
			"Gal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ven)", () => {
		assert.equal(p.parse("Vhaefesa 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ven)", () => {
		const samples = [
			"Vhaefesa 1:1",
			"Ef. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ven)", () => {
		assert.equal(p.parse("Vhafilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ven)", () => {
		const samples = [
			"Vhafilipi 1:1",
			"Filip. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ven)", () => {
		assert.equal(p.parse("1 Vhathesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Vhathesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thes. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ven)", () => {
		const samples = [
			"1 Vhathesalonika 1:1",
			"1 Thes. 1:1",
			"1. Vhathesalonika 1:1",
			"1. Thes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ven)", () => {
		assert.equal(p.parse("2 Vhathesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Vhathesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thes. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ven)", () => {
		const samples = [
			"2 Vhathesalonika 1:1",
			"2 Thes. 1:1",
			"2. Vhathesalonika 1:1",
			"2. Thes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ven)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ven)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1 Tim. 1:1",
			"1. Timoti 1:1",
			"1. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ven)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ven)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2 Tim. 1:1",
			"2. Timoti 1:1",
			"2. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ven)", () => {
		assert.equal(p.parse("Titosi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ven)", () => {
		const samples = [
			"Titosi 1:1",
			"Tit. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ven)", () => {
		assert.equal(p.parse("Filimoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filim. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ven)", () => {
		const samples = [
			"Filimoni 1:1",
			"Filim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ven)", () => {
		assert.equal(p.parse("Vhaheberu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ven)", () => {
		const samples = [
			"Vhaheberu 1:1",
			"Heb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ven)", () => {
		assert.equal(p.parse("Jakopo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ven)", () => {
		const samples = [
			"Jakopo 1:1",
			"Jak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ven)", () => {
		assert.equal(p.parse("1 Pitrosi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pit. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pitrosi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pit. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ven)", () => {
		const samples = [
			"1 Pitrosi 1:1",
			"1 Pit. 1:1",
			"1. Pitrosi 1:1",
			"1. Pit. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ven)", () => {
		assert.equal(p.parse("2 Pitrosi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pit. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pitrosi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pit. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ven)", () => {
		const samples = [
			"2 Pitrosi 1:1",
			"2 Pit. 1:1",
			"2. Pitrosi 1:1",
			"2. Pit. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ven)", () => {
		assert.equal(p.parse("Judasi 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ven)", () => {
		const samples = [
			"Judasi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ven)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ven)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johanisi - 3 Johanisi").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johanisi – 3 Johanisi").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johanisi — 3 Johanisi").osis(), "1John.1-3John.1");
	});
});
