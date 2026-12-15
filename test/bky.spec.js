import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bky.js";

describe("Localized book Gen (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (bky)", () => {
		assert.equal(p.parse("Jénésis 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (bky)", () => {
		const samples = [
			"Jénésis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (bky)", () => {
		assert.equal(p.parse("Ézódos 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (bky)", () => {
		const samples = [
			"Ézódos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (bky)", () => {
		assert.equal(p.parse("Lyívyítyíkus 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (bky)", () => {
		const samples = [
			"Lyívyítyíkus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (bky)", () => {
		assert.equal(p.parse("Nómba 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (bky)", () => {
		const samples = [
			"Nómba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (bky)", () => {
		assert.equal(p.parse("Lamantéshan 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (bky)", () => {
		const samples = [
			"Lamantéshan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bky)", () => {
		assert.equal(p.parse("Revelíshon 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bky)", () => {
		const samples = [
			"Revelíshon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (bky)", () => {
		assert.equal(p.parse("Dyitorónómyi 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dyitórónómyi 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (bky)", () => {
		const samples = [
			"Dyitorónómyi 1:1",
			"Dyitórónómyi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (bky)", () => {
		assert.equal(p.parse("Jóshwa 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (bky)", () => {
		const samples = [
			"Jóshwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (bky)", () => {
		assert.equal(p.parse("Jójis 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (bky)", () => {
		const samples = [
			"Jójis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (bky)", () => {
		assert.equal(p.parse("Nkyi to ké Rût 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rût 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (bky)", () => {
		const samples = [
			"Nkyi to ké Rût 1:1",
			"Rût 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (bky)", () => {
		assert.equal(p.parse("Azáya 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (bky)", () => {
		const samples = [
			"Azáya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (bky)", () => {
		assert.equal(p.parse("1 Sámwel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sámwel 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (bky)", () => {
		const samples = [
			"1 Sámwel 1:1",
			"1. Sámwel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (bky)", () => {
		assert.equal(p.parse("2 Sámwel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sámwel 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (bky)", () => {
		const samples = [
			"2 Sámwel 1:1",
			"2. Sámwel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (bky)", () => {
		assert.equal(p.parse("1 Kyîng 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kyîng 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (bky)", () => {
		const samples = [
			"1 Kyîng 1:1",
			"1. Kyîng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (bky)", () => {
		assert.equal(p.parse("2 Kyîng 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kyîng 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (bky)", () => {
		const samples = [
			"2 Kyîng 1:1",
			"2. Kyîng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (bky)", () => {
		assert.equal(p.parse("1 Korónyíkil 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Korónyíkil 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (bky)", () => {
		const samples = [
			"1 Korónyíkil 1:1",
			"1. Korónyíkil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (bky)", () => {
		assert.equal(p.parse("2 Korónyíkil 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Korónyíkil 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (bky)", () => {
		const samples = [
			"2 Korónyíkil 1:1",
			"2. Korónyíkil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (bky)", () => {
		assert.equal(p.parse("Ézara 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (bky)", () => {
		const samples = [
			"Ézara 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (bky)", () => {
		assert.equal(p.parse("Nehemyâ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (bky)", () => {
		const samples = [
			"Nehemyâ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (bky)", () => {
		assert.equal(p.parse("Esitá 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (bky)", () => {
		const samples = [
			"Esitá 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (bky)", () => {
		assert.equal(p.parse("Jôp 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (bky)", () => {
		const samples = [
			"Jôp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (bky)", () => {
		assert.equal(p.parse("Sâm 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (bky)", () => {
		const samples = [
			"Sâm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (bky)", () => {
		assert.equal(p.parse("Póróvep 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (bky)", () => {
		const samples = [
			"Póróvep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (bky)", () => {
		assert.equal(p.parse("Ekyilyizátes 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (bky)", () => {
		const samples = [
			"Ekyilyizátes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (bky)", () => {
		assert.equal(p.parse("Okwan 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (bky)", () => {
		const samples = [
			"Okwan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (bky)", () => {
		assert.equal(p.parse("Jeryimáya 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (bky)", () => {
		const samples = [
			"Jeryimáya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (bky)", () => {
		assert.equal(p.parse("Ezékyel 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (bky)", () => {
		const samples = [
			"Ezékyel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (bky)", () => {
		assert.equal(p.parse("Dányel 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (bky)", () => {
		const samples = [
			"Dányel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (bky)", () => {
		assert.equal(p.parse("Hozáya 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (bky)", () => {
		const samples = [
			"Hozáya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (bky)", () => {
		assert.equal(p.parse("Jówel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (bky)", () => {
		const samples = [
			"Jówel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (bky)", () => {
		assert.equal(p.parse("Émos 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (bky)", () => {
		const samples = [
			"Émos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (bky)", () => {
		assert.equal(p.parse("Obadyâ 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (bky)", () => {
		const samples = [
			"Obadyâ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (bky)", () => {
		assert.equal(p.parse("Jóna 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (bky)", () => {
		const samples = [
			"Jóna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (bky)", () => {
		assert.equal(p.parse("Máka 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (bky)", () => {
		const samples = [
			"Máka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (bky)", () => {
		assert.equal(p.parse("Náhum 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (bky)", () => {
		const samples = [
			"Náhum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (bky)", () => {
		assert.equal(p.parse("Habákuk 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (bky)", () => {
		const samples = [
			"Habákuk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (bky)", () => {
		assert.equal(p.parse("Zefanyâ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (bky)", () => {
		const samples = [
			"Zefanyâ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (bky)", () => {
		assert.equal(p.parse("Hágya 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (bky)", () => {
		const samples = [
			"Hágya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (bky)", () => {
		assert.equal(p.parse("Zákaryâ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (bky)", () => {
		const samples = [
			"Zákaryâ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (bky)", () => {
		assert.equal(p.parse("Máláka 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (bky)", () => {
		const samples = [
			"Máláka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bky)", () => {
		assert.equal(p.parse("Mátyuu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bky)", () => {
		const samples = [
			"Mátyuu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bky)", () => {
		assert.equal(p.parse("Mâk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bky)", () => {
		const samples = [
			"Mâk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bky)", () => {
		assert.equal(p.parse("Lûk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bky)", () => {
		const samples = [
			"Lûk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bky)", () => {
		assert.equal(p.parse("1 Jǒn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jǒn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bky)", () => {
		const samples = [
			"1 Jǒn 1:1",
			"1. Jǒn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bky)", () => {
		assert.equal(p.parse("2 Jǒn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jǒn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bky)", () => {
		const samples = [
			"2 Jǒn 1:1",
			"2. Jǒn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bky)", () => {
		assert.equal(p.parse("3 Jǒn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jǒn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bky)", () => {
		const samples = [
			"3 Jǒn 1:1",
			"3. Jǒn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bky)", () => {
		assert.equal(p.parse("Jǒn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bky)", () => {
		const samples = [
			"Jǒn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bky)", () => {
		assert.equal(p.parse("Âak 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bky)", () => {
		const samples = [
			"Âak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bky)", () => {
		assert.equal(p.parse("Rúman 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bky)", () => {
		const samples = [
			"Rúman 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bky)", () => {
		assert.equal(p.parse("1 Koríntyan 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Koríntyan 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bky)", () => {
		const samples = [
			"1 Koríntyan 1:1",
			"1. Koríntyan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bky)", () => {
		assert.equal(p.parse("2 Koríntyan 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Koríntyan 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bky)", () => {
		const samples = [
			"2 Koríntyan 1:1",
			"2. Koríntyan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bky)", () => {
		assert.equal(p.parse("Kolóshan 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bky)", () => {
		const samples = [
			"Kolóshan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bky)", () => {
		assert.equal(p.parse("Galíshan 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bky)", () => {
		const samples = [
			"Galíshan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bky)", () => {
		assert.equal(p.parse("Efyíshan 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bky)", () => {
		const samples = [
			"Efyíshan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bky)", () => {
		assert.equal(p.parse("Fyilyípyan 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bky)", () => {
		const samples = [
			"Fyilyípyan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bky)", () => {
		assert.equal(p.parse("1 Tesalónyan 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalónyan 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bky)", () => {
		const samples = [
			"1 Tesalónyan 1:1",
			"1. Tesalónyan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bky)", () => {
		assert.equal(p.parse("2 Tesalónyan 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalónyan 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bky)", () => {
		const samples = [
			"2 Tesalónyan 1:1",
			"2. Tesalónyan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bky)", () => {
		assert.equal(p.parse("1 Tyímótyi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tyímótyi 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bky)", () => {
		const samples = [
			"1 Tyímótyi 1:1",
			"1. Tyímótyi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bky)", () => {
		assert.equal(p.parse("2 Tyímótyi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tyímótyi 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bky)", () => {
		const samples = [
			"2 Tyímótyi 1:1",
			"2. Tyímótyi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bky)", () => {
		assert.equal(p.parse("Tátus 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bky)", () => {
		const samples = [
			"Tátus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bky)", () => {
		assert.equal(p.parse("Fyílyímon 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bky)", () => {
		const samples = [
			"Fyílyímon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bky)", () => {
		assert.equal(p.parse("Hyíburus 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bky)", () => {
		const samples = [
			"Hyíburus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bky)", () => {
		assert.equal(p.parse("Jêmsyi 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bky)", () => {
		const samples = [
			"Jêmsyi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bky)", () => {
		assert.equal(p.parse("1 Pyíta 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pyíta 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bky)", () => {
		const samples = [
			"1 Pyíta 1:1",
			"1. Pyíta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bky)", () => {
		assert.equal(p.parse("2 Pyíta 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pyíta 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bky)", () => {
		const samples = [
			"2 Pyíta 1:1",
			"2. Pyíta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bky)", () => {
		assert.equal(p.parse("Jût 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bky)", () => {
		const samples = [
			"Jût 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bky)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bky)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jǒn - 3 Jǒn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jǒn – 3 Jǒn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jǒn — 3 Jǒn").osis(), "1John.1-3John.1");
	});
});
