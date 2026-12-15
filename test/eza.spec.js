import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/eza.js";

describe("Localized book Gen (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (eza)", () => {
		assert.equal(p.parse("Mbụlembu 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mbụ. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (eza)", () => {
		const samples = [
			"Mbụlembu 1:1",
			"Mbụ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (eza)", () => {
		assert.equal(p.parse("Awụfu 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Awụ. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (eza)", () => {
		const samples = [
			"Awụfu 1:1",
			"Awụ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (eza)", () => {
		assert.equal(p.parse("Livitikọsu 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Liv. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (eza)", () => {
		const samples = [
			"Livitikọsu 1:1",
			"Liv. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (eza)", () => {
		assert.equal(p.parse("Ọ́gú 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (eza)", () => {
		const samples = [
			"Ọ́gú 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (eza)", () => {
		assert.equal(p.parse("Egvu-Áwhụ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Áwhụ. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (eza)", () => {
		const samples = [
			"Egvu-Áwhụ 1:1",
			"Áwhụ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (eza)", () => {
		assert.equal(p.parse("Ọwhulenya 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ọwhu. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (eza)", () => {
		const samples = [
			"Ọwhulenya 1:1",
			"Ọwhu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (eza)", () => {
		assert.equal(p.parse("Ditoronomi 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dit. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (eza)", () => {
		const samples = [
			"Ditoronomi 1:1",
			"Dit. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (eza)", () => {
		assert.equal(p.parse("Jóshuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jósh. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (eza)", () => {
		const samples = [
			"Jóshuwa 1:1",
			"Jósh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (eza)", () => {
		assert.equal(p.parse("Ndu Ikpe 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ikpe. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (eza)", () => {
		const samples = [
			"Ndu Ikpe 1:1",
			"Ikpe. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (eza)", () => {
		assert.equal(p.parse("Rut. 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rutu 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (eza)", () => {
		const samples = [
			"Rut. 1:1",
			"Rutu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (eza)", () => {
		assert.equal(p.parse("Ayizáya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Aza. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (eza)", () => {
		const samples = [
			"Ayizáya 1:1",
			"Aza. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (eza)", () => {
		assert.equal(p.parse("1 Sámuwẹlu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sám. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sámuwẹlu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sám. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (eza)", () => {
		const samples = [
			"1 Sámuwẹlu 1:1",
			"1 Sám. 1:1",
			"1. Sámuwẹlu 1:1",
			"1. Sám. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (eza)", () => {
		assert.equal(p.parse("2 Sámuwẹlu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sám. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sámuwẹlu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sám. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (eza)", () => {
		const samples = [
			"2 Sámuwẹlu 1:1",
			"2 Sám. 1:1",
			"2. Sámuwẹlu 1:1",
			"2. Sám. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (eza)", () => {
		assert.equal(p.parse("1 Iwhe e meru l'oge ndu eze 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Iwhe. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Iwhe e meru l'oge ndu eze 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Iwhe. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (eza)", () => {
		const samples = [
			"1 Iwhe e meru l'oge ndu eze 1:1",
			"1 Iwhe. 1:1",
			"1. Iwhe e meru l'oge ndu eze 1:1",
			"1. Iwhe. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (eza)", () => {
		assert.equal(p.parse("2 Iwhe e meru l'oge ndu eze 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Iwhe. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Iwhe e meru l'oge ndu eze 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Iwhe. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (eza)", () => {
		const samples = [
			"2 Iwhe e meru l'oge ndu eze 1:1",
			"2 Iwhe. 1:1",
			"2. Iwhe e meru l'oge ndu eze 1:1",
			"2. Iwhe. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (eza)", () => {
		assert.equal(p.parse("1 Ndu Eze 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Eze. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Ndu Eze 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Eze. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (eza)", () => {
		const samples = [
			"1 Ndu Eze 1:1",
			"1 Eze. 1:1",
			"1. Ndu Eze 1:1",
			"1. Eze. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (eza)", () => {
		assert.equal(p.parse("2 Ndu Eze 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Eze. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Ndu Eze 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Eze. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (eza)", () => {
		const samples = [
			"2 Ndu Eze 1:1",
			"2 Eze. 1:1",
			"2. Ndu Eze 1:1",
			"2. Eze. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (eza)", () => {
		assert.equal(p.parse("Ẹzura 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ẹzu. 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (eza)", () => {
		const samples = [
			"Ẹzura 1:1",
			"Ẹzu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (eza)", () => {
		assert.equal(p.parse("Nehemaya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (eza)", () => {
		const samples = [
			"Nehemaya 1:1",
			"Neh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (eza)", () => {
		assert.equal(p.parse("Ẹsuta 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ẹsu. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (eza)", () => {
		const samples = [
			"Ẹsuta 1:1",
			"Ẹsu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (eza)", () => {
		assert.equal(p.parse("Job. 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jobu 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (eza)", () => {
		const samples = [
			"Job. 1:1",
			"Jobu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (eza)", () => {
		assert.equal(p.parse("Egvu-Ọma 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Egvu. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (eza)", () => {
		const samples = [
			"Egvu-Ọma 1:1",
			"Egvu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (eza)", () => {
		assert.equal(p.parse("Ẹtu 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (eza)", () => {
		const samples = [
			"Ẹtu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (eza)", () => {
		assert.equal(p.parse("O-zhi-iwhe 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("O-zhi. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (eza)", () => {
		const samples = [
			"O-zhi-iwhe 1:1",
			"O-zhi. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (eza)", () => {
		assert.equal(p.parse("Egvu Sólomọnu 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Sól. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (eza)", () => {
		const samples = [
			"Egvu Sólomọnu 1:1",
			"Sól. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (eza)", () => {
		assert.equal(p.parse("Jeremáya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (eza)", () => {
		const samples = [
			"Jeremáya 1:1",
			"Jer. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (eza)", () => {
		assert.equal(p.parse("Izikẹlu 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Izk. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (eza)", () => {
		const samples = [
			"Izikẹlu 1:1",
			"Izk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (eza)", () => {
		assert.equal(p.parse("Daníyelu 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (eza)", () => {
		const samples = [
			"Daníyelu 1:1",
			"Dan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (eza)", () => {
		assert.equal(p.parse("Hosíya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (eza)", () => {
		const samples = [
			"Hosíya 1:1",
			"Hos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (eza)", () => {
		assert.equal(p.parse("Jowelu 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jow. 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (eza)", () => {
		const samples = [
			"Jowelu 1:1",
			"Jow. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (eza)", () => {
		assert.equal(p.parse("Émọsu 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Émọ. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (eza)", () => {
		const samples = [
			"Émọsu 1:1",
			"Émọ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (eza)", () => {
		assert.equal(p.parse("Obedaya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obe. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (eza)", () => {
		const samples = [
			"Obedaya 1:1",
			"Obe. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (eza)", () => {
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (eza)", () => {
		const samples = [
			"Jona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (eza)", () => {
		assert.equal(p.parse("Mayịka 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("May. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (eza)", () => {
		const samples = [
			"Mayịka 1:1",
			"May. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (eza)", () => {
		assert.equal(p.parse("Néhumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Hụm. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (eza)", () => {
		const samples = [
			"Néhumu 1:1",
			"Hụm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (eza)", () => {
		assert.equal(p.parse("Habakuku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (eza)", () => {
		const samples = [
			"Habakuku 1:1",
			"Hab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (eza)", () => {
		assert.equal(p.parse("Zéfanaya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zéf. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (eza)", () => {
		const samples = [
			"Zéfanaya 1:1",
			"Zéf. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (eza)", () => {
		assert.equal(p.parse("Hágayi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hág. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (eza)", () => {
		const samples = [
			"Hágayi 1:1",
			"Hág. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (eza)", () => {
		assert.equal(p.parse("Zakaráya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (eza)", () => {
		const samples = [
			"Zakaráya 1:1",
			"Zak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (eza)", () => {
		assert.equal(p.parse("Malakayi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (eza)", () => {
		const samples = [
			"Malakayi 1:1",
			"Mal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (eza)", () => {
		assert.equal(p.parse("Mátiyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mát. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (eza)", () => {
		const samples = [
			"Mátiyu 1:1",
			"Mát. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (eza)", () => {
		assert.equal(p.parse("Mak. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Makụ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (eza)", () => {
		const samples = [
			"Mak. 1:1",
			"Makụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (eza)", () => {
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luku 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (eza)", () => {
		const samples = [
			"Luk. 1:1",
			"Luku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (eza)", () => {
		assert.equal(p.parse("1 Jọn. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jọnu 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jọn. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jọnu 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (eza)", () => {
		const samples = [
			"1 Jọn. 1:1",
			"1 Jọnu 1:1",
			"1. Jọn. 1:1",
			"1. Jọnu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (eza)", () => {
		assert.equal(p.parse("2 Jọn. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jọnu 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jọn. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jọnu 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (eza)", () => {
		const samples = [
			"2 Jọn. 1:1",
			"2 Jọnu 1:1",
			"2. Jọn. 1:1",
			"2. Jọnu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (eza)", () => {
		assert.equal(p.parse("3 Jọn. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jọnu 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jọn. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jọnu 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (eza)", () => {
		const samples = [
			"3 Jọn. 1:1",
			"3 Jọnu 1:1",
			"3. Jọn. 1:1",
			"3. Jọnu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (eza)", () => {
		assert.equal(p.parse("Jọn. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jọnu 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (eza)", () => {
		const samples = [
			"Jọn. 1:1",
			"Jọnu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (eza)", () => {
		assert.equal(p.parse("Ozhi ndu ishi-ozhi 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ndu. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (eza)", () => {
		const samples = [
			"Ozhi ndu ishi-ozhi 1:1",
			"Ndu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (eza)", () => {
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romu 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (eza)", () => {
		const samples = [
			"Rom. 1:1",
			"Romu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (eza)", () => {
		assert.equal(p.parse("1 Kọ́rintu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kọ́r. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kọ́rintu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kọ́r. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (eza)", () => {
		const samples = [
			"1 Kọ́rintu 1:1",
			"1 Kọ́r. 1:1",
			"1. Kọ́rintu 1:1",
			"1. Kọ́r. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (eza)", () => {
		assert.equal(p.parse("2 Kọ́rintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kọ́r. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kọ́rintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kọ́r. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (eza)", () => {
		const samples = [
			"2 Kọ́rintu 1:1",
			"2 Kọ́r. 1:1",
			"2. Kọ́rintu 1:1",
			"2. Kọ́r. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (eza)", () => {
		assert.equal(p.parse("Kọlósi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kọl. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (eza)", () => {
		const samples = [
			"Kọlósi 1:1",
			"Kọl. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (eza)", () => {
		assert.equal(p.parse("Galéshiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (eza)", () => {
		const samples = [
			"Galéshiya 1:1",
			"Gal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (eza)", () => {
		assert.equal(p.parse("Éfesọsu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Éfe. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (eza)", () => {
		const samples = [
			"Éfesọsu 1:1",
			"Éfe. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (eza)", () => {
		assert.equal(p.parse("Fílipayi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fíl. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (eza)", () => {
		const samples = [
			"Fílipayi 1:1",
			"Fíl. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (eza)", () => {
		assert.equal(p.parse("1Tesalonáyika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (eza)", () => {
		const samples = [
			"1Tesalonáyika 1:1",
			"1Tes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (eza)", () => {
		assert.equal(p.parse("2 Tesalonáyika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonáyika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (eza)", () => {
		const samples = [
			"2 Tesalonáyika 1:1",
			"2 Tes. 1:1",
			"2. Tesalonáyika 1:1",
			"2. Tes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (eza)", () => {
		assert.equal(p.parse("1 Tímoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tím. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tímoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tím. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (eza)", () => {
		const samples = [
			"1 Tímoti 1:1",
			"1 Tím. 1:1",
			"1. Tímoti 1:1",
			"1. Tím. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (eza)", () => {
		assert.equal(p.parse("2 Tímoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tím. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tímoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tím. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (eza)", () => {
		const samples = [
			"2 Tímoti 1:1",
			"2 Tím. 1:1",
			"2. Tímoti 1:1",
			"2. Tím. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (eza)", () => {
		assert.equal(p.parse("Táyitọsu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (eza)", () => {
		const samples = [
			"Táyitọsu 1:1",
			"Tit. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (eza)", () => {
		assert.equal(p.parse("Fayilímọnu 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fay. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (eza)", () => {
		const samples = [
			"Fayilímọnu 1:1",
			"Fay. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (eza)", () => {
		assert.equal(p.parse("Híburu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Híb. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (eza)", () => {
		const samples = [
			"Híburu 1:1",
			"Híb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (eza)", () => {
		assert.equal(p.parse("Jémusu 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jém. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (eza)", () => {
		const samples = [
			"Jémusu 1:1",
			"Jém. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (eza)", () => {
		assert.equal(p.parse("1 Pyit. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pyita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pyit. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pyita 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (eza)", () => {
		const samples = [
			"1 Pyit. 1:1",
			"1 Pyita 1:1",
			"1. Pyit. 1:1",
			"1. Pyita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (eza)", () => {
		assert.equal(p.parse("2 Pyit. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pyita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pyit. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pyita 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (eza)", () => {
		const samples = [
			"2 Pyit. 1:1",
			"2 Pyita 1:1",
			"2. Pyit. 1:1",
			"2. Pyita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (eza)", () => {
		assert.equal(p.parse("Jud. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (eza)", () => {
		const samples = [
			"Jud. 1:1",
			"Judu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (eza)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (eza)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jọn. - 3 Jọn.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jọn. – 3 Jọn.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jọn. — 3 Jọn.").osis(), "1John.1-3John.1");
	});
});
