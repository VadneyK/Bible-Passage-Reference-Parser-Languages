import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ige.js";

describe("Localized book Gen (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ige)", () => {
		assert.equal(p.parse("Ọmwụ Ọdada 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ige)", () => {
		const samples = [
			"Ọmwụ Ọdada 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ige)", () => {
		assert.equal(p.parse("Ehe Ọkpụkpụ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ehe 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ige)", () => {
		const samples = [
			"Ehe Ọkpụkpụ 1:1",
			"Ehe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ige)", () => {
		assert.equal(p.parse("Ala Ilivayị 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ige)", () => {
		const samples = [
			"Ala Ilivayị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ige)", () => {
		assert.equal(p.parse("Ọwawa 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ige)", () => {
		const samples = [
			"Ọwawa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ige)", () => {
		assert.equal(p.parse("Ida Ọbaba 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ige)", () => {
		const samples = [
			"Ida Ọbaba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ige)", () => {
		assert.equal(p.parse("Ọwụrụụ-wụrụ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ige)", () => {
		const samples = [
			"Ọwụrụụ-wụrụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ige)", () => {
		assert.equal(p.parse("Ehile Ọmada 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ehile 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ige)", () => {
		const samples = [
			"Ehile Ọmada 1:1",
			"Ehile 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ige)", () => {
		assert.equal(p.parse("Ijochuwa 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ige)", () => {
		const samples = [
			"Ijochuwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ige)", () => {
		assert.equal(p.parse("Angịleje 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ige)", () => {
		const samples = [
			"Angịleje 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ige)", () => {
		assert.equal(p.parse("Irutu 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ige)", () => {
		const samples = [
			"Irutu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ige)", () => {
		assert.equal(p.parse("Ayịsaya 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ige)", () => {
		const samples = [
			"Ayịsaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ige)", () => {
		assert.equal(p.parse("1 Ịsamwẹlụ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Ịsamwẹlụ 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ige)", () => {
		const samples = [
			"1 Ịsamwẹlụ 1:1",
			"1. Ịsamwẹlụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ige)", () => {
		assert.equal(p.parse("2 Ịsamwẹlụ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Ịsamwẹlụ 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ige)", () => {
		const samples = [
			"2 Ịsamwẹlụ 1:1",
			"2. Ịsamwẹlụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ige)", () => {
		assert.equal(p.parse("1 Ịdịrịhụ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Ịdịrịhụ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ige)", () => {
		const samples = [
			"1 Ịdịrịhụ 1:1",
			"1. Ịdịrịhụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ige)", () => {
		assert.equal(p.parse("2 Ịdịrịhụ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Ịdịrịhụ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ige)", () => {
		const samples = [
			"2 Ịdịrịhụ 1:1",
			"2. Ịdịrịhụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ige)", () => {
		assert.equal(p.parse("1 Ego Ogbegbe 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Ego Ogbegbe 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ige)", () => {
		const samples = [
			"1 Ego Ogbegbe 1:1",
			"1. Ego Ogbegbe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ige)", () => {
		assert.equal(p.parse("2 Ego Ogbegbe 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Ego Ogbegbe 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ige)", () => {
		const samples = [
			"2 Ego Ogbegbe 1:1",
			"2. Ego Ogbegbe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ige)", () => {
		assert.equal(p.parse("Ẹsịra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ige)", () => {
		const samples = [
			"Ẹsịra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ige)", () => {
		assert.equal(p.parse("Inehemaya 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ige)", () => {
		const samples = [
			"Inehemaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ige)", () => {
		assert.equal(p.parse("Ẹsịta 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ige)", () => {
		const samples = [
			"Ẹsịta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ige)", () => {
		assert.equal(p.parse("Ijobu 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ige)", () => {
		const samples = [
			"Ijobu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ige)", () => {
		assert.equal(p.parse("Eje Ọnyịịla 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ige)", () => {
		const samples = [
			"Eje Ọnyịịla 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ige)", () => {
		assert.equal(p.parse("Etu 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ige)", () => {
		const samples = [
			"Etu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ige)", () => {
		assert.equal(p.parse("ỌngọliryaỌngọ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ige)", () => {
		const samples = [
			"ỌngọliryaỌngọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ige)", () => {
		assert.equal(p.parse("Eje Ọ-gụ Eje 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ige)", () => {
		const samples = [
			"Eje Ọ-gụ Eje 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ige)", () => {
		assert.equal(p.parse("Ijeremaya 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ige)", () => {
		const samples = [
			"Ijeremaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ige)", () => {
		assert.equal(p.parse("Isikẹlụ 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ige)", () => {
		const samples = [
			"Isikẹlụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ige)", () => {
		assert.equal(p.parse("Ịdanẹlụ 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ige)", () => {
		const samples = [
			"Ịdanẹlụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ige)", () => {
		assert.equal(p.parse("Ihoseya 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ige)", () => {
		const samples = [
			"Ihoseya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ige)", () => {
		assert.equal(p.parse("Ijuwẹlụ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ige)", () => {
		const samples = [
			"Ijuwẹlụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ige)", () => {
		assert.equal(p.parse("EmọsịEmọ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ige)", () => {
		const samples = [
			"EmọsịEmọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ige)", () => {
		assert.equal(p.parse("ObadayaOba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ige)", () => {
		const samples = [
			"ObadayaOba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ige)", () => {
		assert.equal(p.parse("Ijona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ige)", () => {
		const samples = [
			"Ijona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ige)", () => {
		assert.equal(p.parse("Ịmayịka 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ige)", () => {
		const samples = [
			"Ịmayịka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ige)", () => {
		assert.equal(p.parse("Ịnahụm 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ige)", () => {
		const samples = [
			"Ịnahụm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ige)", () => {
		assert.equal(p.parse("Ịhabakuku 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ige)", () => {
		const samples = [
			"Ịhabakuku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ige)", () => {
		assert.equal(p.parse("Ịsẹfaniya 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ige)", () => {
		const samples = [
			"Ịsẹfaniya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ige)", () => {
		assert.equal(p.parse("Ịhagayị 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ige)", () => {
		const samples = [
			"Ịhagayị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ige)", () => {
		assert.equal(p.parse("Ịsẹkaraya 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ige)", () => {
		const samples = [
			"Ịsẹkaraya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ige)", () => {
		assert.equal(p.parse("Ịmalakayị 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ige)", () => {
		const samples = [
			"Ịmalakayị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ige)", () => {
		assert.equal(p.parse("Ịmatiyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ige)", () => {
		const samples = [
			"Ịmatiyu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ige)", () => {
		assert.equal(p.parse("Ịmakị 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ige)", () => {
		const samples = [
			"Ịmakị 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ige)", () => {
		assert.equal(p.parse("iLuku 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ige)", () => {
		const samples = [
			"iLuku 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ige)", () => {
		assert.equal(p.parse("1 Ịjọn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ịjọn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ige)", () => {
		const samples = [
			"1 Ịjọn 1:1",
			"1. Ịjọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ige)", () => {
		assert.equal(p.parse("2 Ịjọn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ịjọn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ige)", () => {
		const samples = [
			"2 Ịjọn 1:1",
			"2. Ịjọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ige)", () => {
		assert.equal(p.parse("3 Ịjọn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ịjọn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ige)", () => {
		const samples = [
			"3 Ịjọn 1:1",
			"3. Ịjọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ige)", () => {
		assert.equal(p.parse("Ịjọn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ige)", () => {
		const samples = [
			"Ịjọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ige)", () => {
		assert.equal(p.parse("Ụkụrwọ nya Alẹrụ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ụkụr 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ige)", () => {
		const samples = [
			"Ụkụrwọ nya Alẹrụ 1:1",
			"Ụkụr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ige)", () => {
		assert.equal(p.parse("Ala Irom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ige)", () => {
		const samples = [
			"Ala Irom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ige)", () => {
		assert.equal(p.parse("1 Ala Ịkọrịntị 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ala Ịkọrịntị 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ige)", () => {
		const samples = [
			"1 Ala Ịkọrịntị 1:1",
			"1. Ala Ịkọrịntị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ige)", () => {
		assert.equal(p.parse("2 Ala Ịkọrịntị 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ala Ịkọrịntị 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ige)", () => {
		const samples = [
			"2 Ala Ịkọrịntị 1:1",
			"2. Ala Ịkọrịntị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ige)", () => {
		assert.equal(p.parse("Ala Ikọlosi 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ige)", () => {
		const samples = [
			"Ala Ikọlosi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ige)", () => {
		assert.equal(p.parse("Ala Ịgaletiya 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ige)", () => {
		const samples = [
			"Ala Ịgaletiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ige)", () => {
		assert.equal(p.parse("Ala Efesọsị 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ige)", () => {
		const samples = [
			"Ala Efesọsị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ige)", () => {
		assert.equal(p.parse("Ala Ifilipayị 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ige)", () => {
		const samples = [
			"Ala Ifilipayị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ige)", () => {
		assert.equal(p.parse("1 Ala Ịtẹsalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ala Ịtẹsalonika 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ige)", () => {
		const samples = [
			"1 Ala Ịtẹsalonika 1:1",
			"1. Ala Ịtẹsalonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ige)", () => {
		assert.equal(p.parse("2 Ala Ịtẹsalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ala Ịtẹsalonika 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ige)", () => {
		const samples = [
			"2 Ala Ịtẹsalonika 1:1",
			"2. Ala Ịtẹsalonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ige)", () => {
		assert.equal(p.parse("1 Itimoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Itimoti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ige)", () => {
		const samples = [
			"1 Itimoti 1:1",
			"1. Itimoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ige)", () => {
		assert.equal(p.parse("2 Itimoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Itimoti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ige)", () => {
		const samples = [
			"2 Itimoti 1:1",
			"2. Itimoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ige)", () => {
		assert.equal(p.parse("Ịtayịtọsị 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ige)", () => {
		const samples = [
			"Ịtayịtọsị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ige)", () => {
		assert.equal(p.parse("Ifilimọn 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ige)", () => {
		const samples = [
			"Ifilimọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ige)", () => {
		assert.equal(p.parse("Ala Ihiburu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ige)", () => {
		const samples = [
			"Ala Ihiburu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ige)", () => {
		assert.equal(p.parse("Ijemsi 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ige)", () => {
		const samples = [
			"Ijemsi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ige)", () => {
		assert.equal(p.parse("1 Ipita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Ipita 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ige)", () => {
		const samples = [
			"1 Ipita 1:1",
			"1. Ipita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ige)", () => {
		assert.equal(p.parse("2 Ipita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Ipita 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ige)", () => {
		const samples = [
			"2 Ipita 1:1",
			"2. Ipita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ige)", () => {
		assert.equal(p.parse("iJudu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ige)", () => {
		const samples = [
			"iJudu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ige)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ige)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ịjọn - 3 Ịjọn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ịjọn – 3 Ịjọn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ịjọn — 3 Ịjọn").osis(), "1John.1-3John.1");
	});
});
