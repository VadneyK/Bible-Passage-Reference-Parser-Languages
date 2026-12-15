import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/hnn.js";

describe("Localized book Gen (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (hnn)", () => {
		assert.equal(p.parse("Gimpuunan 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gim. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (hnn)", () => {
		const samples = [
			"Gimpuunan 1:1",
			"Gim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (hnn)", () => {
		assert.equal(p.parse("Pag-ighit 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Pag. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (hnn)", () => {
		const samples = [
			"Pag-ighit 1:1",
			"Pag. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (hnn)", () => {
		assert.equal(p.parse("Libitiku 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lib. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (hnn)", () => {
		const samples = [
			"Libitiku 1:1",
			"Lib. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (hnn)", () => {
		assert.equal(p.parse("Bilang 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Bil. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (hnn)", () => {
		const samples = [
			"Bilang 1:1",
			"Bil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (hnn)", () => {
		assert.equal(p.parse("Karukuan 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (hnn)", () => {
		const samples = [
			"Karukuan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (hnn)", () => {
		assert.equal(p.parse("Ipinakakit 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (hnn)", () => {
		const samples = [
			"Ipinakakit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (hnn)", () => {
		assert.equal(p.parse("Diyuturunumiyu 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Diyut. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (hnn)", () => {
		const samples = [
			"Diyuturunumiyu 1:1",
			"Diyut. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (hnn)", () => {
		assert.equal(p.parse("Huswi 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (hnn)", () => {
		const samples = [
			"Huswi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (hnn)", () => {
		assert.equal(p.parse("Talaghusay 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Talag. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (hnn)", () => {
		const samples = [
			"Talaghusay 1:1",
			"Talag. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (hnn)", () => {
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (hnn)", () => {
		const samples = [
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (hnn)", () => {
		assert.equal(p.parse("Isayas 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (hnn)", () => {
		const samples = [
			"Isayas 1:1",
			"Isa. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (hnn)", () => {
		assert.equal(p.parse("1 Samwil 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samwil 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (hnn)", () => {
		const samples = [
			"1 Samwil 1:1",
			"1 Sam. 1:1",
			"1. Samwil 1:1",
			"1. Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (hnn)", () => {
		assert.equal(p.parse("2 Samwil 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samwil 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (hnn)", () => {
		const samples = [
			"2 Samwil 1:1",
			"2 Sam. 1:1",
			"2. Samwil 1:1",
			"2. Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (hnn)", () => {
		assert.equal(p.parse("1 Hari 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Hari 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (hnn)", () => {
		const samples = [
			"1 Hari 1:1",
			"1. Hari 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (hnn)", () => {
		assert.equal(p.parse("2 Hari 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Hari 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (hnn)", () => {
		const samples = [
			"2 Hari 1:1",
			"2. Hari 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (hnn)", () => {
		assert.equal(p.parse("1 Krunika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kru. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Krunika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kru. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (hnn)", () => {
		const samples = [
			"1 Krunika 1:1",
			"1 Kru. 1:1",
			"1. Krunika 1:1",
			"1. Kru. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (hnn)", () => {
		assert.equal(p.parse("2 Krunika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kru. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Krunika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kru. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (hnn)", () => {
		const samples = [
			"2 Krunika 1:1",
			"2 Kru. 1:1",
			"2. Krunika 1:1",
			"2. Kru. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (hnn)", () => {
		assert.equal(p.parse("Isra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (hnn)", () => {
		const samples = [
			"Isra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (hnn)", () => {
		assert.equal(p.parse("Nihimyas 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nih. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (hnn)", () => {
		const samples = [
			"Nihimyas 1:1",
			"Nih. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (hnn)", () => {
		assert.equal(p.parse("Istir 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (hnn)", () => {
		const samples = [
			"Istir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (hnn)", () => {
		assert.equal(p.parse("Hub 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (hnn)", () => {
		const samples = [
			"Hub 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (hnn)", () => {
		assert.equal(p.parse("Kabagawan 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (hnn)", () => {
		const samples = [
			"Kabagawan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (hnn)", () => {
		assert.equal(p.parse("Manugtudlu 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (hnn)", () => {
		const samples = [
			"Manugtudlu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (hnn)", () => {
		assert.equal(p.parse("Kanta ni Sulumun 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (hnn)", () => {
		const samples = [
			"Kanta ni Sulumun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (hnn)", () => {
		assert.equal(p.parse("Kanta 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (hnn)", () => {
		const samples = [
			"Kanta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (hnn)", () => {
		assert.equal(p.parse("Hirimyas 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Hir. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (hnn)", () => {
		const samples = [
			"Hirimyas 1:1",
			"Hir. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (hnn)", () => {
		assert.equal(p.parse("Isikil 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (hnn)", () => {
		const samples = [
			"Isikil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (hnn)", () => {
		assert.equal(p.parse("Danyil 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (hnn)", () => {
		const samples = [
			"Danyil 1:1",
			"Dan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (hnn)", () => {
		assert.equal(p.parse("Husyas 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (hnn)", () => {
		const samples = [
			"Husyas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (hnn)", () => {
		assert.equal(p.parse("Huwil 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (hnn)", () => {
		const samples = [
			"Huwil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (hnn)", () => {
		assert.equal(p.parse("Amus 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (hnn)", () => {
		const samples = [
			"Amus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (hnn)", () => {
		assert.equal(p.parse("Ubadyas 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (hnn)", () => {
		const samples = [
			"Ubadyas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (hnn)", () => {
		assert.equal(p.parse("Hunas 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (hnn)", () => {
		const samples = [
			"Hunas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (hnn)", () => {
		assert.equal(p.parse("Mikas 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (hnn)", () => {
		const samples = [
			"Mikas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (hnn)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (hnn)", () => {
		const samples = [
			"Nahum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (hnn)", () => {
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (hnn)", () => {
		const samples = [
			"Habakuk 1:1",
			"Hab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (hnn)", () => {
		assert.equal(p.parse("Sipanyas 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sip. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (hnn)", () => {
		const samples = [
			"Sipanyas 1:1",
			"Sip. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (hnn)", () => {
		assert.equal(p.parse("Hagay 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (hnn)", () => {
		const samples = [
			"Hagay 1:1",
			"Hag. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (hnn)", () => {
		assert.equal(p.parse("Sakaryas 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sak. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (hnn)", () => {
		const samples = [
			"Sakaryas 1:1",
			"Sak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (hnn)", () => {
		assert.equal(p.parse("Malakyas 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (hnn)", () => {
		const samples = [
			"Malakyas 1:1",
			"Mal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (hnn)", () => {
		assert.equal(p.parse("Matiyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (hnn)", () => {
		const samples = [
			"Matiyu 1:1",
			"Mat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (hnn)", () => {
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (hnn)", () => {
		const samples = [
			"Markus 1:1",
			"Mk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (hnn)", () => {
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (hnn)", () => {
		const samples = [
			"Lukas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (hnn)", () => {
		assert.equal(p.parse("1 Huwan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Hu. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Huwan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Hu. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (hnn)", () => {
		const samples = [
			"1 Huwan 1:1",
			"1 Hu. 1:1",
			"1. Huwan 1:1",
			"1. Hu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (hnn)", () => {
		assert.equal(p.parse("2 Huwan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Hu. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Huwan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Hu. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (hnn)", () => {
		const samples = [
			"2 Huwan 1:1",
			"2 Hu. 1:1",
			"2. Huwan 1:1",
			"2. Hu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (hnn)", () => {
		assert.equal(p.parse("3 Huwan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Hu. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Huwan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Hu. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (hnn)", () => {
		const samples = [
			"3 Huwan 1:1",
			"3 Hu. 1:1",
			"3. Huwan 1:1",
			"3. Hu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (hnn)", () => {
		assert.equal(p.parse("Huwan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Hu. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (hnn)", () => {
		const samples = [
			"Huwan 1:1",
			"Hu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (hnn)", () => {
		assert.equal(p.parse("Binwat 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Bin. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (hnn)", () => {
		const samples = [
			"Binwat 1:1",
			"Bin. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (hnn)", () => {
		assert.equal(p.parse("Ruma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (hnn)", () => {
		const samples = [
			"Ruma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (hnn)", () => {
		assert.equal(p.parse("1 Kurintu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kur. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kurintu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kur. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (hnn)", () => {
		const samples = [
			"1 Kurintu 1:1",
			"1 Kur. 1:1",
			"1. Kurintu 1:1",
			"1. Kur. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (hnn)", () => {
		assert.equal(p.parse("2 Kurintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kur. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kurintu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kur. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (hnn)", () => {
		const samples = [
			"2 Kurintu 1:1",
			"2 Kur. 1:1",
			"2. Kurintu 1:1",
			"2. Kur. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (hnn)", () => {
		assert.equal(p.parse("Kulusas 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kul. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (hnn)", () => {
		const samples = [
			"Kulusas 1:1",
			"Kul. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (hnn)", () => {
		assert.equal(p.parse("Galasya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (hnn)", () => {
		const samples = [
			"Galasya 1:1",
			"Gal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (hnn)", () => {
		assert.equal(p.parse("Ipisu 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (hnn)", () => {
		const samples = [
			"Ipisu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (hnn)", () => {
		assert.equal(p.parse("Pilipus 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (hnn)", () => {
		const samples = [
			"Pilipus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (hnn)", () => {
		assert.equal(p.parse("1 Tisalunika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tis. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tisalunika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tis. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (hnn)", () => {
		const samples = [
			"1 Tisalunika 1:1",
			"1 Tis. 1:1",
			"1. Tisalunika 1:1",
			"1. Tis. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (hnn)", () => {
		assert.equal(p.parse("2 Tisalunika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tis. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tisalunika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tis. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (hnn)", () => {
		const samples = [
			"2 Tisalunika 1:1",
			"2 Tis. 1:1",
			"2. Tisalunika 1:1",
			"2. Tis. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (hnn)", () => {
		assert.equal(p.parse("1 Timutiyu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timutiyu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (hnn)", () => {
		const samples = [
			"1 Timutiyu 1:1",
			"1 Tim. 1:1",
			"1. Timutiyu 1:1",
			"1. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (hnn)", () => {
		assert.equal(p.parse("2 Timutiyu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timutiyu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (hnn)", () => {
		const samples = [
			"2 Timutiyu 1:1",
			"2 Tim. 1:1",
			"2. Timutiyu 1:1",
			"2. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (hnn)", () => {
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (hnn)", () => {
		const samples = [
			"Titu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (hnn)", () => {
		assert.equal(p.parse("Pilimun 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pil. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (hnn)", () => {
		const samples = [
			"Pilimun 1:1",
			"Pil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (hnn)", () => {
		assert.equal(p.parse("Hibriyu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hib. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (hnn)", () => {
		const samples = [
			"Hibriyu 1:1",
			"Hib. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (hnn)", () => {
		assert.equal(p.parse("Santiyagu 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("San. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (hnn)", () => {
		const samples = [
			"Santiyagu 1:1",
			"San. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (hnn)", () => {
		assert.equal(p.parse("1 Pidru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pidru 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (hnn)", () => {
		const samples = [
			"1 Pidru 1:1",
			"1. Pidru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (hnn)", () => {
		assert.equal(p.parse("2 Pidru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pidru 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (hnn)", () => {
		const samples = [
			"2 Pidru 1:1",
			"2. Pidru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (hnn)", () => {
		assert.equal(p.parse("Hudas 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (hnn)", () => {
		const samples = [
			"Hudas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (hnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (hnn)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Huwan - 3 Huwan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Huwan – 3 Huwan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Huwan — 3 Huwan").osis(), "1John.1-3John.1");
	});
});
