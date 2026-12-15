import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/beo.js";

describe("Localized book Gen (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (beo)", () => {
		assert.equal(p.parse("Mui 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (beo)", () => {
		const samples = [
			"Mui 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (beo)", () => {
		assert.equal(p.parse("Gadili Asi 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (beo)", () => {
		const samples = [
			"Gadili Asi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (beo)", () => {
		assert.equal(p.parse("Gobele Salasu 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (beo)", () => {
		const samples = [
			"Gobele Salasu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (beo)", () => {
		assert.equal(p.parse("Idisu 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (beo)", () => {
		const samples = [
			"Idisu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (beo)", () => {
		assert.equal(p.parse("Fofagini Disu 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (beo)", () => {
		const samples = [
			"Fofagini Disu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (beo)", () => {
		assert.equal(p.parse("Mousese Ea Malasu 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (beo)", () => {
		const samples = [
			"Mousese Ea Malasu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (beo)", () => {
		assert.equal(p.parse("Yosiua 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (beo)", () => {
		const samples = [
			"Yosiua 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (beo)", () => {
		assert.equal(p.parse("Bisisu 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (beo)", () => {
		const samples = [
			"Bisisu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (beo)", () => {
		assert.equal(p.parse("Ludi 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (beo)", () => {
		const samples = [
			"Ludi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (beo)", () => {
		assert.equal(p.parse("Aisaia 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (beo)", () => {
		const samples = [
			"Aisaia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (beo)", () => {
		assert.equal(p.parse("1 Sa:miuele 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sa:miuele 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (beo)", () => {
		const samples = [
			"1 Sa:miuele 1:1",
			"1. Sa:miuele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (beo)", () => {
		assert.equal(p.parse("2 Sa:miuele 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sa:miuele 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (beo)", () => {
		const samples = [
			"2 Sa:miuele 1:1",
			"2. Sa:miuele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (beo)", () => {
		assert.equal(p.parse("1 Hina 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Hina 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (beo)", () => {
		const samples = [
			"1 Hina 1:1",
			"1. Hina 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (beo)", () => {
		assert.equal(p.parse("2 Hina 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Hina 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (beo)", () => {
		const samples = [
			"2 Hina 1:1",
			"2. Hina 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (beo)", () => {
		assert.equal(p.parse("1 Hou Olelesu 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Hou Olelesu 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (beo)", () => {
		const samples = [
			"1 Hou Olelesu 1:1",
			"1. Hou Olelesu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (beo)", () => {
		assert.equal(p.parse("2 Hou Olelesu 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Hou Olelesu 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (beo)", () => {
		const samples = [
			"2 Hou Olelesu 1:1",
			"2. Hou Olelesu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (beo)", () => {
		assert.equal(p.parse("Esela 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (beo)", () => {
		const samples = [
			"Esela 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (beo)", () => {
		assert.equal(p.parse("Nihemaia 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (beo)", () => {
		const samples = [
			"Nihemaia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (beo)", () => {
		assert.equal(p.parse("Eseda 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (beo)", () => {
		const samples = [
			"Eseda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (beo)", () => {
		assert.equal(p.parse("Yoube 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (beo)", () => {
		const samples = [
			"Yoube 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (beo)", () => {
		assert.equal(p.parse("Gesami Hea:su 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (beo)", () => {
		const samples = [
			"Gesami Hea:su 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (beo)", () => {
		assert.equal(p.parse("Malasu 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (beo)", () => {
		const samples = [
			"Malasu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (beo)", () => {
		assert.equal(p.parse("Da:i Dione Dawa:i Olelesu 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (beo)", () => {
		const samples = [
			"Da:i Dione Dawa:i Olelesu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (beo)", () => {
		assert.equal(p.parse("Wamolegei Sia: Olelesu 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Olelesu 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (beo)", () => {
		const samples = [
			"Wamolegei Sia: Olelesu 1:1",
			"Olelesu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (beo)", () => {
		assert.equal(p.parse("Soloumane ea Gesami 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (beo)", () => {
		const samples = [
			"Soloumane ea Gesami 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (beo)", () => {
		assert.equal(p.parse("Yelemaia 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (beo)", () => {
		const samples = [
			"Yelemaia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (beo)", () => {
		assert.equal(p.parse("Isigiele 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (beo)", () => {
		const samples = [
			"Isigiele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (beo)", () => {
		assert.equal(p.parse("Da:niele 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (beo)", () => {
		const samples = [
			"Da:niele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (beo)", () => {
		assert.equal(p.parse("Hosia 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (beo)", () => {
		const samples = [
			"Hosia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (beo)", () => {
		assert.equal(p.parse("Youele 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (beo)", () => {
		const samples = [
			"Youele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (beo)", () => {
		assert.equal(p.parse("A:imose 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (beo)", () => {
		const samples = [
			"A:imose 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (beo)", () => {
		assert.equal(p.parse("Oubadaia 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (beo)", () => {
		const samples = [
			"Oubadaia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (beo)", () => {
		assert.equal(p.parse("Youna 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (beo)", () => {
		const samples = [
			"Youna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (beo)", () => {
		assert.equal(p.parse("Maiga 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (beo)", () => {
		const samples = [
			"Maiga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (beo)", () => {
		assert.equal(p.parse("Na:ihame 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (beo)", () => {
		const samples = [
			"Na:ihame 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (beo)", () => {
		assert.equal(p.parse("Ha:bagage 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (beo)", () => {
		const samples = [
			"Ha:bagage 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (beo)", () => {
		assert.equal(p.parse("Sefanaia 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (beo)", () => {
		const samples = [
			"Sefanaia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (beo)", () => {
		assert.equal(p.parse("Ha:ga:iai 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (beo)", () => {
		const samples = [
			"Ha:ga:iai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (beo)", () => {
		assert.equal(p.parse("Segalaia 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (beo)", () => {
		const samples = [
			"Segalaia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (beo)", () => {
		assert.equal(p.parse("Malagai 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (beo)", () => {
		const samples = [
			"Malagai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (beo)", () => {
		assert.equal(p.parse("Ma:diu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (beo)", () => {
		const samples = [
			"Ma:diu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (beo)", () => {
		assert.equal(p.parse("Maga 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (beo)", () => {
		const samples = [
			"Maga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (beo)", () => {
		assert.equal(p.parse("Luge 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (beo)", () => {
		const samples = [
			"Luge 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (beo)", () => {
		assert.equal(p.parse("1 Yone 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yone 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (beo)", () => {
		const samples = [
			"1 Yone 1:1",
			"1. Yone 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (beo)", () => {
		assert.equal(p.parse("Yone 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (beo)", () => {
		const samples = [
			"Yone 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (beo)", () => {
		assert.equal(p.parse("2Yone 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (beo)", () => {
		const samples = [
			"2Yone 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (beo)", () => {
		assert.equal(p.parse("3Yone 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (beo)", () => {
		const samples = [
			"3Yone 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (beo)", () => {
		assert.equal(p.parse("Asunasi Dunu Ilia Hou 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (beo)", () => {
		const samples = [
			"Asunasi Dunu Ilia Hou 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (beo)", () => {
		assert.equal(p.parse("Louma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (beo)", () => {
		const samples = [
			"Louma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (beo)", () => {
		assert.equal(p.parse("1 Golidia 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Golidia 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (beo)", () => {
		const samples = [
			"1 Golidia 1:1",
			"1. Golidia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (beo)", () => {
		assert.equal(p.parse("2 Golidia 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Golidia 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (beo)", () => {
		const samples = [
			"2 Golidia 1:1",
			"2. Golidia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (beo)", () => {
		assert.equal(p.parse("Golosia 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (beo)", () => {
		const samples = [
			"Golosia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (beo)", () => {
		assert.equal(p.parse("Gala:isia 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (beo)", () => {
		const samples = [
			"Gala:isia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (beo)", () => {
		assert.equal(p.parse("Efesase 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (beo)", () => {
		const samples = [
			"Efesase 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (beo)", () => {
		assert.equal(p.parse("Filibai 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (beo)", () => {
		const samples = [
			"Filibai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (beo)", () => {
		assert.equal(p.parse("1 Desalounia 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Desalounia 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (beo)", () => {
		const samples = [
			"1 Desalounia 1:1",
			"1. Desalounia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (beo)", () => {
		assert.equal(p.parse("2 Desalounia 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Desalounia 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (beo)", () => {
		const samples = [
			"2 Desalounia 1:1",
			"2. Desalounia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (beo)", () => {
		assert.equal(p.parse("1 Dimodi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Dimodi 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (beo)", () => {
		const samples = [
			"1 Dimodi 1:1",
			"1. Dimodi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (beo)", () => {
		assert.equal(p.parse("2 Dimodi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Dimodi 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (beo)", () => {
		const samples = [
			"2 Dimodi 1:1",
			"2. Dimodi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (beo)", () => {
		assert.equal(p.parse("Daidase 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (beo)", () => {
		const samples = [
			"Daidase 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (beo)", () => {
		assert.equal(p.parse("Failimone 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (beo)", () => {
		const samples = [
			"Failimone 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (beo)", () => {
		assert.equal(p.parse("Hibulu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (beo)", () => {
		const samples = [
			"Hibulu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (beo)", () => {
		assert.equal(p.parse("Ya:mese 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (beo)", () => {
		const samples = [
			"Ya:mese 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (beo)", () => {
		assert.equal(p.parse("1 Bida 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Bida 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (beo)", () => {
		const samples = [
			"1 Bida 1:1",
			"1. Bida 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (beo)", () => {
		assert.equal(p.parse("2 Bida 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Bida 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (beo)", () => {
		const samples = [
			"2 Bida 1:1",
			"2. Bida 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (beo)", () => {
		assert.equal(p.parse("Yude 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (beo)", () => {
		const samples = [
			"Yude 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (beo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (beo)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yone - 3Yone").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yone – 3Yone").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yone — 3Yone").osis(), "1John.1-3John.1");
	});
});
