import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/igl.js";

describe("Localized book Gen (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (igl)", () => {
		assert.equal(p.parse("Abakwane̩ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (igl)", () => {
		const samples = [
			"Abakwane̩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (igl)", () => {
		assert.equal(p.parse("Akwodufu 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Akwo 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (igl)", () => {
		const samples = [
			"Akwodufu 1:1",
			"Akwo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (igl)", () => {
		assert.equal(p.parse("Abo Lifai 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lif 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (igl)", () => {
		const samples = [
			"Abo Lifai 1:1",
			"Lif 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (igl)", () => {
		assert.equal(p.parse("Ekaluka 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Eka 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (igl)", () => {
		const samples = [
			"Ekaluka 1:1",
			"Eka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (igl)", () => {
		assert.equal(p.parse("Edinaku 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Edi 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (igl)", () => {
		const samples = [
			"Edinaku 1:1",
			"Edi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (igl)", () => {
		assert.equal(p.parse("O̩la E̩bite 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("E̩bi 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (igl)", () => {
		const samples = [
			"O̩la E̩bite 1:1",
			"E̩bi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (igl)", () => {
		assert.equal(p.parse("O̩lo̩da Eduwa Onukeji 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("O̩lo̩ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (igl)", () => {
		const samples = [
			"O̩lo̩da Eduwa Onukeji 1:1",
			"O̩lo̩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (igl)", () => {
		assert.equal(p.parse("Jo̩shua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jo̩s 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (igl)", () => {
		const samples = [
			"Jo̩shua 1:1",
			"Jo̩s 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (igl)", () => {
		assert.equal(p.parse("Amakajo̩ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (igl)", () => {
		const samples = [
			"Amakajo̩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (igl)", () => {
		assert.equal(p.parse("Rutu 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (igl)", () => {
		const samples = [
			"Rutu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (igl)", () => {
		assert.equal(p.parse("Aizaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Aiz 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (igl)", () => {
		const samples = [
			"Aizaya 1:1",
			"Aiz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (igl)", () => {
		assert.equal(p.parse("1 Samiue̩l 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samiue̩l 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (igl)", () => {
		const samples = [
			"1 Samiue̩l 1:1",
			"1 Sam 1:1",
			"1. Samiue̩l 1:1",
			"1. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (igl)", () => {
		assert.equal(p.parse("2 Samiue̩l 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samiue̩l 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (igl)", () => {
		const samples = [
			"2 Samiue̩l 1:1",
			"2 Sam 1:1",
			"2. Samiue̩l 1:1",
			"2. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (igl)", () => {
		assert.equal(p.parse("1 Amonu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Amo 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Amonu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Amo 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (igl)", () => {
		const samples = [
			"1 Amonu 1:1",
			"1 Amo 1:1",
			"1. Amonu 1:1",
			"1. Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (igl)", () => {
		assert.equal(p.parse("2 Amonu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Am 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Amonu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Am 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (igl)", () => {
		const samples = [
			"2 Amonu 1:1",
			"2 Am 1:1",
			"2. Amonu 1:1",
			"2. Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (igl)", () => {
		assert.equal(p.parse("1 Iko Iko E̩wñ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Iko 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Iko Iko E̩wñ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Iko 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (igl)", () => {
		const samples = [
			"1 Iko Iko E̩wñ 1:1",
			"1 Iko 1:1",
			"1. Iko Iko E̩wñ 1:1",
			"1. Iko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (igl)", () => {
		assert.equal(p.parse("2 Iko Iko E̩wn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Iko 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Iko Iko E̩wn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Iko 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (igl)", () => {
		const samples = [
			"2 Iko Iko E̩wn 1:1",
			"2 Iko 1:1",
			"2. Iko Iko E̩wn 1:1",
			"2. Iko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (igl)", () => {
		assert.equal(p.parse("E̩zra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (igl)", () => {
		const samples = [
			"E̩zra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (igl)", () => {
		assert.equal(p.parse("Nihe̩maya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nih 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (igl)", () => {
		const samples = [
			"Nihe̩maya 1:1",
			"Nih 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (igl)", () => {
		assert.equal(p.parse("E̩sta 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (igl)", () => {
		const samples = [
			"E̩sta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (igl)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (igl)", () => {
		const samples = [
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (igl)", () => {
		assert.equal(p.parse("Eli Eko̩ DʼO̩jo̩ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Eli̩ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (igl)", () => {
		const samples = [
			"Eli Eko̩ DʼO̩jo̩ 1:1",
			"Eli̩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (igl)", () => {
		assert.equal(p.parse("Ita, Ita 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ita 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (igl)", () => {
		const samples = [
			"Ita, Ita 1:1",
			"Ita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (igl)", () => {
		assert.equal(p.parse("Ako̩la ñw Ujeju 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ako̩ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (igl)", () => {
		const samples = [
			"Ako̩la ñw Ujeju 1:1",
			"Ako̩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (igl)", () => {
		assert.equal(p.parse("Eli So̩lo̩mo̩n 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("So̩l 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (igl)", () => {
		const samples = [
			"Eli So̩lo̩mo̩n 1:1",
			"So̩l 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (igl)", () => {
		assert.equal(p.parse("Je̩re̩maya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Je̩r 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (igl)", () => {
		const samples = [
			"Je̩re̩maya 1:1",
			"Je̩r 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (igl)", () => {
		assert.equal(p.parse("Izikie̩l 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Izi 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (igl)", () => {
		const samples = [
			"Izikie̩l 1:1",
			"Izi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (igl)", () => {
		assert.equal(p.parse("Danie̩l 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (igl)", () => {
		const samples = [
			"Danie̩l 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (igl)", () => {
		assert.equal(p.parse("Hosiya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (igl)", () => {
		const samples = [
			"Hosiya 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (igl)", () => {
		assert.equal(p.parse("Joe̩l 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (igl)", () => {
		const samples = [
			"Joe̩l 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (igl)", () => {
		assert.equal(p.parse("Emo̩s 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (igl)", () => {
		const samples = [
			"Emo̩s 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (igl)", () => {
		assert.equal(p.parse("O̩badaya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("O̩ba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (igl)", () => {
		const samples = [
			"O̩badaya 1:1",
			"O̩ba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (igl)", () => {
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (igl)", () => {
		const samples = [
			"Jona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (igl)", () => {
		assert.equal(p.parse("Maika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mai 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (igl)", () => {
		const samples = [
			"Maika 1:1",
			"Mai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (igl)", () => {
		assert.equal(p.parse("Nehum 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (igl)", () => {
		const samples = [
			"Nehum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (igl)", () => {
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (igl)", () => {
		const samples = [
			"Habakuk 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (igl)", () => {
		assert.equal(p.parse("Ze̩fanaya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Ze̩f 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (igl)", () => {
		const samples = [
			"Ze̩fanaya 1:1",
			"Ze̩f 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (igl)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (igl)", () => {
		const samples = [
			"Hagai 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (igl)", () => {
		assert.equal(p.parse("Ze̩karaya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Ze̩k 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (igl)", () => {
		const samples = [
			"Ze̩karaya 1:1",
			"Ze̩k 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (igl)", () => {
		assert.equal(p.parse("Malakai 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (igl)", () => {
		const samples = [
			"Malakai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (igl)", () => {
		assert.equal(p.parse("Matiu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (igl)", () => {
		const samples = [
			"Matiu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (igl)", () => {
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (igl)", () => {
		const samples = [
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (igl)", () => {
		assert.equal(p.parse("Luku 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (igl)", () => {
		const samples = [
			"Luku 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (igl)", () => {
		assert.equal(p.parse("1 Jo̩n 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jo̩n 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (igl)", () => {
		const samples = [
			"1 Jo̩n 1:1",
			"1. Jo̩n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (igl)", () => {
		assert.equal(p.parse("2 Jo̩n 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jo̩n 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (igl)", () => {
		const samples = [
			"2 Jo̩n 1:1",
			"2. Jo̩n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (igl)", () => {
		assert.equal(p.parse("3 Jo̩n 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jo̩n 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (igl)", () => {
		const samples = [
			"3 Jo̩n 1:1",
			"3. Jo̩n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (igl)", () => {
		assert.equal(p.parse("Jo̩n 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (igl)", () => {
		const samples = [
			"Jo̩n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (igl)", () => {
		assert.equal(p.parse("E̩wñ kʼAme̩nukpuche̩ Che 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("E̩wñ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (igl)", () => {
		const samples = [
			"E̩wñ kʼAme̩nukpuche̩ Che 1:1",
			"E̩wñ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (igl)", () => {
		assert.equal(p.parse("Abo Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (igl)", () => {
		const samples = [
			"Abo Rom 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (igl)", () => {
		assert.equal(p.parse("1 Abo Ko̩rint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ko̩r 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Abo Ko̩rint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ko̩r 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (igl)", () => {
		const samples = [
			"1 Abo Ko̩rint 1:1",
			"1 Ko̩r 1:1",
			"1. Abo Ko̩rint 1:1",
			"1. Ko̩r 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (igl)", () => {
		assert.equal(p.parse("2 Abo Ko̩rint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ko̩r 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Abo Ko̩rint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ko̩r 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (igl)", () => {
		const samples = [
			"2 Abo Ko̩rint 1:1",
			"2 Ko̩r 1:1",
			"2. Abo Ko̩rint 1:1",
			"2. Ko̩r 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (igl)", () => {
		assert.equal(p.parse("Abo Ko̩lo̩se 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Ko̩l 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (igl)", () => {
		const samples = [
			"Abo Ko̩lo̩se 1:1",
			"Ko̩l 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (igl)", () => {
		assert.equal(p.parse("Abo Galatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (igl)", () => {
		const samples = [
			"Abo Galatia 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (igl)", () => {
		assert.equal(p.parse("Abo E̩fe̩sus 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("E̩f 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (igl)", () => {
		const samples = [
			"Abo E̩fe̩sus 1:1",
			"E̩f 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (igl)", () => {
		assert.equal(p.parse("Abo Filipai 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (igl)", () => {
		const samples = [
			"Abo Filipai 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (igl)", () => {
		assert.equal(p.parse("1 Te̩s 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Te̩s 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (igl)", () => {
		const samples = [
			"1 Te̩s 1:1",
			"1. Te̩s 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (igl)", () => {
		assert.equal(p.parse("2 Abo Te̩se̩lonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Te̩s 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Abo Te̩se̩lonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Te̩s 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (igl)", () => {
		const samples = [
			"2 Abo Te̩se̩lonaika 1:1",
			"2 Te̩s 1:1",
			"2. Abo Te̩se̩lonaika 1:1",
			"2. Te̩s 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (igl)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (igl)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1 Tim 1:1",
			"1. Timoti 1:1",
			"1. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (igl)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (igl)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2 Tim 1:1",
			"2. Timoti 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (igl)", () => {
		assert.equal(p.parse("Taito̩s 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tai 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (igl)", () => {
		const samples = [
			"Taito̩s 1:1",
			"Tai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (igl)", () => {
		assert.equal(p.parse("Filimo̩n 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fili 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (igl)", () => {
		const samples = [
			"Filimo̩n 1:1",
			"Fili 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (igl)", () => {
		assert.equal(p.parse("Abo Hibru 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hib 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (igl)", () => {
		const samples = [
			"Abo Hibru 1:1",
			"Hib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (igl)", () => {
		assert.equal(p.parse("Jeme̩s 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jem 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (igl)", () => {
		const samples = [
			"Jeme̩s 1:1",
			"Jem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (igl)", () => {
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (igl)", () => {
		const samples = [
			"1 Pita 1:1",
			"1. Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (igl)", () => {
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (igl)", () => {
		const samples = [
			"2 Pita 1:1",
			"2. Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (igl)", () => {
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (igl)", () => {
		const samples = [
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (igl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (igl)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jo̩n - 3 Jo̩n").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jo̩n – 3 Jo̩n").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jo̩n — 3 Jo̩n").osis(), "1John.1-3John.1");
	});
});
