import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nia.js";

describe("Localized book Gen (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (nia)", () => {
		assert.equal(p.parse("Soera Moze I. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Moz. I. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (nia)", () => {
		const samples = [
			"Soera Moze I. 1:1",
			"Moz. I. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (nia)", () => {
		assert.equal(p.parse("Soera Moze II. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Moz. II. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (nia)", () => {
		const samples = [
			"Soera Moze II. 1:1",
			"Moz. II. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (nia)", () => {
		assert.equal(p.parse("Soera Moze III. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Moz. III. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (nia)", () => {
		const samples = [
			"Soera Moze III. 1:1",
			"Moz. III. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (nia)", () => {
		assert.equal(p.parse("Soera Moze IV. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Moz. IV. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (nia)", () => {
		const samples = [
			"Soera Moze IV. 1:1",
			"Moz. IV. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (nia)", () => {
		assert.equal(p.parse("Ngenoengenoe Jeremia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Ngj. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (nia)", () => {
		const samples = [
			"Ngenoengenoe Jeremia 1:1",
			"Ngj. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nia)", () => {
		assert.equal(p.parse("Famaʼeleʼõ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Fam. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nia)", () => {
		const samples = [
			"Famaʼeleʼõ 1:1",
			"Fam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (nia)", () => {
		assert.equal(p.parse("Soera Moze V. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Moz. V. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (nia)", () => {
		const samples = [
			"Soera Moze V. 1:1",
			"Moz. V. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (nia)", () => {
		assert.equal(p.parse("Soera Josoea 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (nia)", () => {
		const samples = [
			"Soera Josoea 1:1",
			"Jos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (nia)", () => {
		assert.equal(p.parse("Soera Zangoehoekoe 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Zang. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (nia)", () => {
		const samples = [
			"Soera Zangoehoekoe 1:1",
			"Zang. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (nia)", () => {
		assert.equal(p.parse("Soera Roeti 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Roet. 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (nia)", () => {
		const samples = [
			"Soera Roeti 1:1",
			"Roet. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (nia)", () => {
		assert.equal(p.parse("Soera Jesaja 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jes. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (nia)", () => {
		const samples = [
			"Soera Jesaja 1:1",
			"Jes. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (nia)", () => {
		assert.equal(p.parse("Soera Zamoeëli I. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Sam. I. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (nia)", () => {
		const samples = [
			"Soera Zamoeëli I. 1:1",
			"Sam. I. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (nia)", () => {
		assert.equal(p.parse("Soera Zamoeëli II. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Sam. II. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (nia)", () => {
		const samples = [
			"Soera Zamoeëli II. 1:1",
			"Sam. II. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (nia)", () => {
		assert.equal(p.parse("Soera Razo I. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Raz. I. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (nia)", () => {
		const samples = [
			"Soera Razo I. 1:1",
			"Raz. I. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (nia)", () => {
		assert.equal(p.parse("Soera Razo II. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Raz. II. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (nia)", () => {
		const samples = [
			"Soera Razo II. 1:1",
			"Raz. II. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (nia)", () => {
		assert.equal(p.parse("Soera Ngaʼõtõ I. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Ngaʼõt. I. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (nia)", () => {
		const samples = [
			"Soera Ngaʼõtõ I. 1:1",
			"Ngaʼõt. I. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (nia)", () => {
		assert.equal(p.parse("Soera Ngaʼõtõ II. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Ngaʼõt. II. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (nia)", () => {
		const samples = [
			"Soera Ngaʼõtõ II. 1:1",
			"Ngaʼõt. II. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (nia)", () => {
		assert.equal(p.parse("Soera Gesera 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Eser. 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (nia)", () => {
		const samples = [
			"Soera Gesera 1:1",
			"Eser. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (nia)", () => {
		assert.equal(p.parse("Soera Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehem. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (nia)", () => {
		const samples = [
			"Soera Nehemia 1:1",
			"Nehem. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (nia)", () => {
		assert.equal(p.parse("Soera Gesitera 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esit. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (nia)", () => {
		const samples = [
			"Soera Gesitera 1:1",
			"Esit. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (nia)", () => {
		assert.equal(p.parse("Soera Jobi 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job. 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (nia)", () => {
		const samples = [
			"Soera Jobi 1:1",
			"Job. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (nia)", () => {
		assert.equal(p.parse("Soera Gamaedola 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Amd. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (nia)", () => {
		const samples = [
			"Soera Gamaedola 1:1",
			"Amd. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (nia)", () => {
		assert.equal(p.parse("Soera Zangombacha 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Sang. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (nia)", () => {
		const samples = [
			"Soera Zangombacha 1:1",
			"Sang. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (nia)", () => {
		assert.equal(p.parse("Sinoenõ Seboea 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Sin. S. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (nia)", () => {
		const samples = [
			"Sinoenõ Seboea 1:1",
			"Sin. S. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (nia)", () => {
		assert.equal(p.parse("Soera Zinoenõ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sin. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (nia)", () => {
		const samples = [
			"Soera Zinoenõ 1:1",
			"Sin. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (nia)", () => {
		assert.equal(p.parse("Soera Jeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (nia)", () => {
		const samples = [
			"Soera Jeremia 1:1",
			"Jer. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (nia)", () => {
		assert.equal(p.parse("Soera Hezekiëli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hez. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (nia)", () => {
		const samples = [
			"Soera Hezekiëli 1:1",
			"Hez. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (nia)", () => {
		assert.equal(p.parse("Soera Daniëli 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (nia)", () => {
		const samples = [
			"Soera Daniëli 1:1",
			"Dan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (nia)", () => {
		assert.equal(p.parse("Soera Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (nia)", () => {
		const samples = [
			"Soera Hosea 1:1",
			"Hos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (nia)", () => {
		assert.equal(p.parse("Soera Joëli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joël. 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (nia)", () => {
		const samples = [
			"Soera Joëli 1:1",
			"Joël. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (nia)", () => {
		assert.equal(p.parse("Soera Gamosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (nia)", () => {
		const samples = [
			"Soera Gamosi 1:1",
			"Amos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (nia)", () => {
		assert.equal(p.parse("Soera Gobadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (nia)", () => {
		const samples = [
			"Soera Gobadia 1:1",
			"Obad. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (nia)", () => {
		assert.equal(p.parse("Soera Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon. 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (nia)", () => {
		const samples = [
			"Soera Jona 1:1",
			"Jon. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (nia)", () => {
		assert.equal(p.parse("Soera Micha 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mich. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (nia)", () => {
		const samples = [
			"Soera Micha 1:1",
			"Mich. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (nia)", () => {
		assert.equal(p.parse("Soera Nachoemi 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nach. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (nia)", () => {
		const samples = [
			"Soera Nachoemi 1:1",
			"Nach. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (nia)", () => {
		assert.equal(p.parse("Soera Habakoeki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (nia)", () => {
		const samples = [
			"Soera Habakoeki 1:1",
			"Hab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (nia)", () => {
		assert.equal(p.parse("Soera Zefania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (nia)", () => {
		const samples = [
			"Soera Zefania 1:1",
			"Sef. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (nia)", () => {
		assert.equal(p.parse("Soera Hagaʼi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (nia)", () => {
		const samples = [
			"Soera Hagaʼi 1:1",
			"Hag. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (nia)", () => {
		assert.equal(p.parse("Soera Zacharia 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sach. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (nia)", () => {
		const samples = [
			"Soera Zacharia 1:1",
			"Sach. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (nia)", () => {
		assert.equal(p.parse("Soera Maleachi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (nia)", () => {
		const samples = [
			"Soera Maleachi 1:1",
			"Mal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nia)", () => {
		assert.equal(p.parse("Mataio 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nia)", () => {
		const samples = [
			"Mataio 1:1",
			"Mat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nia)", () => {
		assert.equal(p.parse("Mareko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nia)", () => {
		const samples = [
			"Mareko 1:1",
			"Mar. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nia)", () => {
		assert.equal(p.parse("Loek. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Loeka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nia)", () => {
		const samples = [
			"Loek. 1:1",
			"Loeka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nia)", () => {
		assert.equal(p.parse("Johane I. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Joh. I. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nia)", () => {
		const samples = [
			"Johane I. 1:1",
			"Joh. I. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nia)", () => {
		assert.equal(p.parse("Johane II. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Joh. II. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nia)", () => {
		const samples = [
			"Johane II. 1:1",
			"Joh. II. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nia)", () => {
		assert.equal(p.parse("Johane III. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Joh. III. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nia)", () => {
		const samples = [
			"Johane III. 1:1",
			"Joh. III. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nia)", () => {
		assert.equal(p.parse("Johane 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joh. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nia)", () => {
		const samples = [
			"Johane 1:1",
			"Joh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nia)", () => {
		assert.equal(p.parse("Halõw̃õ Zinenge 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hal. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nia)", () => {
		const samples = [
			"Halõw̃õ Zinenge 1:1",
			"Hal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nia)", () => {
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nia)", () => {
		const samples = [
			"Rom. 1:1",
			"Roma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nia)", () => {
		assert.equal(p.parse("Korindro I. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kor. I. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nia)", () => {
		const samples = [
			"Korindro I. 1:1",
			"Kor. I. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nia)", () => {
		assert.equal(p.parse("Korindro II. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Kor. II. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nia)", () => {
		const samples = [
			"Korindro II. 1:1",
			"Kor. II. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nia)", () => {
		assert.equal(p.parse("Kolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nia)", () => {
		const samples = [
			"Kolose 1:1",
			"Kol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nia)", () => {
		assert.equal(p.parse("Galatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nia)", () => {
		const samples = [
			"Galatia 1:1",
			"Gal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nia)", () => {
		assert.equal(p.parse("Efes. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efeso 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nia)", () => {
		const samples = [
			"Efes. 1:1",
			"Efeso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nia)", () => {
		assert.equal(p.parse("Filifi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nia)", () => {
		const samples = [
			"Filifi 1:1",
			"Fil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nia)", () => {
		assert.equal(p.parse("Tesalonika I. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tes. I. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nia)", () => {
		const samples = [
			"Tesalonika I. 1:1",
			"Tes. I. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nia)", () => {
		assert.equal(p.parse("Tesalonika II. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tes. II. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nia)", () => {
		const samples = [
			"Tesalonika II. 1:1",
			"Tes. II. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nia)", () => {
		assert.equal(p.parse("Timoteo I. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Tim. I. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nia)", () => {
		const samples = [
			"Timoteo I. 1:1",
			"Tim. I. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nia)", () => {
		assert.equal(p.parse("Timoteo II. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Tim. II 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nia)", () => {
		const samples = [
			"Timoteo II. 1:1",
			"Tim. II 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nia)", () => {
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nia)", () => {
		const samples = [
			"Tit. 1:1",
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nia)", () => {
		assert.equal(p.parse("Filemo 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nia)", () => {
		const samples = [
			"Filemo 1:1",
			"Flm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nia)", () => {
		assert.equal(p.parse("Heberaio 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nia)", () => {
		const samples = [
			"Heberaio 1:1",
			"Heb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nia)", () => {
		assert.equal(p.parse("Jakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nia)", () => {
		const samples = [
			"Jakobo 1:1",
			"Jak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nia)", () => {
		assert.equal(p.parse("Fetero I. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Fet. I. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nia)", () => {
		const samples = [
			"Fetero I. 1:1",
			"Fet. I. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nia)", () => {
		assert.equal(p.parse("Fetero II. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Fet. II. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nia)", () => {
		const samples = [
			"Fetero II. 1:1",
			"Fet. II. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nia)", () => {
		assert.equal(p.parse("Joed. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Joeda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nia)", () => {
		const samples = [
			"Joed. 1:1",
			"Joeda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (nia)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nia)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Johane I. - Johane III.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Johane I. – Johane III.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Johane I. — Johane III.").osis(), "1John.1-3John.1");
	});
});
