import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/hat.js";

describe("Localized book John (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (hat)", () => {
		assert.equal(p.parse("Jean 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (hat)", () => {
		const samples = [
			"Jean 1:1",
			"Jan 1:1",
			"John 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gen (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (hat)", () => {
		assert.equal(p.parse("liv Konmansman an 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Konmansman 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Jenèz 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Jen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (hat)", () => {
		const samples = [
			"liv Konmansman an 1:1",
			"Konmansman 1:1",
			"Jenèz 1:1",
			"Gen 1:1",
			"Jen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (hat)", () => {
		assert.equal(p.parse("liv delivrans lan 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Delivrans 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Egzòd 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Egz 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (hat)", () => {
		const samples = [
			"liv delivrans lan 1:1",
			"Delivrans 1:1",
			"Egzòd 1:1",
			"Exod 1:1",
			"Egz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (hat)", () => {
		assert.equal(p.parse("liv Prensip lavi nan Bondye 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levitik 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levitik Yo 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (hat)", () => {
		const samples = [
			"liv Prensip lavi nan Bondye 1:1",
			"Levitik 1:1",
			"Lev 1:1",
			"Levitik Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (hat)", () => {
		assert.equal(p.parse("liv Resansman an 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Resansman 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nonb 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Res 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (hat)", () => {
		const samples = [
			"liv Resansman an 1:1",
			"Resansman 1:1",
			"Nonb 1:1",
			"Num 1:1",
			"Res 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (hat)", () => {
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Chirasid 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (hat)", () => {
		const samples = [
			"Sir 1:1",
			"Chirasid 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (hat)", () => {
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Sajès 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (hat)", () => {
		const samples = [
			"Wis 1:1",
			"Sajès 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (hat)", () => {
		assert.equal(p.parse("Chante pou plenn Sò lavil Jerizalèm 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lamantasyon 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Plenn 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Pl 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lamantasyon Yo 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (hat)", () => {
		const samples = [
			"Chante pou plenn Sò lavil Jerizalèm 1:1",
			"Lamantasyon 1:1",
			"Plenn 1:1",
			"Lam 1:1",
			"Pl 1:1",
			"Lamantasyon Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (hat)", () => {
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Lèt Jeremi 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (hat)", () => {
		const samples = [
			"EpJer 1:1",
			"Lèt Jeremi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (hat)", () => {
		assert.equal(p.parse("Revelasyon 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apokalips 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (hat)", () => {
		const samples = [
			"Revelasyon 1:1",
			"Apokalips 1:1",
			"Rev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (hat)", () => {
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (hat)", () => {
		const samples = [
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (hat)", () => {
		assert.equal(p.parse("Dezyèm liv Lalwa a 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deteronòm 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Detewonòm 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Det 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (hat)", () => {
		const samples = [
			"Dezyèm liv Lalwa a 1:1",
			"Deteronòm 1:1",
			"Detewonòm 1:1",
			"Deut 1:1",
			"Det 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (hat)", () => {
		assert.equal(p.parse("Liv Jozye a 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jozye 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joz 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josué 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (hat)", () => {
		const samples = [
			"Liv Jozye a 1:1",
			"Jozye 1:1",
			"Josh 1:1",
			"Joz 1:1",
			"Josué 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (hat)", () => {
		assert.equal(p.parse("Liv Chèf yo 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jij 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jij Yo 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (hat)", () => {
		const samples = [
			"Liv Chèf yo 1:1",
			"Judg 1:1",
			"Jij 1:1",
			"Jij Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (hat)", () => {
		assert.equal(p.parse("Liv Rit la 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rit 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (hat)", () => {
		const samples = [
			"Liv Rit la 1:1",
			"Ruth 1:1",
			"Rit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (hat)", () => {
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (hat)", () => {
		const samples = [
			"1Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (hat)", () => {
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (hat)", () => {
		const samples = [
			"2Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (hat)", () => {
		assert.equal(p.parse("Liv Ezayi a 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ezayi 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ez 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ésaïe 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (hat)", () => {
		const samples = [
			"Liv Ezayi a 1:1",
			"Ezayi 1:1",
			"Isa 1:1",
			"Ez 1:1",
			"Ésaïe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (hat)", () => {
		assert.equal(p.parse("Premye Samyèl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Premye. Samyèl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samyèl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samyèl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samyèl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samyèl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Premye liv Samyèl la 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuel 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (hat)", () => {
		const samples = [
			"Premye Samyèl 1:1",
			"Premye. Samyèl 1:1",
			"1 Samyèl 1:1",
			"1. Samyèl 1:1",
			"I Samyèl 1:1",
			"I. Samyèl 1:1",
			"Premye liv Samyèl la 1:1",
			"1 Sam 1:1",
			"1Sam 1:1",
			"I Samuel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (hat)", () => {
		assert.equal(p.parse("Dezyèm Samyèl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Dezyèm. Samyèl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samyèl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samyèl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samyèl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samyèl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Dezyèm liv Samyèl la 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuel 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (hat)", () => {
		const samples = [
			"Dezyèm Samyèl 1:1",
			"Dezyèm. Samyèl 1:1",
			"2 Samyèl 1:1",
			"2. Samyèl 1:1",
			"II Samyèl 1:1",
			"II. Samyèl 1:1",
			"Dezyèm liv Samyèl la 1:1",
			"2 Sam 1:1",
			"2Sam 1:1",
			"II Samuel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (hat)", () => {
		assert.equal(p.parse("Premye Wa 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Premye. Wa 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Wa 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Wa 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Wa 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Wa 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Premye liv Wa yo 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Wa Yo 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (hat)", () => {
		const samples = [
			"Premye Wa 1:1",
			"Premye. Wa 1:1",
			"1 Wa 1:1",
			"1. Wa 1:1",
			"I Wa 1:1",
			"I. Wa 1:1",
			"Premye liv Wa yo 1:1",
			"1Kgs 1:1",
			"I Wa Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (hat)", () => {
		assert.equal(p.parse("Dezyèm Wa 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Dezyèm. Wa 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Wa 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Wa 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Wa 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Wa 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Dezyèm liv Wa yo 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Wa Yo 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (hat)", () => {
		const samples = [
			"Dezyèm Wa 1:1",
			"Dezyèm. Wa 1:1",
			"2 Wa 1:1",
			"2. Wa 1:1",
			"II Wa 1:1",
			"II. Wa 1:1",
			"Dezyèm liv Wa yo 1:1",
			"2Kgs 1:1",
			"II Wa Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (hat)", () => {
		assert.equal(p.parse("Premye Kwonik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Premye Istwa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Premye. Kwonik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Premye. Istwa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kwonik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Istwa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kwonik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Istwa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Kwonik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Istwa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Kwonik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Istwa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Premye liv Kwonik la 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Ist 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Kwonik Yo 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (hat)", () => {
		const samples = [
			"Premye Kwonik 1:1",
			"Premye Istwa 1:1",
			"Premye. Kwonik 1:1",
			"Premye. Istwa 1:1",
			"1 Kwonik 1:1",
			"1 Istwa 1:1",
			"1. Kwonik 1:1",
			"1. Istwa 1:1",
			"I Kwonik 1:1",
			"I Istwa 1:1",
			"I. Kwonik 1:1",
			"I. Istwa 1:1",
			"Premye liv Kwonik la 1:1",
			"1 Ist 1:1",
			"1Chr 1:1",
			"I Kwonik Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (hat)", () => {
		assert.equal(p.parse("Dezyèm Kwonik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Dezyèm Istwa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Dezyèm. Kwonik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Dezyèm. Istwa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kwonik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Istwa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kwonik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Istwa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Kwonik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Istwa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Kwonik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Istwa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Dezyèm liv Kwonik la 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Ist 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Kwonik Yo 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (hat)", () => {
		const samples = [
			"Dezyèm Kwonik 1:1",
			"Dezyèm Istwa 1:1",
			"Dezyèm. Kwonik 1:1",
			"Dezyèm. Istwa 1:1",
			"2 Kwonik 1:1",
			"2 Istwa 1:1",
			"2. Kwonik 1:1",
			"2. Istwa 1:1",
			"II Kwonik 1:1",
			"II Istwa 1:1",
			"II. Kwonik 1:1",
			"II. Istwa 1:1",
			"Dezyèm liv Kwonik la 1:1",
			"2 Ist 1:1",
			"2Chr 1:1",
			"II Kwonik Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (hat)", () => {
		assert.equal(p.parse("Liv Esdras la 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esdras 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esd 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (hat)", () => {
		const samples = [
			"Liv Esdras la 1:1",
			"Esdras 1:1",
			"Ezra 1:1",
			"Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (hat)", () => {
		assert.equal(p.parse("Liv Neyemi an 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neyemi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neemi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Ne 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Néhémie 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (hat)", () => {
		const samples = [
			"Liv Neyemi an 1:1",
			"Neyemi 1:1",
			"Neemi 1:1",
			"Neh 1:1",
			"Ne 1:1",
			"Néhémie 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (hat)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Estè (Grèk) 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (hat)", () => {
		const samples = [
			"GkEsth 1:1",
			"Estè (Grèk) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (hat)", () => {
		assert.equal(p.parse("Liv Estè a 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Estè 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esther 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (hat)", () => {
		const samples = [
			"Liv Estè a 1:1",
			"Esth 1:1",
			"Estè 1:1",
			"Est 1:1",
			"Esther 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (hat)", () => {
		assert.equal(p.parse("Liv Jòb la 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jòb 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (hat)", () => {
		const samples = [
			"Liv Jòb la 1:1",
			"Job 1:1",
			"Jòb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (hat)", () => {
		assert.equal(p.parse("Sòm yo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Liv Sòm yo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sòm 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (hat)", () => {
		const samples = [
			"Sòm yo 1:1",
			"Liv Sòm yo 1:1",
			"Sòm 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (hat)", () => {
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (hat)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (hat)", () => {
		assert.equal(p.parse("Pwovèb Yo 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Liv Pwovèb yo 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pwovèb 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pw 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (hat)", () => {
		const samples = [
			"Pwovèb Yo 1:1",
			"Liv Pwovèb yo 1:1",
			"Pwovèb 1:1",
			"Prov 1:1",
			"Pw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (hat)", () => {
		assert.equal(p.parse("Eklezyas - Liv Filozòf la 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Liv Filozòf la 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eklezyas 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Filozòf 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ekl 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (hat)", () => {
		const samples = [
			"Eklezyas - Liv Filozòf la 1:1",
			"Liv Filozòf la 1:1",
			"Eklezyas 1:1",
			"Filozòf 1:1",
			"Eccl 1:1",
			"Ekl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (hat)", () => {
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (hat)", () => {
		const samples = [
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (hat)", () => {
		assert.equal(p.parse("Kantid de Kantik 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Pi bèl Chante a 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Chante Salomon 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Chante 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Kantik 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Kantik A Kantik Yo 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (hat)", () => {
		const samples = [
			"Kantid de Kantik 1:1",
			"Pi bèl Chante a 1:1",
			"Chante Salomon 1:1",
			"Chante 1:1",
			"Song 1:1",
			"Kantik 1:1",
			"Kantik A Kantik Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (hat)", () => {
		assert.equal(p.parse("Liv Jeremi an 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jérémie 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (hat)", () => {
		const samples = [
			"Liv Jeremi an 1:1",
			"Jeremi 1:1",
			"Jer 1:1",
			"Jérémie 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (hat)", () => {
		assert.equal(p.parse("Liv Ezekyèl la 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezekyèl 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eze 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ézéchiel 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (hat)", () => {
		const samples = [
			"Liv Ezekyèl la 1:1",
			"Ezekyèl 1:1",
			"Ezek 1:1",
			"Eze 1:1",
			"Ézéchiel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (hat)", () => {
		assert.equal(p.parse("Liv Danyèl la 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Danyèl 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (hat)", () => {
		const samples = [
			"Liv Danyèl la 1:1",
			"Danyèl 1:1",
			"Dan 1:1",
			"Daniel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (hat)", () => {
		assert.equal(p.parse("Liv Oze a 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Oze 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Osée 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (hat)", () => {
		const samples = [
			"Liv Oze a 1:1",
			"Hos 1:1",
			"Oze 1:1",
			"Osée 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (hat)", () => {
		assert.equal(p.parse("Liv Jowèl la 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jowèl 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joël 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (hat)", () => {
		const samples = [
			"Liv Jowèl la 1:1",
			"Jowèl 1:1",
			"Joel 1:1",
			"Joël 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (hat)", () => {
		assert.equal(p.parse("Liv Amòs la 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amòs 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (hat)", () => {
		const samples = [
			"Liv Amòs la 1:1",
			"Amos 1:1",
			"Amòs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (hat)", () => {
		assert.equal(p.parse("Liv Abdyas la 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abdias 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abdyas 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (hat)", () => {
		const samples = [
			"Liv Abdyas la 1:1",
			"Abdias 1:1",
			"Abdyas 1:1",
			"Obad 1:1",
			"Abd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (hat)", () => {
		assert.equal(p.parse("Liv Jonas la 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonas 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (hat)", () => {
		const samples = [
			"Liv Jonas la 1:1",
			"Jonah 1:1",
			"Jonas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (hat)", () => {
		assert.equal(p.parse("Liv Miche a 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Miche 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Michée 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (hat)", () => {
		const samples = [
			"Liv Miche a 1:1",
			"Miche 1:1",
			"Mic 1:1",
			"Michée 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (hat)", () => {
		assert.equal(p.parse("Liv Nawoum lan 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nawoum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nawoun 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naw 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (hat)", () => {
		const samples = [
			"Liv Nawoum lan 1:1",
			"Nawoum 1:1",
			"Nawoun 1:1",
			"Nah 1:1",
			"Naw 1:1",
			"Nahum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (hat)", () => {
		assert.equal(p.parse("Liv Abakik la 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Abakouk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Abakik 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Abak 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habacuc 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (hat)", () => {
		const samples = [
			"Liv Abakik la 1:1",
			"Abakouk 1:1",
			"Abakik 1:1",
			"Abak 1:1",
			"Hab 1:1",
			"Habacuc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (hat)", () => {
		assert.equal(p.parse("Liv Sofoni an 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofoni 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sophonie 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (hat)", () => {
		const samples = [
			"Liv Sofoni an 1:1",
			"Sofoni 1:1",
			"Zeph 1:1",
			"Sof 1:1",
			"Sophonie 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (hat)", () => {
		assert.equal(p.parse("Liv Aje a 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Aje 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Aggée 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (hat)", () => {
		const samples = [
			"Liv Aje a 1:1",
			"Aje 1:1",
			"Hag 1:1",
			"Aggée 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (hat)", () => {
		assert.equal(p.parse("Liv Zakari a 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zakari 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zacharie 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (hat)", () => {
		const samples = [
			"Liv Zakari a 1:1",
			"Zakari 1:1",
			"Zech 1:1",
			"Zak 1:1",
			"Zacharie 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (hat)", () => {
		assert.equal(p.parse("Liv Malachi a 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malachi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malachie 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (hat)", () => {
		const samples = [
			"Liv Malachi a 1:1",
			"Malachi 1:1",
			"Mal 1:1",
			"Malachie 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (hat)", () => {
		assert.equal(p.parse("Matye 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matthïeu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (hat)", () => {
		const samples = [
			"Matye 1:1",
			"Matt 1:1",
			"Mat 1:1",
			"Mt 1:1",
			"Matthïeu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (hat)", () => {
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marc 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (hat)", () => {
		const samples = [
			"Mark 1:1",
			"Mak 1:1",
			"Mk 1:1",
			"Marc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (hat)", () => {
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lik 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (hat)", () => {
		const samples = [
			"Luke 1:1",
			"Lik 1:1",
			"Lk 1:1",
			"Luc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (hat)", () => {
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Premye Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Premye. Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Jean 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (hat)", () => {
		const samples = [
			"1John 1:1",
			"1 Jan 1:1",
			"1 Jn 1:1",
			"Premye Jan 1:1",
			"Premye. Jan 1:1",
			"1. Jan 1:1",
			"I Jan 1:1",
			"I. Jan 1:1",
			"I Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (hat)", () => {
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Dezyèm Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Dezyèm. Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jean 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (hat)", () => {
		const samples = [
			"2John 1:1",
			"2 Jan 1:1",
			"2 Jn 1:1",
			"Dezyèm Jan 1:1",
			"Dezyèm. Jan 1:1",
			"2. Jan 1:1",
			"II Jan 1:1",
			"II. Jan 1:1",
			"II Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (hat)", () => {
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Jan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Jan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Jean 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (hat)", () => {
		const samples = [
			"3John 1:1",
			"3 Jan 1:1",
			"3 Jn 1:1",
			"3. Jan 1:1",
			"III Jan 1:1",
			"III. Jan 1:1",
			"III Jean 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (hat)", () => {
		assert.equal(p.parse("Aksyon apòt yo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Travay apòt yo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Akdèzapot 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Travay 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tr 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Trav 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (hat)", () => {
		const samples = [
			"Aksyon apòt yo 1:1",
			"Travay apòt yo 1:1",
			"Akdèzapot 1:1",
			"Travay 1:1",
			"Acts 1:1",
			"Tr 1:1",
			"Trav 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (hat)", () => {
		assert.equal(p.parse("Romen 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ròm 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Women 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Wòm 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Women Yo 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (hat)", () => {
		const samples = [
			"Romen 1:1",
			"Rom 1:1",
			"Ròm 1:1",
			"Women 1:1",
			"Wòm 1:1",
			"Women Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (hat)", () => {
		assert.equal(p.parse("Premye Korentyen 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Premye Korint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Premye. Korentyen 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Premye. Korint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korentyen 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korentyen 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korentyen 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korentyen 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korent 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korentyen Yo 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (hat)", () => {
		const samples = [
			"Premye Korentyen 1:1",
			"Premye Korint 1:1",
			"Premye. Korentyen 1:1",
			"Premye. Korint 1:1",
			"1 Korentyen 1:1",
			"1 Korint 1:1",
			"1. Korentyen 1:1",
			"1. Korint 1:1",
			"I Korentyen 1:1",
			"I Korint 1:1",
			"I. Korentyen 1:1",
			"I. Korint 1:1",
			"1 Kor 1:1",
			"1Cor 1:1",
			"1 Korent 1:1",
			"I Korentyen Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (hat)", () => {
		assert.equal(p.parse("Dezyèm Korentyen 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Dezyèm Korint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Dezyèm. Korentyen 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Dezyèm. Korint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korentyen 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korentyen 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korentyen 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korentyen 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korent 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korentyen Yo 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (hat)", () => {
		const samples = [
			"Dezyèm Korentyen 1:1",
			"Dezyèm Korint 1:1",
			"Dezyèm. Korentyen 1:1",
			"Dezyèm. Korint 1:1",
			"2 Korentyen 1:1",
			"2 Korint 1:1",
			"2. Korentyen 1:1",
			"2. Korint 1:1",
			"II Korentyen 1:1",
			"II Korint 1:1",
			"II. Korentyen 1:1",
			"II. Korint 1:1",
			"2 Kor 1:1",
			"2Cor 1:1",
			"2 Korent 1:1",
			"II Korentyen Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (hat)", () => {
		assert.equal(p.parse("Galasyen 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galasi 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galat 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galat Yo 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (hat)", () => {
		const samples = [
			"Galasyen 1:1",
			"Galasi 1:1",
			"Gal 1:1",
			"Galat 1:1",
			"Galat Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (hat)", () => {
		assert.equal(p.parse("Efezyen 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efèz 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efezyen Yo 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (hat)", () => {
		const samples = [
			"Efezyen 1:1",
			"Efèz 1:1",
			"Eph 1:1",
			"Ef 1:1",
			"Efezyen Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (hat)", () => {
		assert.equal(p.parse("Filipyen 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipyen Yo 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (hat)", () => {
		const samples = [
			"Filipyen 1:1",
			"Filip 1:1",
			"Phil 1:1",
			"Fil 1:1",
			"Filipyen Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (hat)", () => {
		assert.equal(p.parse("Kolosyen 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolòs 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosyen Yo 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (hat)", () => {
		const samples = [
			"Kolosyen 1:1",
			"Kolòs 1:1",
			"Col 1:1",
			"Kol 1:1",
			"Kolosyen Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (hat)", () => {
		assert.equal(p.parse("Premye Tesalonikyen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Premye Tesalonik 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Premye. Tesalonikyen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Premye. Tesalonik 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonikyen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonik 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonikyen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonik 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tesalonikyen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tesalonik 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tesalonikyen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tesalonik 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonisyen 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tesalonisyen Yo 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (hat)", () => {
		const samples = [
			"Premye Tesalonikyen 1:1",
			"Premye Tesalonik 1:1",
			"Premye. Tesalonikyen 1:1",
			"Premye. Tesalonik 1:1",
			"1 Tesalonikyen 1:1",
			"1 Tesalonik 1:1",
			"1. Tesalonikyen 1:1",
			"1. Tesalonik 1:1",
			"I Tesalonikyen 1:1",
			"I Tesalonik 1:1",
			"I. Tesalonikyen 1:1",
			"I. Tesalonik 1:1",
			"1Thess 1:1",
			"1 Tes 1:1",
			"1 Tesalonisyen 1:1",
			"I Tesalonisyen Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (hat)", () => {
		assert.equal(p.parse("Dezyèm Tesalonikyen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Dezyèm Tesalonik 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Dezyèm. Tesalonikyen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Dezyèm. Tesalonik 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonikyen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonik 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonikyen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonik 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tesalonikyen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tesalonik 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tesalonikyen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tesalonik 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonisyen 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tesalonisyen Yo 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (hat)", () => {
		const samples = [
			"Dezyèm Tesalonikyen 1:1",
			"Dezyèm Tesalonik 1:1",
			"Dezyèm. Tesalonikyen 1:1",
			"Dezyèm. Tesalonik 1:1",
			"2 Tesalonikyen 1:1",
			"2 Tesalonik 1:1",
			"2. Tesalonikyen 1:1",
			"2. Tesalonik 1:1",
			"II Tesalonikyen 1:1",
			"II Tesalonik 1:1",
			"II. Tesalonikyen 1:1",
			"II. Tesalonik 1:1",
			"2Thess 1:1",
			"2 Tes 1:1",
			"2 Tesalonisyen 1:1",
			"II Tesalonisyen Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (hat)", () => {
		assert.equal(p.parse("Premye Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Premye. Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timothée 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (hat)", () => {
		const samples = [
			"Premye Timote 1:1",
			"Premye. Timote 1:1",
			"1 Timote 1:1",
			"1. Timote 1:1",
			"I Timote 1:1",
			"I. Timote 1:1",
			"1 Tim 1:1",
			"1Tim 1:1",
			"I Timothée 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (hat)", () => {
		assert.equal(p.parse("Dezyèm Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Dezyèm. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timothée 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (hat)", () => {
		const samples = [
			"Dezyèm Timote 1:1",
			"Dezyèm. Timote 1:1",
			"2 Timote 1:1",
			"2. Timote 1:1",
			"II Timote 1:1",
			"II. Timote 1:1",
			"2 Tim 1:1",
			"2Tim 1:1",
			"II Timothée 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (hat)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tite 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (hat)", () => {
		const samples = [
			"Titus 1:1",
			"Tit 1:1",
			"Tite 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (hat)", () => {
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Philémon 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (hat)", () => {
		const samples = [
			"Filemon 1:1",
			"Filem 1:1",
			"Phlm 1:1",
			"File 1:1",
			"Philémon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (hat)", () => {
		assert.equal(p.parse("Ebre 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebre Yo 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (hat)", () => {
		const samples = [
			"Ebre 1:1",
			"Heb 1:1",
			"Eb 1:1",
			"Ebre Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (hat)", () => {
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jacques 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (hat)", () => {
		const samples = [
			"Jak 1:1",
			"Jas 1:1",
			"Jacques 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (hat)", () => {
		assert.equal(p.parse("Premye Piè 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Premye Pyè 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Premye. Piè 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Premye. Pyè 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Piè 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pyè 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piè 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pyè 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Piè 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pyè 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Piè 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pyè 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pierre 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (hat)", () => {
		const samples = [
			"Premye Piè 1:1",
			"Premye Pyè 1:1",
			"Premye. Piè 1:1",
			"Premye. Pyè 1:1",
			"1 Piè 1:1",
			"1 Pyè 1:1",
			"1. Piè 1:1",
			"1. Pyè 1:1",
			"I Piè 1:1",
			"I Pyè 1:1",
			"I. Piè 1:1",
			"I. Pyè 1:1",
			"1Pet 1:1",
			"I Pierre 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (hat)", () => {
		assert.equal(p.parse("Dezyèm Piè 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Dezyèm Pyè 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Dezyèm. Piè 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Dezyèm. Pyè 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Piè 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pyè 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piè 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pyè 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Piè 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pyè 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Piè 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pyè 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pierre 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (hat)", () => {
		const samples = [
			"Dezyèm Piè 1:1",
			"Dezyèm Pyè 1:1",
			"Dezyèm. Piè 1:1",
			"Dezyèm. Pyè 1:1",
			"2 Piè 1:1",
			"2 Pyè 1:1",
			"2. Piè 1:1",
			"2. Pyè 1:1",
			"II Piè 1:1",
			"II Pyè 1:1",
			"II. Piè 1:1",
			"II. Pyè 1:1",
			"2Pet 1:1",
			"II Pierre 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (hat)", () => {
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jid 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (hat)", () => {
		const samples = [
			"Jude 1:1",
			"Jid 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (hat)", () => {
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobi 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (hat)", () => {
		const samples = [
			"Tob 1:1",
			"Tobi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (hat)", () => {
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jidit 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (hat)", () => {
		const samples = [
			"Jdt 1:1",
			"Jidit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (hat)", () => {
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Barik 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (hat)", () => {
		const samples = [
			"Bar 1:1",
			"Barik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (hat)", () => {
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sizàn 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (hat)", () => {
		const samples = [
			"Sus 1:1",
			"Sizàn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (hat)", () => {
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bèl 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (hat)", () => {
		const samples = [
			"Bel 1:1",
			"Bèl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (hat)", () => {
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Makabe 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (hat)", () => {
		const samples = [
			"2Macc 1:1",
			"2 Makabe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (hat)", () => {
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (hat)", () => {
		const samples = [
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (hat)", () => {
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (hat)", () => {
		const samples = [
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (hat)", () => {
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Makabe 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (hat)", () => {
		const samples = [
			"1Macc 1:1",
			"1 Makabe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (hat)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1-2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 - 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1–2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 – 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1—2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 — 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (hat)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 chapter 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (hat)", () => {
		assert.equal(p.parse("Exod 1:1 vèsè 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm vèsè 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (hat)", () => {
		assert.equal(p.parse("Exod 1:1 and 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 and 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (hat)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (hat)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (hat)", () => {
		assert.deepEqual(p.parse("Lev 1 (HCV)").osis_and_translations(), [["Lev.1","HCV"]]);
	});
});
describe("Parser helper should handle book ranges (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (hat)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1John - 3John").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1John – 3John").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1John — 3John").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (hat)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (hat)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
