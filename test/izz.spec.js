import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/izz.js";

describe("Localized book Gen (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (izz)", () => {
		assert.equal(p.parse("Mbụlembu 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mbụ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (izz)", () => {
		const samples = [
			"Mbụlembu 1:1",
			"Mbụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (izz)", () => {
		assert.equal(p.parse("Awụfu 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Awụ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (izz)", () => {
		const samples = [
			"Awụfu 1:1",
			"Awụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (izz)", () => {
		assert.equal(p.parse("Ndu Uke 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Uke 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (izz)", () => {
		const samples = [
			"Ndu Uke 1:1",
			"Uke 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (izz)", () => {
		assert.equal(p.parse("Ọ́gú 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (izz)", () => {
		const samples = [
			"Ọ́gú 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (izz)", () => {
		assert.equal(p.parse("Ebvu Aphụ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Aphụ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (izz)", () => {
		const samples = [
			"Ebvu Aphụ 1:1",
			"Aphụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (izz)", () => {
		assert.equal(p.parse("Ọphulenya 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ọphu 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (izz)", () => {
		const samples = [
			"Ọphulenya 1:1",
			"Ọphu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (izz)", () => {
		assert.equal(p.parse("Ditoronomi 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dit 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (izz)", () => {
		const samples = [
			"Ditoronomi 1:1",
			"Dit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (izz)", () => {
		assert.equal(p.parse("Jioshuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jios 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (izz)", () => {
		const samples = [
			"Jioshuwa 1:1",
			"Jios 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (izz)", () => {
		assert.equal(p.parse("Ikpe 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (izz)", () => {
		const samples = [
			"Ikpe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (izz)", () => {
		assert.equal(p.parse("Rutu 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (izz)", () => {
		const samples = [
			"Rutu 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (izz)", () => {
		assert.equal(p.parse("Azáya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Azá 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (izz)", () => {
		const samples = [
			"Azáya 1:1",
			"Azá 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (izz)", () => {
		assert.equal(p.parse("1 Sámẹlu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sámẹlu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sám 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (izz)", () => {
		const samples = [
			"1 Sámẹlu 1:1",
			"1. Sámẹlu 1:1",
			"1Sám 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (izz)", () => {
		assert.equal(p.parse("2 Sámẹlu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sámẹlu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sám 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (izz)", () => {
		const samples = [
			"2 Sámẹlu 1:1",
			"2. Sámẹlu 1:1",
			"2Sám 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (izz)", () => {
		assert.equal(p.parse("1Ndu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Ndu Eze 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Ndu Eze 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (izz)", () => {
		const samples = [
			"1Ndu 1:1",
			"1 Ndu Eze 1:1",
			"1. Ndu Eze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (izz)", () => {
		assert.equal(p.parse("2Ndu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Ndu Eze 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Ndu Eze 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (izz)", () => {
		const samples = [
			"2Ndu 1:1",
			"2 Ndu Eze 1:1",
			"2. Ndu Eze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (izz)", () => {
		assert.equal(p.parse("1 Iphe, ndu eze meru 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Iphe, ndu eze meru 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Iphe 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (izz)", () => {
		const samples = [
			"1 Iphe, ndu eze meru 1:1",
			"1. Iphe, ndu eze meru 1:1",
			"1Iphe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (izz)", () => {
		assert.equal(p.parse("2 Iphe, ndu eze meru 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Iphe, ndu eze meru 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Iphe 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (izz)", () => {
		const samples = [
			"2 Iphe, ndu eze meru 1:1",
			"2. Iphe, ndu eze meru 1:1",
			"2Iphe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (izz)", () => {
		assert.equal(p.parse("Ẹzura 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ẹzu 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (izz)", () => {
		const samples = [
			"Ẹzura 1:1",
			"Ẹzu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (izz)", () => {
		assert.equal(p.parse("Nehemaya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (izz)", () => {
		const samples = [
			"Nehemaya 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (izz)", () => {
		assert.equal(p.parse("Ẹsuta 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ẹsu 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (izz)", () => {
		const samples = [
			"Ẹsuta 1:1",
			"Ẹsu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (izz)", () => {
		assert.equal(p.parse("Jiobu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jio 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (izz)", () => {
		const samples = [
			"Jiobu 1:1",
			"Jio 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (izz)", () => {
		assert.equal(p.parse("Ẹtu 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (izz)", () => {
		const samples = [
			"Ẹtu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (izz)", () => {
		assert.equal(p.parse("Oziphe 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ozi 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (izz)", () => {
		const samples = [
			"Oziphe 1:1",
			"Ozi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (izz)", () => {
		assert.equal(p.parse("Ebvu Sólomọnu 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("EbvuSól 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (izz)", () => {
		const samples = [
			"Ebvu Sólomọnu 1:1",
			"EbvuSól 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (izz)", () => {
		assert.equal(p.parse("Ebvu-ọma 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ebvu 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (izz)", () => {
		const samples = [
			"Ebvu-ọma 1:1",
			"Ebvu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (izz)", () => {
		assert.equal(p.parse("Jieremaya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jier 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (izz)", () => {
		const samples = [
			"Jieremaya 1:1",
			"Jier 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (izz)", () => {
		assert.equal(p.parse("Ezekẹlu 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (izz)", () => {
		const samples = [
			"Ezekẹlu 1:1",
			"Ezek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (izz)", () => {
		assert.equal(p.parse("Danẹlu 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (izz)", () => {
		const samples = [
			"Danẹlu 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (izz)", () => {
		assert.equal(p.parse("Hosiya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (izz)", () => {
		const samples = [
			"Hosiya 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (izz)", () => {
		assert.equal(p.parse("Jiowẹlu 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jiow 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (izz)", () => {
		const samples = [
			"Jiowẹlu 1:1",
			"Jiow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (izz)", () => {
		assert.equal(p.parse("Émọsu 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Émọ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (izz)", () => {
		const samples = [
			"Émọsu 1:1",
			"Émọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (izz)", () => {
		assert.equal(p.parse("Obedaya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obed 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (izz)", () => {
		const samples = [
			"Obedaya 1:1",
			"Obed 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (izz)", () => {
		assert.equal(p.parse("Jiona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jion 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (izz)", () => {
		const samples = [
			"Jiona 1:1",
			"Jion 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (izz)", () => {
		assert.equal(p.parse("Mayịka 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mayị 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (izz)", () => {
		const samples = [
			"Mayịka 1:1",
			"Mayị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (izz)", () => {
		assert.equal(p.parse("Nahumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (izz)", () => {
		const samples = [
			"Nahumu 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (izz)", () => {
		assert.equal(p.parse("Habakuku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (izz)", () => {
		const samples = [
			"Habakuku 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (izz)", () => {
		assert.equal(p.parse("Zefanaya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (izz)", () => {
		const samples = [
			"Zefanaya 1:1",
			"Zef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (izz)", () => {
		assert.equal(p.parse("Hagayi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (izz)", () => {
		const samples = [
			"Hagayi 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (izz)", () => {
		assert.equal(p.parse("Zekaraya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zek 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (izz)", () => {
		const samples = [
			"Zekaraya 1:1",
			"Zek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (izz)", () => {
		assert.equal(p.parse("Malakayi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (izz)", () => {
		const samples = [
			"Malakayi 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (izz)", () => {
		assert.equal(p.parse("Matiyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (izz)", () => {
		const samples = [
			"Matiyu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (izz)", () => {
		assert.equal(p.parse("Maku 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (izz)", () => {
		const samples = [
			"Maku 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (izz)", () => {
		assert.equal(p.parse("Luku 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (izz)", () => {
		const samples = [
			"Luku 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (izz)", () => {
		assert.equal(p.parse("1Jiọn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jiọnu 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jiọnu 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (izz)", () => {
		const samples = [
			"1Jiọn 1:1",
			"1 Jiọnu 1:1",
			"1. Jiọnu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (izz)", () => {
		assert.equal(p.parse("2Jiọn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jiọnu 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jiọnu 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (izz)", () => {
		const samples = [
			"2Jiọn 1:1",
			"2 Jiọnu 1:1",
			"2. Jiọnu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (izz)", () => {
		assert.equal(p.parse("3 Jiọnu 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jiọn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (izz)", () => {
		const samples = [
			"3 Jiọnu 1:1",
			"3Jiọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (izz)", () => {
		assert.equal(p.parse("Jiọnu 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jiọn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (izz)", () => {
		const samples = [
			"Jiọnu 1:1",
			"Jiọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (izz)", () => {
		assert.equal(p.parse("Ndu-ishi-ozi 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ndu 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (izz)", () => {
		const samples = [
			"Ndu-ishi-ozi 1:1",
			"Ndu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (izz)", () => {
		assert.equal(p.parse("Romu 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (izz)", () => {
		const samples = [
			"Romu 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (izz)", () => {
		assert.equal(p.parse("1 Kọrentu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kọrentu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kọr 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (izz)", () => {
		const samples = [
			"1 Kọrentu 1:1",
			"1. Kọrentu 1:1",
			"1Kọr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (izz)", () => {
		assert.equal(p.parse("2 Kọrentu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kọrentu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kọr 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (izz)", () => {
		const samples = [
			"2 Kọrentu 1:1",
			"2. Kọrentu 1:1",
			"2Kọr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (izz)", () => {
		assert.equal(p.parse("Kọlosi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kọl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (izz)", () => {
		const samples = [
			"Kọlosi 1:1",
			"Kọl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (izz)", () => {
		assert.equal(p.parse("Galeshiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (izz)", () => {
		const samples = [
			"Galeshiya 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (izz)", () => {
		assert.equal(p.parse("Efesọsu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (izz)", () => {
		const samples = [
			"Efesọsu 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (izz)", () => {
		assert.equal(p.parse("Filipayi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fili 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (izz)", () => {
		const samples = [
			"Filipayi 1:1",
			"Fili 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (izz)", () => {
		assert.equal(p.parse("1 Tesalonayika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonayika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tesa 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (izz)", () => {
		const samples = [
			"1 Tesalonayika 1:1",
			"1. Tesalonayika 1:1",
			"1Tesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (izz)", () => {
		assert.equal(p.parse("2 Tesalonayika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonayika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tesa 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (izz)", () => {
		const samples = [
			"2 Tesalonayika 1:1",
			"2. Tesalonayika 1:1",
			"2Tesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (izz)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (izz)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1. Timoti 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (izz)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (izz)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2. Timoti 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (izz)", () => {
		assert.equal(p.parse("Tayitọsu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tay 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (izz)", () => {
		const samples = [
			"Tayitọsu 1:1",
			"Tay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (izz)", () => {
		assert.equal(p.parse("Fayilimọnu 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fay 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (izz)", () => {
		const samples = [
			"Fayilimọnu 1:1",
			"Fay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (izz)", () => {
		assert.equal(p.parse("Hiburu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hib 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (izz)", () => {
		const samples = [
			"Hiburu 1:1",
			"Hib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (izz)", () => {
		assert.equal(p.parse("Jiemusu 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jiem 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (izz)", () => {
		const samples = [
			"Jiemusu 1:1",
			"Jiem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (izz)", () => {
		assert.equal(p.parse("1 Pyịta 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pyịta 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pyị 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (izz)", () => {
		const samples = [
			"1 Pyịta 1:1",
			"1. Pyịta 1:1",
			"1Pyị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (izz)", () => {
		assert.equal(p.parse("2 Pyịta 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pyịta 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pyị 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (izz)", () => {
		const samples = [
			"2 Pyịta 1:1",
			"2. Pyịta 1:1",
			"2Pyị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (izz)", () => {
		assert.equal(p.parse("Jiudu 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jiud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (izz)", () => {
		const samples = [
			"Jiudu 1:1",
			"Jiud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (izz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (izz)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jiọn - 3 Jiọnu").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jiọn – 3 Jiọnu").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jiọn — 3 Jiọnu").osis(), "1John.1-3John.1");
	});
});
