import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ktb.js";

describe("Localized book Gen (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ktb)", () => {
		assert.equal(p.parse("Qooccanchi Matsaafa 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Qooc. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ktb)", () => {
		const samples = [
			"Qooccanchi Matsaafa 1:1",
			"Qooc. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ktb)", () => {
		assert.equal(p.parse("Fuli Matsaafa 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ful. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ktb)", () => {
		const samples = [
			"Fuli Matsaafa 1:1",
			"Ful. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ktb)", () => {
		assert.equal(p.parse("Leew manni Matsaafa 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Leew. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ktb)", () => {
		const samples = [
			"Leew manni Matsaafa 1:1",
			"Leew. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ktb)", () => {
		assert.equal(p.parse("Wollo Matsaafa 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Wol. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ktb)", () => {
		const samples = [
			"Wollo Matsaafa 1:1",
			"Wol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ktb)", () => {
		assert.equal(p.parse("Aayyeeshsha Matsaafa 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Aay. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ktb)", () => {
		const samples = [
			"Aayyeeshsha Matsaafa 1:1",
			"Aay. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ktb)", () => {
		assert.equal(p.parse("Caakki Matsaafa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Caak. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ktb)", () => {
		const samples = [
			"Caakki Matsaafa 1:1",
			"Caak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ktb)", () => {
		assert.equal(p.parse("Azzazo Matsaafa 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Azz. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ktb)", () => {
		const samples = [
			"Azzazo Matsaafa 1:1",
			"Azz. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ktb)", () => {
		assert.equal(p.parse("Iyyaaso Matsaafa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Iys. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ktb)", () => {
		const samples = [
			"Iyyaaso Matsaafa 1:1",
			"Iys. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ktb)", () => {
		assert.equal(p.parse("Gashshaanni Matsaafa 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Gash. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ktb)", () => {
		const samples = [
			"Gashshaanni Matsaafa 1:1",
			"Gash. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ktb)", () => {
		assert.equal(p.parse("Ruute Matsaafa 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruut. 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ktb)", () => {
		const samples = [
			"Ruute Matsaafa 1:1",
			"Ruut. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ktb)", () => {
		assert.equal(p.parse("Hiraagaancho Issiyaase Matsaafa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Iss. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ktb)", () => {
		const samples = [
			"Hiraagaancho Issiyaase Matsaafa 1:1",
			"Iss. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ktb)", () => {
		assert.equal(p.parse("Saamueele Wona Matsaafa 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Saam. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ktb)", () => {
		const samples = [
			"Saamueele Wona Matsaafa 1:1",
			"1Saam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ktb)", () => {
		assert.equal(p.parse("Saamueele Lanki Matsaafa 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Saam. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ktb)", () => {
		const samples = [
			"Saamueele Lanki Matsaafa 1:1",
			"2Saam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ktb)", () => {
		assert.equal(p.parse("Wommaakka Wona Matsaafa 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Wom. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ktb)", () => {
		const samples = [
			"Wommaakka Wona Matsaafa 1:1",
			"1Wom. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ktb)", () => {
		assert.equal(p.parse("Wommaakka Lanki Matsaafa 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Wom. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ktb)", () => {
		const samples = [
			"Wommaakka Lanki Matsaafa 1:1",
			"2Wom. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ktb)", () => {
		assert.equal(p.parse("Dudubi Wona Matsaafa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Dud. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ktb)", () => {
		const samples = [
			"Dudubi Wona Matsaafa 1:1",
			"1Dud. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ktb)", () => {
		assert.equal(p.parse("Dudubi Lanki Matsaafa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Dud. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ktb)", () => {
		const samples = [
			"Dudubi Lanki Matsaafa 1:1",
			"2Dud. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ktb)", () => {
		assert.equal(p.parse("Izra Matsaafa 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Izr. 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ktb)", () => {
		const samples = [
			"Izra Matsaafa 1:1",
			"Izr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ktb)", () => {
		assert.equal(p.parse("Nahimiya Matsaafa 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nah. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ktb)", () => {
		const samples = [
			"Nahimiya Matsaafa 1:1",
			"Nah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ktb)", () => {
		assert.equal(p.parse("Asteere Matsaafa 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ast. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ktb)", () => {
		const samples = [
			"Asteere Matsaafa 1:1",
			"Ast. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ktb)", () => {
		assert.equal(p.parse("Iyyoobe Matsaafa 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Iyb. 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ktb)", () => {
		const samples = [
			"Iyyoobe Matsaafa 1:1",
			"Iyb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ktb)", () => {
		assert.equal(p.parse("Mazmuri Matsaafa 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Maz. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ktb)", () => {
		const samples = [
			"Mazmuri Matsaafa 1:1",
			"Maz. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ktb)", () => {
		assert.equal(p.parse("Agudiishsha Matsaafa 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Agu. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ktb)", () => {
		const samples = [
			"Agudiishsha Matsaafa 1:1",
			"Agu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ktb)", () => {
		assert.equal(p.parse("Qoorima Matsaafa 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Qoor. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ktb)", () => {
		const samples = [
			"Qoorima Matsaafa 1:1",
			"Qoor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ktb)", () => {
		assert.equal(p.parse("Abba Mazmura 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Amaz. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ktb)", () => {
		const samples = [
			"Abba Mazmura 1:1",
			"Amaz. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ktb)", () => {
		assert.equal(p.parse("Hiraagaancho Ermiyaase Matsaafa 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Erm. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ktb)", () => {
		const samples = [
			"Hiraagaancho Ermiyaase Matsaafa 1:1",
			"Erm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ktb)", () => {
		assert.equal(p.parse("Hiraagaancho Hizqe'eele Matsaafa 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hiz. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ktb)", () => {
		const samples = [
			"Hiraagaancho Hizqe'eele Matsaafa 1:1",
			"Hiz. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ktb)", () => {
		assert.equal(p.parse("Hiraagaancho Daanieele Matsaafa 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Daan. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ktb)", () => {
		const samples = [
			"Hiraagaancho Daanieele Matsaafa 1:1",
			"Daan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ktb)", () => {
		assert.equal(p.parse("Hiraagaancho Hoose'e Matsaafa 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hoos. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ktb)", () => {
		const samples = [
			"Hiraagaancho Hoose'e Matsaafa 1:1",
			"Hoos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ktb)", () => {
		assert.equal(p.parse("Hiraagaancho Iyyoeele Maaxaafa 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Iyl. 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ktb)", () => {
		const samples = [
			"Hiraagaancho Iyyoeele Maaxaafa 1:1",
			"Iyl. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ktb)", () => {
		assert.equal(p.parse("Hiraagaancho Amootse Matsaafa 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ktb)", () => {
		const samples = [
			"Hiraagaancho Amootse Matsaafa 1:1",
			"Amo. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ktb)", () => {
		assert.equal(p.parse("Hiraagaancho Abdiyo Matsaafa 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ktb)", () => {
		const samples = [
			"Hiraagaancho Abdiyo Matsaafa 1:1",
			"Abd. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ktb)", () => {
		assert.equal(p.parse("Hiraagaancho Yoonaase Matsaafa 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yoon. 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ktb)", () => {
		const samples = [
			"Hiraagaancho Yoonaase Matsaafa 1:1",
			"Yoon. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ktb)", () => {
		assert.equal(p.parse("Hiraagaancho Mikkiyaase Matsaafa 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mik. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ktb)", () => {
		const samples = [
			"Hiraagaancho Mikkiyaase Matsaafa 1:1",
			"Mik. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ktb)", () => {
		assert.equal(p.parse("Hiraagaancho Naahoome Matsaafa 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naah. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ktb)", () => {
		const samples = [
			"Hiraagaancho Naahoome Matsaafa 1:1",
			"Naah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ktb)", () => {
		assert.equal(p.parse("Hiraagaancho Imbaaqoome Matsaafa 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Imb. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ktb)", () => {
		const samples = [
			"Hiraagaancho Imbaaqoome Matsaafa 1:1",
			"Imb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ktb)", () => {
		assert.equal(p.parse("Hiraagaancho Sofooniyaase Matsaafa 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ktb)", () => {
		const samples = [
			"Hiraagaancho Sofooniyaase Matsaafa 1:1",
			"Sof. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ktb)", () => {
		assert.equal(p.parse("Hiraagaancho Haage Matsaafa 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haag. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ktb)", () => {
		const samples = [
			"Hiraagaancho Haage Matsaafa 1:1",
			"Haag. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ktb)", () => {
		assert.equal(p.parse("Hiraagaancho Zakkaariyaase Matsaafa 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ktb)", () => {
		const samples = [
			"Hiraagaancho Zakkaariyaase Matsaafa 1:1",
			"Zak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ktb)", () => {
		assert.equal(p.parse("Hiraagaancho Milkiyaase Matsaafa 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mil. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ktb)", () => {
		const samples = [
			"Hiraagaancho Milkiyaase Matsaafa 1:1",
			"Mil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ktb)", () => {
		assert.equal(p.parse("Maatoose Mishiraachchi Matsaafa 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Maat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ktb)", () => {
		const samples = [
			"Maatoose Mishiraachchi Matsaafa 1:1",
			"Maat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ktb)", () => {
		assert.equal(p.parse("Maarqoose Mishiraachchi Matsaafa 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Maar. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ktb)", () => {
		const samples = [
			"Maarqoose Mishiraachchi Matsaafa 1:1",
			"Maar. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ktb)", () => {
		assert.equal(p.parse("Luqaase Mishiraachchi Matsaafa 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luq. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ktb)", () => {
		const samples = [
			"Luqaase Mishiraachchi Matsaafa 1:1",
			"Luq. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ktb)", () => {
		assert.equal(p.parse("Yohaannise Wona Sohinuta 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Yoh. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ktb)", () => {
		const samples = [
			"Yohaannise Wona Sohinuta 1:1",
			"1Yoh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ktb)", () => {
		assert.equal(p.parse("Yohaannise Lanki Sohinuta 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Yoh. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ktb)", () => {
		const samples = [
			"Yohaannise Lanki Sohinuta 1:1",
			"2Yoh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ktb)", () => {
		assert.equal(p.parse("Yohaannise Sakki Sohinuta 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yoh. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ktb)", () => {
		const samples = [
			"Yohaannise Sakki Sohinuta 1:1",
			"3Yoh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ktb)", () => {
		assert.equal(p.parse("Yohaannise Mishiraachchi Matsaafa 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ktb)", () => {
		const samples = [
			"Yohaannise Mishiraachchi Matsaafa 1:1",
			"Yoh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ktb)", () => {
		assert.equal(p.parse("Soqqamaanni Huje Matsaafa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Soq. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ktb)", () => {
		const samples = [
			"Soqqamaanni Huje Matsaafa 1:1",
			"Soq. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ktb)", () => {
		assert.equal(p.parse("Roome Sohinuta 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Room. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ktb)", () => {
		const samples = [
			"Roome Sohinuta 1:1",
			"Room. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ktb)", () => {
		assert.equal(p.parse("Qorontoosi Wona Sohinuta 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Qor. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ktb)", () => {
		const samples = [
			"Qorontoosi Wona Sohinuta 1:1",
			"1Qor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ktb)", () => {
		assert.equal(p.parse("Qorontoosi Lanki Sohinuta 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Qor. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ktb)", () => {
		const samples = [
			"Qorontoosi Lanki Sohinuta 1:1",
			"2Qor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ktb)", () => {
		assert.equal(p.parse("Qollaasiyaasi Sohinuta 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Qol. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ktb)", () => {
		const samples = [
			"Qollaasiyaasi Sohinuta 1:1",
			"Qol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ktb)", () => {
		assert.equal(p.parse("Galaatiyi Sohinuta 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ktb)", () => {
		const samples = [
			"Galaatiyi Sohinuta 1:1",
			"Gal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ktb)", () => {
		assert.equal(p.parse("Efesooni Sohinuta 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efn. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ktb)", () => {
		const samples = [
			"Efesooni Sohinuta 1:1",
			"Efn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ktb)", () => {
		assert.equal(p.parse("Filiphsuusi Sohinuta 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flph. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ktb)", () => {
		const samples = [
			"Filiphsuusi Sohinuta 1:1",
			"Flph. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ktb)", () => {
		assert.equal(p.parse("Tasaloonqe Wona Sohinuta 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tas. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ktb)", () => {
		const samples = [
			"Tasaloonqe Wona Sohinuta 1:1",
			"1Tas. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ktb)", () => {
		assert.equal(p.parse("Tasaloonqe Lanki Sohinta 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tas. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ktb)", () => {
		const samples = [
			"Tasaloonqe Lanki Sohinta 1:1",
			"2Tas. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ktb)", () => {
		assert.equal(p.parse("Ximaatoose Wona Sohinuta 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Xim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ktb)", () => {
		const samples = [
			"Ximaatoose Wona Sohinuta 1:1",
			"1Xim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ktb)", () => {
		assert.equal(p.parse("Ximaatoose Lanki Sohinuta 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Xim. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ktb)", () => {
		const samples = [
			"Ximaatoose Lanki Sohinuta 1:1",
			"2Xim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ktb)", () => {
		assert.equal(p.parse("Tiito Sohinuta 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tiit. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ktb)", () => {
		const samples = [
			"Tiito Sohinuta 1:1",
			"Tiit. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ktb)", () => {
		assert.equal(p.parse("Filimoone Sohinuta 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ktb)", () => {
		const samples = [
			"Filimoone Sohinuta 1:1",
			"Flm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ktb)", () => {
		assert.equal(p.parse("Ibr manni Sohinuta 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibr. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ktb)", () => {
		const samples = [
			"Ibr manni Sohinuta 1:1",
			"Ibr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ktb)", () => {
		assert.equal(p.parse("Yaaqoobe Sohinuta 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaaq. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ktb)", () => {
		const samples = [
			"Yaaqoobe Sohinuta 1:1",
			"Yaaq. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ktb)", () => {
		assert.equal(p.parse("Pheexiroose Wona Sohinuta 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pheex. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ktb)", () => {
		const samples = [
			"Pheexiroose Wona Sohinuta 1:1",
			"1Pheex. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ktb)", () => {
		assert.equal(p.parse("Pheexroose Lanki Sohinuta 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pheex. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ktb)", () => {
		const samples = [
			"Pheexroose Lanki Sohinuta 1:1",
			"2Pheex. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ktb)", () => {
		assert.equal(p.parse("Yihudi Sohinuta 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yih. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ktb)", () => {
		const samples = [
			"Yihudi Sohinuta 1:1",
			"Yih. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ktb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ktb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yohaannise Wona Sohinuta - Yohaannise Sakki Sohinuta").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yohaannise Wona Sohinuta – Yohaannise Sakki Sohinuta").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yohaannise Wona Sohinuta — Yohaannise Sakki Sohinuta").osis(), "1John.1-3John.1");
	});
});
