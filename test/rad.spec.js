import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/rad.js";

describe("Localized book Gen (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (rad)", () => {
		assert.equal(p.parse("Klei Mphŭn Dơ̆ng 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Kmd 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (rad)", () => {
		const samples = [
			"Klei Mphŭn Dơ̆ng 1:1",
			"Kmd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (rad)", () => {
		assert.equal(p.parse("Klei Kbiă 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kkbiă 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (rad)", () => {
		const samples = [
			"Klei Kbiă 1:1",
			"Kkbiă 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (rad)", () => {
		assert.equal(p.parse("Bruă Lêwi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lêwi 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (rad)", () => {
		const samples = [
			"Bruă Lêwi 1:1",
			"Lêwi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (rad)", () => {
		assert.equal(p.parse("Klei Yap 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kyap 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (rad)", () => {
		const samples = [
			"Klei Yap 1:1",
			"Kyap 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (rad)", () => {
		assert.equal(p.parse("Klei Čŏk Hia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kčhia 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (rad)", () => {
		const samples = [
			"Klei Čŏk Hia 1:1",
			"Kčhia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (rad)", () => {
		assert.equal(p.parse("Klei Bi Êdah 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Kbêdah 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (rad)", () => {
		const samples = [
			"Klei Bi Êdah 1:1",
			"Kbêdah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (rad)", () => {
		assert.equal(p.parse("Klei Mtô Mñă Klei Bhiăn 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Kmñă 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (rad)", () => {
		const samples = [
			"Klei Mtô Mñă Klei Bhiăn 1:1",
			"Kmñă 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (rad)", () => {
		assert.equal(p.parse("Y-Yôsuê 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yôsuê 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (rad)", () => {
		const samples = [
			"Y-Yôsuê 1:1",
			"Yôsuê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (rad)", () => {
		assert.equal(p.parse("Phung Khua Phat Kđi 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Kpkđi 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (rad)", () => {
		const samples = [
			"Phung Khua Phat Kđi 1:1",
			"Kpkđi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (rad)", () => {
		assert.equal(p.parse("H'Rut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (rad)", () => {
		const samples = [
			"H'Rut 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (rad)", () => {
		assert.equal(p.parse("Y-Êsai 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Êsai 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (rad)", () => {
		const samples = [
			"Y-Êsai 1:1",
			"Êsai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (rad)", () => {
		assert.equal(p.parse("I Y-Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Y-Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (rad)", () => {
		const samples = [
			"I Y-Samuel 1:1",
			"I Sam 1:1",
			"I. Y-Samuel 1:1",
			"I. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (rad)", () => {
		assert.equal(p.parse("II Y-samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Y-samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (rad)", () => {
		const samples = [
			"II Y-samuel 1:1",
			"II Sam 1:1",
			"II. Y-samuel 1:1",
			"II. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (rad)", () => {
		assert.equal(p.parse("I Bruă Mtao 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Mtao 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Bruă Mtao 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Mtao 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (rad)", () => {
		const samples = [
			"I Bruă Mtao 1:1",
			"I Mtao 1:1",
			"I. Bruă Mtao 1:1",
			"I. Mtao 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (rad)", () => {
		assert.equal(p.parse("II Bruă Mtao 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Mtao 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Bruă Mtao 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Mtao 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (rad)", () => {
		const samples = [
			"II Bruă Mtao 1:1",
			"II Mtao 1:1",
			"II. Bruă Mtao 1:1",
			"II. Mtao 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (rad)", () => {
		assert.equal(p.parse("I Klei Yăl Dliê 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Kyd 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Klei Yăl Dliê 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Kyd 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (rad)", () => {
		const samples = [
			"I Klei Yăl Dliê 1:1",
			"I Kyd 1:1",
			"I. Klei Yăl Dliê 1:1",
			"I. Kyd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (rad)", () => {
		assert.equal(p.parse("II Klei Yăl Dliê 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Kyd 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Klei Yăl Dliê 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Kyd 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (rad)", () => {
		const samples = [
			"II Klei Yăl Dliê 1:1",
			"II Kyd 1:1",
			"II. Klei Yăl Dliê 1:1",
			"II. Kyd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (rad)", () => {
		assert.equal(p.parse("Y-Êsra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Êsra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (rad)", () => {
		const samples = [
			"Y-Êsra 1:1",
			"Êsra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (rad)", () => {
		assert.equal(p.parse("Y-Nêhêmi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nêhê 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (rad)", () => {
		const samples = [
			"Y-Nêhêmi 1:1",
			"Nêhê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (rad)", () => {
		assert.equal(p.parse("H'Êsther 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Êst 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (rad)", () => {
		const samples = [
			"H'Êsther 1:1",
			"Êst 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (rad)", () => {
		assert.equal(p.parse("Y-Yôp 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Yôp 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (rad)", () => {
		const samples = [
			"Y-Yôp 1:1",
			"Yôp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (rad)", () => {
		assert.equal(p.parse("Klei Mmuñ Hđăp 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Kmh 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (rad)", () => {
		const samples = [
			"Klei Mmuñ Hđăp 1:1",
			"Kmh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (rad)", () => {
		assert.equal(p.parse("Klei Bi Hriêng 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Kbh 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (rad)", () => {
		const samples = [
			"Klei Bi Hriêng 1:1",
			"Kbh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (rad)", () => {
		assert.equal(p.parse("Khua Pô Mtô 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kpm 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (rad)", () => {
		const samples = [
			"Khua Pô Mtô 1:1",
			"Kpm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (rad)", () => {
		assert.equal(p.parse("Klei Mmuñ Siam Hĭn 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Kmsh 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (rad)", () => {
		const samples = [
			"Klei Mmuñ Siam Hĭn 1:1",
			"Kmsh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (rad)", () => {
		assert.equal(p.parse("Y-Yêrêmi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yêr 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (rad)", () => {
		const samples = [
			"Y-Yêrêmi 1:1",
			"Yêr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (rad)", () => {
		assert.equal(p.parse("Y-Êsêkiêl 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Êsê 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (rad)", () => {
		const samples = [
			"Y-Êsêkiêl 1:1",
			"Êsê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (rad)", () => {
		assert.equal(p.parse("Y-Đaniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Đan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (rad)", () => {
		const samples = [
			"Y-Đaniel 1:1",
			"Đan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (rad)", () => {
		assert.equal(p.parse("Y-Ôsê 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ôsê 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (rad)", () => {
		const samples = [
			"Y-Ôsê 1:1",
			"Ôsê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (rad)", () => {
		assert.equal(p.parse("Y-Yôel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yôel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (rad)", () => {
		const samples = [
			"Y-Yôel 1:1",
			"Yôel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (rad)", () => {
		assert.equal(p.parse("Y-Amôs 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amôs 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (rad)", () => {
		const samples = [
			"Y-Amôs 1:1",
			"Amôs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (rad)", () => {
		assert.equal(p.parse("Y-Apđia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Apđia 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (rad)", () => {
		const samples = [
			"Y-Apđia 1:1",
			"Apđia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (rad)", () => {
		assert.equal(p.parse("Y-Yôna 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yôna 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (rad)", () => {
		const samples = [
			"Y-Yôna 1:1",
			"Yôna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (rad)", () => {
		assert.equal(p.parse("Y-Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (rad)", () => {
		const samples = [
			"Y-Mika 1:1",
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (rad)", () => {
		assert.equal(p.parse("Y-Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (rad)", () => {
		const samples = [
			"Y-Nahum 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (rad)", () => {
		assert.equal(p.parse("Y-Haƀakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Haƀa 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (rad)", () => {
		const samples = [
			"Y-Haƀakuk 1:1",
			"Haƀa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (rad)", () => {
		assert.equal(p.parse("Y-Sôphôni 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sôphô 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (rad)", () => {
		const samples = [
			"Y-Sôphôni 1:1",
			"Sôphô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (rad)", () => {
		assert.equal(p.parse("Y-Agê 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Agê 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (rad)", () => {
		const samples = [
			"Y-Agê 1:1",
			"Agê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (rad)", () => {
		assert.equal(p.parse("Y-Sakari 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Saka 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (rad)", () => {
		const samples = [
			"Y-Sakari 1:1",
			"Saka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (rad)", () => {
		assert.equal(p.parse("Y-Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mala 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (rad)", () => {
		const samples = [
			"Y-Malaki 1:1",
			"Mala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (rad)", () => {
		assert.equal(p.parse("Y-Mathiơ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (rad)", () => {
		const samples = [
			"Y-Mathiơ 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (rad)", () => {
		assert.equal(p.parse("Y-Markôs 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (rad)", () => {
		const samples = [
			"Y-Markôs 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (rad)", () => {
		assert.equal(p.parse("Y-Luk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (rad)", () => {
		const samples = [
			"Y-Luk 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (rad)", () => {
		assert.equal(p.parse("III Y-yôhan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Yôh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (rad)", () => {
		const samples = [
			"III Y-yôhan 1:1",
			"III Yôh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (rad)", () => {
		assert.equal(p.parse("I Y-Yôhan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Yôh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Y-Yôhan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Yôh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (rad)", () => {
		const samples = [
			"I Y-Yôhan 1:1",
			"I Yôh 1:1",
			"I. Y-Yôhan 1:1",
			"I. Yôh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (rad)", () => {
		assert.equal(p.parse("Y-Yôhan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yôh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (rad)", () => {
		const samples = [
			"Y-Yôhan 1:1",
			"Yôh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (rad)", () => {
		assert.equal(p.parse("II Y-yôhan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Yôh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Y-yôhan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Yôh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (rad)", () => {
		const samples = [
			"II Y-yôhan 1:1",
			"II Yôh 1:1",
			"II. Y-yôhan 1:1",
			"II. Yôh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (rad)", () => {
		assert.equal(p.parse("Bruă Phung Khua Ƀĭng Kna 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Bƀk 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (rad)", () => {
		const samples = [
			"Bruă Phung Khua Ƀĭng Kna 1:1",
			"Bƀk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (rad)", () => {
		assert.equal(p.parse("Rôm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (rad)", () => {
		const samples = [
			"Rôm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (rad)", () => {
		assert.equal(p.parse("I Kôrantô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kôr 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kôrantô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kôr 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (rad)", () => {
		const samples = [
			"I Kôrantô 1:1",
			"I Kôr 1:1",
			"I. Kôrantô 1:1",
			"I. Kôr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (rad)", () => {
		assert.equal(p.parse("II Kôrantô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kôr 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kôrantô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kôr 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (rad)", () => {
		const samples = [
			"II Kôrantô 1:1",
			"II Kôr 1:1",
			"II. Kôrantô 1:1",
			"II. Kôr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (rad)", () => {
		assert.equal(p.parse("Kôlôs 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kôl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (rad)", () => {
		const samples = [
			"Kôlôs 1:1",
			"Kôl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (rad)", () => {
		assert.equal(p.parse("Galati 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (rad)", () => {
		const samples = [
			"Galati 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (rad)", () => {
		assert.equal(p.parse("Êphêsô 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Êph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (rad)", () => {
		const samples = [
			"Êphêsô 1:1",
			"Êph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (rad)", () => {
		assert.equal(p.parse("Philip 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (rad)", () => {
		const samples = [
			"Philip 1:1",
			"Phi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (rad)", () => {
		assert.equal(p.parse("I Têsalônik 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Têsa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Têsalônik 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Têsa 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (rad)", () => {
		const samples = [
			"I Têsalônik 1:1",
			"I Têsa 1:1",
			"I. Têsalônik 1:1",
			"I. Têsa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (rad)", () => {
		assert.equal(p.parse("II Têsalônik 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Têsa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Têsalônik 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Têsa 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (rad)", () => {
		const samples = [
			"II Têsalônik 1:1",
			"II Têsa 1:1",
			"II. Têsalônik 1:1",
			"II. Têsa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (rad)", () => {
		assert.equal(p.parse("I Y-Timôthê 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timô 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Y-Timôthê 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timô 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (rad)", () => {
		const samples = [
			"I Y-Timôthê 1:1",
			"I Timô 1:1",
			"I. Y-Timôthê 1:1",
			"I. Timô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (rad)", () => {
		assert.equal(p.parse("II Y-timôthê 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timô 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Y-timôthê 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timô 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (rad)", () => {
		const samples = [
			"II Y-timôthê 1:1",
			"II Timô 1:1",
			"II. Y-timôthê 1:1",
			"II. Timô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (rad)", () => {
		assert.equal(p.parse("Y-Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (rad)", () => {
		const samples = [
			"Y-Tit 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (rad)", () => {
		assert.equal(p.parse("Y-Philêmôn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Philê 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (rad)", () => {
		const samples = [
			"Y-Philêmôn 1:1",
			"Philê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (rad)", () => {
		assert.equal(p.parse("Hêbrơ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hêb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (rad)", () => {
		const samples = [
			"Hêbrơ 1:1",
			"Hêb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (rad)", () => {
		assert.equal(p.parse("Y-Yakơ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yakơ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (rad)", () => {
		const samples = [
			"Y-Yakơ 1:1",
			"Yakơ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (rad)", () => {
		assert.equal(p.parse("I Y-Pêtrôs 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pê 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Y-Pêtrôs 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pê 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (rad)", () => {
		const samples = [
			"I Y-Pêtrôs 1:1",
			"I Pê 1:1",
			"I. Y-Pêtrôs 1:1",
			"I. Pê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (rad)", () => {
		assert.equal(p.parse("II Y-pêtrôs 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pê 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Y-pêtrôs 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pê 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (rad)", () => {
		const samples = [
			"II Y-pêtrôs 1:1",
			"II Pê 1:1",
			"II. Y-pêtrôs 1:1",
			"II. Pê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (rad)", () => {
		assert.equal(p.parse("Y-Yut 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yut 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (rad)", () => {
		const samples = [
			"Y-Yut 1:1",
			"Yut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (rad)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (rad)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Y-Yôhan - III Y-yôhan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Y-Yôhan – III Y-yôhan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Y-Yôhan — III Y-yôhan").osis(), "1John.1-3John.1");
	});
});
