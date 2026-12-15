import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ijn.js";

describe("Localized book Gen (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ijn)", () => {
		assert.equal(p.parse("Suku-saakị 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Suk 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ijn)", () => {
		const samples = [
			"Suku-saakị 1:1",
			"Suk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ijn)", () => {
		assert.equal(p.parse("Paka-so 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Pks 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ijn)", () => {
		const samples = [
			"Paka-so 1:1",
			"Pks 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ijn)", () => {
		assert.equal(p.parse("Lẹvitikọsị 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lẹv 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ijn)", () => {
		const samples = [
			"Lẹvitikọsị 1:1",
			"Lẹv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ijn)", () => {
		assert.equal(p.parse("Kịẹn-aḅịḅị 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kịẹ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ijn)", () => {
		const samples = [
			"Kịẹn-aḅịḅị 1:1",
			"Kịẹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ijn)", () => {
		assert.equal(p.parse("Kururu Owu-apọkọ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kur 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ijn)", () => {
		const samples = [
			"Kururu Owu-apọkọ 1:1",
			"Kur 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ijn)", () => {
		assert.equal(p.parse("Mịẹfinji 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Mịẹ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ijn)", () => {
		const samples = [
			"Mịẹfinji 1:1",
			"Mịẹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ijn)", () => {
		assert.equal(p.parse("Ditẹrọnọmị 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dit 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ijn)", () => {
		const samples = [
			"Ditẹrọnọmị 1:1",
			"Dit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ijn)", () => {
		assert.equal(p.parse("Jọsụwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jọs 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ijn)", () => {
		const samples = [
			"Jọsụwa 1:1",
			"Jọs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ijn)", () => {
		assert.equal(p.parse("Ḅẹrẹkọn-apụ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ḅẹr 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ijn)", () => {
		const samples = [
			"Ḅẹrẹkọn-apụ 1:1",
			"Ḅẹr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ijn)", () => {
		assert.equal(p.parse("Rufu 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruf 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ijn)", () => {
		const samples = [
			"Rufu 1:1",
			"Ruf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ijn)", () => {
		assert.equal(p.parse("Ayịzaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ayị 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ijn)", () => {
		const samples = [
			"Ayịzaya 1:1",
			"Ayị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ijn)", () => {
		assert.equal(p.parse("1 Samụẹlị 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samụẹlị 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ijn)", () => {
		const samples = [
			"1 Samụẹlị 1:1",
			"1 Sam 1:1",
			"1. Samụẹlị 1:1",
			"1. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ijn)", () => {
		assert.equal(p.parse("2 Samụẹlị 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samụẹlị 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ijn)", () => {
		const samples = [
			"2 Samụẹlị 1:1",
			"2 Sam 1:1",
			"2. Samụẹlị 1:1",
			"2. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ijn)", () => {
		assert.equal(p.parse("1 Amadapụ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Ama 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Amadapụ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Ama 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ijn)", () => {
		const samples = [
			"1 Amadapụ 1:1",
			"1 Ama 1:1",
			"1. Amadapụ 1:1",
			"1. Ama 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ijn)", () => {
		assert.equal(p.parse("2 Amadapụ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Ama 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Amadapụ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Ama 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ijn)", () => {
		const samples = [
			"2 Amadapụ 1:1",
			"2 Ama 1:1",
			"2. Amadapụ 1:1",
			"2. Ama 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ijn)", () => {
		assert.equal(p.parse("1 Paka-aị 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Pkị 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Paka-aị 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Pkị 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ijn)", () => {
		const samples = [
			"1 Paka-aị 1:1",
			"1 Pkị 1:1",
			"1. Paka-aị 1:1",
			"1. Pkị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ijn)", () => {
		assert.equal(p.parse("2 Paka-aị 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Pkị 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Paka-aị 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Pkị 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ijn)", () => {
		const samples = [
			"2 Paka-aị 1:1",
			"2 Pkị 1:1",
			"2. Paka-aị 1:1",
			"2. Pkị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ijn)", () => {
		assert.equal(p.parse("Ẹzịra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ẹzị 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ijn)", () => {
		const samples = [
			"Ẹzịra 1:1",
			"Ẹzị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ijn)", () => {
		assert.equal(p.parse("Nehimaya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ijn)", () => {
		const samples = [
			"Nehimaya 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ijn)", () => {
		assert.equal(p.parse("Ẹsịta 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ẹsị 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ijn)", () => {
		const samples = [
			"Ẹsịta 1:1",
			"Ẹsị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ijn)", () => {
		assert.equal(p.parse("Jobu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ijn)", () => {
		const samples = [
			"Jobu 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ijn)", () => {
		assert.equal(p.parse("Devidi-Anume 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Dev 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ijn)", () => {
		const samples = [
			"Devidi-Anume 1:1",
			"Dev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ijn)", () => {
		assert.equal(p.parse("Egberima-Ẹkwẹn 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Egb 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ijn)", () => {
		const samples = [
			"Egberima-Ẹkwẹn 1:1",
			"Egb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ijn)", () => {
		assert.equal(p.parse("Nimi Tolumaḅọ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Nim 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ijn)", () => {
		const samples = [
			"Nimi Tolumaḅọ 1:1",
			"Nim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ijn)", () => {
		assert.equal(p.parse("Sọlọmọnị Ḅẹlẹtẹịn Nume 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Sọl 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ijn)", () => {
		const samples = [
			"Sọlọmọnị Ḅẹlẹtẹịn Nume 1:1",
			"Sọl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ijn)", () => {
		assert.equal(p.parse("Jerimaya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ijn)", () => {
		const samples = [
			"Jerimaya 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ijn)", () => {
		assert.equal(p.parse("Izikẹlị 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Izi 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ijn)", () => {
		const samples = [
			"Izikẹlị 1:1",
			"Izi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ijn)", () => {
		assert.equal(p.parse("Danẹlị 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ijn)", () => {
		const samples = [
			"Danẹlị 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ijn)", () => {
		assert.equal(p.parse("Hosiya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ijn)", () => {
		const samples = [
			"Hosiya 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ijn)", () => {
		assert.equal(p.parse("Jowẹlị 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jow 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ijn)", () => {
		const samples = [
			"Jowẹlị 1:1",
			"Jow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ijn)", () => {
		assert.equal(p.parse("Emọsị 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Emọ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ijn)", () => {
		const samples = [
			"Emọsị 1:1",
			"Emọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ijn)", () => {
		assert.equal(p.parse("Obadaya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ijn)", () => {
		const samples = [
			"Obadaya 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ijn)", () => {
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ijn)", () => {
		const samples = [
			"Jona 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ijn)", () => {
		assert.equal(p.parse("Mayịka 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("May 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ijn)", () => {
		const samples = [
			"Mayịka 1:1",
			"May 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ijn)", () => {
		assert.equal(p.parse("Nahọmụ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ijn)", () => {
		const samples = [
			"Nahọmụ 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ijn)", () => {
		assert.equal(p.parse("Habakọkụ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ijn)", () => {
		const samples = [
			"Habakọkụ 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ijn)", () => {
		assert.equal(p.parse("Zẹfanaya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zẹf 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ijn)", () => {
		const samples = [
			"Zẹfanaya 1:1",
			"Zẹf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ijn)", () => {
		assert.equal(p.parse("Hegayị 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Heg 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ijn)", () => {
		const samples = [
			"Hegayị 1:1",
			"Heg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ijn)", () => {
		assert.equal(p.parse("Zẹkaraya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zẹk 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ijn)", () => {
		const samples = [
			"Zẹkaraya 1:1",
			"Zẹk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ijn)", () => {
		assert.equal(p.parse("Malakayị 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ijn)", () => {
		const samples = [
			"Malakayị 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ijn)", () => {
		assert.equal(p.parse("Matiyo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ijn)", () => {
		const samples = [
			"Matiyo 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ijn)", () => {
		assert.equal(p.parse("Makị 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ijn)", () => {
		const samples = [
			"Makị 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ijn)", () => {
		assert.equal(p.parse("Luku 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ijn)", () => {
		const samples = [
			"Luku 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ijn)", () => {
		assert.equal(p.parse("1 Jọnị 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jọn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jọnị 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jọn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ijn)", () => {
		const samples = [
			"1 Jọnị 1:1",
			"1 Jọn 1:1",
			"1. Jọnị 1:1",
			"1. Jọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ijn)", () => {
		assert.equal(p.parse("2 Jọnị 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jọn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jọnị 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jọn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ijn)", () => {
		const samples = [
			"2 Jọnị 1:1",
			"2 Jọn 1:1",
			"2. Jọnị 1:1",
			"2. Jọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ijn)", () => {
		assert.equal(p.parse("3 Jọnị 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jọn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jọnị 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jọn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ijn)", () => {
		const samples = [
			"3 Jọnị 1:1",
			"3 Jọn 1:1",
			"3. Jọnị 1:1",
			"3. Jọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ijn)", () => {
		assert.equal(p.parse("Jọnị 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jọn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ijn)", () => {
		const samples = [
			"Jọnị 1:1",
			"Jọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ijn)", () => {
		assert.equal(p.parse("Fịrịmẹnjịapụ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Fịr 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ijn)", () => {
		const samples = [
			"Fịrịmẹnjịapụ 1:1",
			"Fịr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ijn)", () => {
		assert.equal(p.parse("Romu 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ijn)", () => {
		const samples = [
			"Romu 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ijn)", () => {
		assert.equal(p.parse("1 Kọrịntị 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kọr 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kọrịntị 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kọr 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ijn)", () => {
		const samples = [
			"1 Kọrịntị 1:1",
			"1 Kọr 1:1",
			"1. Kọrịntị 1:1",
			"1. Kọr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ijn)", () => {
		assert.equal(p.parse("2 Kọrịntị 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kọr 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kọrịntị 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kọr 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ijn)", () => {
		const samples = [
			"2 Kọrịntị 1:1",
			"2 Kọr 1:1",
			"2. Kọrịntị 1:1",
			"2. Kọr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ijn)", () => {
		assert.equal(p.parse("Kọlọsị 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kọl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ijn)", () => {
		const samples = [
			"Kọlọsị 1:1",
			"Kọl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ijn)", () => {
		assert.equal(p.parse("Galesiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ijn)", () => {
		const samples = [
			"Galesiya 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ijn)", () => {
		assert.equal(p.parse("Ẹfisọsị 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ẹfi 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ijn)", () => {
		const samples = [
			"Ẹfisọsị 1:1",
			"Ẹfi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ijn)", () => {
		assert.equal(p.parse("Filipayị 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ijn)", () => {
		const samples = [
			"Filipayị 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ijn)", () => {
		assert.equal(p.parse("1 Tẹsalonịka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tẹs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tẹsalonịka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tẹs 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ijn)", () => {
		const samples = [
			"1 Tẹsalonịka 1:1",
			"1 Tẹs 1:1",
			"1. Tẹsalonịka 1:1",
			"1. Tẹs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ijn)", () => {
		assert.equal(p.parse("2 Tẹsalonịka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tẹs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tẹsalonịka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tẹs 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ijn)", () => {
		const samples = [
			"2 Tẹsalonịka 1:1",
			"2 Tẹs 1:1",
			"2. Tẹsalonịka 1:1",
			"2. Tẹs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ijn)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ijn)", () => {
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
describe("Localized book 2Tim (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ijn)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ijn)", () => {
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
describe("Localized book Titus (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ijn)", () => {
		assert.equal(p.parse("Tayịtọsị 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tay 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ijn)", () => {
		const samples = [
			"Tayịtọsị 1:1",
			"Tay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ijn)", () => {
		assert.equal(p.parse("Filimọnị 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ijn)", () => {
		const samples = [
			"Filimọnị 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ijn)", () => {
		assert.equal(p.parse("Hiburu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hib 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ijn)", () => {
		const samples = [
			"Hiburu 1:1",
			"Hib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ijn)", () => {
		assert.equal(p.parse("Jemụsị 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jem 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ijn)", () => {
		const samples = [
			"Jemụsị 1:1",
			"Jem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ijn)", () => {
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pit 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ijn)", () => {
		const samples = [
			"1 Pita 1:1",
			"1 Pit 1:1",
			"1. Pita 1:1",
			"1. Pit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ijn)", () => {
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pit 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ijn)", () => {
		const samples = [
			"2 Pita 1:1",
			"2 Pit 1:1",
			"2. Pita 1:1",
			"2. Pit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ijn)", () => {
		assert.equal(p.parse("Judu 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ijn)", () => {
		const samples = [
			"Judu 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle translations (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (ijn)", () => {
		assert.deepEqual(p.parse("Lev 1 (KBTP)").osis_and_translations(), [["Lev.1","KBTP"]]);
	});
});
describe("Parser helper should handle book ranges (ijn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ijn)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jọnị - 3 Jọnị").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jọnị – 3 Jọnị").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jọnị — 3 Jọnị").osis(), "1John.1-3John.1");
	});
});
