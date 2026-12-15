import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/iqw.js";

describe("Localized book Gen (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (iqw)", () => {
		assert.equal(p.parse("Mbụlembu 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mbụ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (iqw)", () => {
		const samples = [
			"Mbụlembu 1:1",
			"Mbụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (iqw)", () => {
		assert.equal(p.parse("Awụfu 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Awụ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (iqw)", () => {
		const samples = [
			"Awụfu 1:1",
			"Awụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (iqw)", () => {
		assert.equal(p.parse("Livítikọsu 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Liv 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (iqw)", () => {
		const samples = [
			"Livítikọsu 1:1",
			"Liv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (iqw)", () => {
		assert.equal(p.parse("Ọ́gú 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (iqw)", () => {
		const samples = [
			"Ọ́gú 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (iqw)", () => {
		assert.equal(p.parse("Egvu-Aphụ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Aphụ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (iqw)", () => {
		const samples = [
			"Egvu-Aphụ 1:1",
			"Aphụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (iqw)", () => {
		assert.equal(p.parse("Àphụ̀ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Àph 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (iqw)", () => {
		const samples = [
			"Àphụ̀ 1:1",
			"Àph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (iqw)", () => {
		assert.equal(p.parse("Ditoronomi 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dit 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (iqw)", () => {
		const samples = [
			"Ditoronomi 1:1",
			"Dit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (iqw)", () => {
		assert.equal(p.parse("Jóshuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jós 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (iqw)", () => {
		const samples = [
			"Jóshuwa 1:1",
			"Jós 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (iqw)", () => {
		assert.equal(p.parse("Ndu Ikpe 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ikpe 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (iqw)", () => {
		const samples = [
			"Ndu Ikpe 1:1",
			"Ikpe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (iqw)", () => {
		assert.equal(p.parse("Rutu 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (iqw)", () => {
		const samples = [
			"Rutu 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (iqw)", () => {
		assert.equal(p.parse("Azáya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Azá 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (iqw)", () => {
		const samples = [
			"Azáya 1:1",
			"Azá 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (iqw)", () => {
		assert.equal(p.parse("1 Sámẹlu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sám 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sámẹlu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sám 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (iqw)", () => {
		const samples = [
			"1 Sámẹlu 1:1",
			"1 Sám 1:1",
			"1. Sámẹlu 1:1",
			"1. Sám 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (iqw)", () => {
		assert.equal(p.parse("2 Sámẹlu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sám 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sámẹlu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sám 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (iqw)", () => {
		const samples = [
			"2 Sámẹlu 1:1",
			"2 Sám 1:1",
			"2. Sámẹlu 1:1",
			"2. Sám 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (iqw)", () => {
		assert.equal(p.parse("1 Iphe e meru l'oge ndu Eze 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Iphe 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Iphe e meru l'oge ndu Eze 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Iphe 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (iqw)", () => {
		const samples = [
			"1 Iphe e meru l'oge ndu Eze 1:1",
			"1 Iphe 1:1",
			"1. Iphe e meru l'oge ndu Eze 1:1",
			"1. Iphe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (iqw)", () => {
		assert.equal(p.parse("2 Iphe e meru l'oge ndu Eze 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Iphe 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Iphe e meru l'oge ndu Eze 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Iphe 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (iqw)", () => {
		const samples = [
			"2 Iphe e meru l'oge ndu Eze 1:1",
			"2 Iphe 1:1",
			"2. Iphe e meru l'oge ndu Eze 1:1",
			"2. Iphe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (iqw)", () => {
		assert.equal(p.parse("1 Ndu Eze 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Eze 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Ndu Eze 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Eze 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (iqw)", () => {
		const samples = [
			"1 Ndu Eze 1:1",
			"1 Eze 1:1",
			"1. Ndu Eze 1:1",
			"1. Eze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (iqw)", () => {
		assert.equal(p.parse("2 Ndu Eze 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Eze 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Ndu Eze 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Eze 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (iqw)", () => {
		const samples = [
			"2 Ndu Eze 1:1",
			"2 Eze 1:1",
			"2. Ndu Eze 1:1",
			"2. Eze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (iqw)", () => {
		assert.equal(p.parse("Ẹ́zura 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ẹ́zu 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (iqw)", () => {
		const samples = [
			"Ẹ́zura 1:1",
			"Ẹ́zu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (iqw)", () => {
		assert.equal(p.parse("Nehemáya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (iqw)", () => {
		const samples = [
			"Nehemáya 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (iqw)", () => {
		assert.equal(p.parse("Ẹ́suta 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ẹ́su 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (iqw)", () => {
		const samples = [
			"Ẹ́suta 1:1",
			"Ẹ́su 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (iqw)", () => {
		assert.equal(p.parse("Jobu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (iqw)", () => {
		const samples = [
			"Jobu 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (iqw)", () => {
		assert.equal(p.parse("Ẹtu 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (iqw)", () => {
		const samples = [
			"Ẹtu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (iqw)", () => {
		assert.equal(p.parse("O-zi-iphe 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("O-zi 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (iqw)", () => {
		const samples = [
			"O-zi-iphe 1:1",
			"O-zi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (iqw)", () => {
		assert.equal(p.parse("Egvu Sólomọnu 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Sól 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (iqw)", () => {
		const samples = [
			"Egvu Sólomọnu 1:1",
			"Sól 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (iqw)", () => {
		assert.equal(p.parse("Egvu-Ọma 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Egvu 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (iqw)", () => {
		const samples = [
			"Egvu-Ọma 1:1",
			"Egvu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (iqw)", () => {
		assert.equal(p.parse("Jeremáya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (iqw)", () => {
		const samples = [
			"Jeremáya 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (iqw)", () => {
		assert.equal(p.parse("Ezekẹlu 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (iqw)", () => {
		const samples = [
			"Ezekẹlu 1:1",
			"Ezek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (iqw)", () => {
		assert.equal(p.parse("Dánẹlu 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dán 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (iqw)", () => {
		const samples = [
			"Dánẹlu 1:1",
			"Dán 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (iqw)", () => {
		assert.equal(p.parse("Hosáya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (iqw)", () => {
		const samples = [
			"Hosáya 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (iqw)", () => {
		assert.equal(p.parse("Jówẹlu 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jów 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (iqw)", () => {
		const samples = [
			"Jówẹlu 1:1",
			"Jów 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (iqw)", () => {
		assert.equal(p.parse("Émọsu 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Émọ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (iqw)", () => {
		const samples = [
			"Émọsu 1:1",
			"Émọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (iqw)", () => {
		assert.equal(p.parse("Obedáya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obe 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (iqw)", () => {
		const samples = [
			"Obedáya 1:1",
			"Obe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (iqw)", () => {
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (iqw)", () => {
		const samples = [
			"Jona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (iqw)", () => {
		assert.equal(p.parse("Mayịka 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("May 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (iqw)", () => {
		const samples = [
			"Mayịka 1:1",
			"May 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (iqw)", () => {
		assert.equal(p.parse("Náhumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Náh 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (iqw)", () => {
		const samples = [
			"Náhumu 1:1",
			"Náh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (iqw)", () => {
		assert.equal(p.parse("Habakuku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (iqw)", () => {
		const samples = [
			"Habakuku 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (iqw)", () => {
		assert.equal(p.parse("Zefanaya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (iqw)", () => {
		const samples = [
			"Zefanaya 1:1",
			"Zef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (iqw)", () => {
		assert.equal(p.parse("Hagayi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (iqw)", () => {
		const samples = [
			"Hagayi 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (iqw)", () => {
		assert.equal(p.parse("Zekaráya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zek 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (iqw)", () => {
		const samples = [
			"Zekaráya 1:1",
			"Zek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (iqw)", () => {
		assert.equal(p.parse("Malakayi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (iqw)", () => {
		const samples = [
			"Malakayi 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (iqw)", () => {
		assert.equal(p.parse("Mátiyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mát 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (iqw)", () => {
		const samples = [
			"Mátiyu 1:1",
			"Mát 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (iqw)", () => {
		assert.equal(p.parse("Maku 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (iqw)", () => {
		const samples = [
			"Maku 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (iqw)", () => {
		assert.equal(p.parse("Luku 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (iqw)", () => {
		const samples = [
			"Luku 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (iqw)", () => {
		assert.equal(p.parse("1 Jọnu 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jọn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jọnu 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jọn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (iqw)", () => {
		const samples = [
			"1 Jọnu 1:1",
			"1 Jọn 1:1",
			"1. Jọnu 1:1",
			"1. Jọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (iqw)", () => {
		assert.equal(p.parse("2 Jọnu 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jọn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jọnu 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jọn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (iqw)", () => {
		const samples = [
			"2 Jọnu 1:1",
			"2 Jọn 1:1",
			"2. Jọnu 1:1",
			"2. Jọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (iqw)", () => {
		assert.equal(p.parse("3 Jọnu 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jọn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jọnu 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jọn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (iqw)", () => {
		const samples = [
			"3 Jọnu 1:1",
			"3 Jọn 1:1",
			"3. Jọnu 1:1",
			"3. Jọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (iqw)", () => {
		assert.equal(p.parse("Jọnu 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jọn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (iqw)", () => {
		const samples = [
			"Jọnu 1:1",
			"Jọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (iqw)", () => {
		assert.equal(p.parse("Ozi, Ndu Ishi-Ozi Jeru 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ndu 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (iqw)", () => {
		const samples = [
			"Ozi, Ndu Ishi-Ozi Jeru 1:1",
			"Ndu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (iqw)", () => {
		assert.equal(p.parse("Rómu 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Róm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (iqw)", () => {
		const samples = [
			"Rómu 1:1",
			"Róm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (iqw)", () => {
		assert.equal(p.parse("1 Kọ́rintu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kọ́r 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kọ́rintu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kọ́r 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (iqw)", () => {
		const samples = [
			"1 Kọ́rintu 1:1",
			"1 Kọ́r 1:1",
			"1. Kọ́rintu 1:1",
			"1. Kọ́r 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (iqw)", () => {
		assert.equal(p.parse("2 Kọ́rintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kọ́r 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kọ́rintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kọ́r 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (iqw)", () => {
		const samples = [
			"2 Kọ́rintu 1:1",
			"2 Kọ́r 1:1",
			"2. Kọ́rintu 1:1",
			"2. Kọ́r 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (iqw)", () => {
		assert.equal(p.parse("Kọlósi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kọl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (iqw)", () => {
		const samples = [
			"Kọlósi 1:1",
			"Kọl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (iqw)", () => {
		assert.equal(p.parse("Galéshiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (iqw)", () => {
		const samples = [
			"Galéshiya 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (iqw)", () => {
		assert.equal(p.parse("Éfesọsu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Éfe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (iqw)", () => {
		const samples = [
			"Éfesọsu 1:1",
			"Éfe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (iqw)", () => {
		assert.equal(p.parse("Fílipayi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fíl 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (iqw)", () => {
		const samples = [
			"Fílipayi 1:1",
			"Fíl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (iqw)", () => {
		assert.equal(p.parse("1 Tesalonáyika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonáyika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (iqw)", () => {
		const samples = [
			"1 Tesalonáyika 1:1",
			"1 Tes 1:1",
			"1. Tesalonáyika 1:1",
			"1. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (iqw)", () => {
		assert.equal(p.parse("2 Tesalonáyika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonáyika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (iqw)", () => {
		const samples = [
			"2 Tesalonáyika 1:1",
			"2 Tes 1:1",
			"2. Tesalonáyika 1:1",
			"2. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (iqw)", () => {
		assert.equal(p.parse("1 Tímoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tímoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (iqw)", () => {
		const samples = [
			"1 Tímoti 1:1",
			"1 Tim 1:1",
			"1. Tímoti 1:1",
			"1. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (iqw)", () => {
		assert.equal(p.parse("2 Tímoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tímoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (iqw)", () => {
		const samples = [
			"2 Tímoti 1:1",
			"2 Tim 1:1",
			"2. Tímoti 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (iqw)", () => {
		assert.equal(p.parse("Táyitọsu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tay 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (iqw)", () => {
		const samples = [
			"Táyitọsu 1:1",
			"Tay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (iqw)", () => {
		assert.equal(p.parse("Fayilímọnu 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fay 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (iqw)", () => {
		const samples = [
			"Fayilímọnu 1:1",
			"Fay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (iqw)", () => {
		assert.equal(p.parse("Híburu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Híb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (iqw)", () => {
		const samples = [
			"Híburu 1:1",
			"Híb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (iqw)", () => {
		assert.equal(p.parse("Jémusu 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jém 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (iqw)", () => {
		const samples = [
			"Jémusu 1:1",
			"Jém 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (iqw)", () => {
		assert.equal(p.parse("1 Pyita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pyit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pyita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pyit 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (iqw)", () => {
		const samples = [
			"1 Pyita 1:1",
			"1 Pyit 1:1",
			"1. Pyita 1:1",
			"1. Pyit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (iqw)", () => {
		assert.equal(p.parse("2 Pyita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pyit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pyita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pyit 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (iqw)", () => {
		const samples = [
			"2 Pyita 1:1",
			"2 Pyit 1:1",
			"2. Pyita 1:1",
			"2. Pyit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (iqw)", () => {
		assert.equal(p.parse("Judu 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (iqw)", () => {
		const samples = [
			"Judu 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (iqw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (iqw)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jọnu - 3 Jọnu").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jọnu – 3 Jọnu").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jọnu — 3 Jọnu").osis(), "1John.1-3John.1");
	});
});
