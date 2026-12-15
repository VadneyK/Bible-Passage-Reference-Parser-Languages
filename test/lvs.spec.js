import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lvs.js";

describe("Localized book Gen (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (lvs)", () => {
		assert.equal(p.parse("Pirmā Mozus 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Mozus 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1Moz 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (lvs)", () => {
		const samples = [
			"Pirmā Mozus 1:1",
			"1. Mozus 1:1",
			"1Moz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (lvs)", () => {
		assert.equal(p.parse("Otra Mozus 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Mozus 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2Moz 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (lvs)", () => {
		const samples = [
			"Otra Mozus 1:1",
			"2. Mozus 1:1",
			"2Moz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (lvs)", () => {
		assert.equal(p.parse("Trešā Mozus 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Mozus 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3Moz 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (lvs)", () => {
		const samples = [
			"Trešā Mozus 1:1",
			"3. Mozus 1:1",
			"3Moz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (lvs)", () => {
		assert.equal(p.parse("Ceturtā Mozus 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Mozus 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4Moz 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (lvs)", () => {
		const samples = [
			"Ceturtā Mozus 1:1",
			"4. Mozus 1:1",
			"4Moz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (lvs)", () => {
		assert.equal(p.parse("Ecclesiasticus 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sirach 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sīr 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (lvs)", () => {
		const samples = [
			"Ecclesiasticus 1:1",
			"Sirach 1:1",
			"Sīr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (lvs)", () => {
		assert.equal(p.parse("Wisdom of Solomon 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Sāl 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (lvs)", () => {
		const samples = [
			"Wisdom of Solomon 1:1",
			"Sāl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (lvs)", () => {
		assert.equal(p.parse("Vaimanu dziesmas 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Raudu dziesmas 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Raud 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Rdz 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Vdz 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (lvs)", () => {
		const samples = [
			"Vaimanu dziesmas 1:1",
			"Raudu dziesmas 1:1",
			"Raud 1:1",
			"Rdz 1:1",
			"Vdz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (lvs)", () => {
		assert.equal(p.parse("Letter of Jeremiah 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Jerv 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (lvs)", () => {
		const samples = [
			"Letter of Jeremiah 1:1",
			"Jerv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lvs)", () => {
		assert.equal(p.parse("Jaņa Atklāsmes Grāmata 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Jāņa atklāsmes 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Parādīšanas 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Atklāsmes 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Parād 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Atkl 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lvs)", () => {
		const samples = [
			"Jaņa Atklāsmes Grāmata 1:1",
			"Jāņa atklāsmes 1:1",
			"Parādīšanas 1:1",
			"Atklāsmes 1:1",
			"Parād 1:1",
			"Atkl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (lvs)", () => {
		assert.equal(p.parse("Prayer of Manasseh 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Man 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (lvs)", () => {
		const samples = [
			"Prayer of Manasseh 1:1",
			"Man 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (lvs)", () => {
		assert.equal(p.parse("Piektā Mozus 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5. Mozus 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5Moz 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (lvs)", () => {
		const samples = [
			"Piektā Mozus 1:1",
			"5. Mozus 1:1",
			"5Moz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (lvs)", () => {
		assert.equal(p.parse("Jozuas 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joz 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (lvs)", () => {
		const samples = [
			"Jozuas 1:1",
			"Joz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (lvs)", () => {
		assert.equal(p.parse("Sog̒u 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Soģu 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Soģ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (lvs)", () => {
		const samples = [
			"Sog̒u 1:1",
			"Soģu 1:1",
			"Soģ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (lvs)", () => {
		assert.equal(p.parse("Rutes 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (lvs)", () => {
		const samples = [
			"Rutes 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (lvs)", () => {
		assert.equal(p.parse("1 Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Pirmā Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Pirmā. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("2Ezr 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (lvs)", () => {
		const samples = [
			"1 Esdras 1:1",
			"1. Esdras 1:1",
			"Pirmā Esdras 1:1",
			"Pirmā. Esdras 1:1",
			"2Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (lvs)", () => {
		assert.equal(p.parse("Jesajas 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jesaja 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jes 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (lvs)", () => {
		const samples = [
			"Jesajas 1:1",
			"Jesaja 1:1",
			"Jes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (lvs)", () => {
		assert.equal(p.parse("1 Samuela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuēla 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuēla 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Pirmā Samuela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Pirmā Samuēla 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Pirmā. Samuela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Pirmā. Samuēla 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (lvs)", () => {
		const samples = [
			"1 Samuela 1:1",
			"1 Samuēla 1:1",
			"1. Samuela 1:1",
			"1. Samuēla 1:1",
			"Pirmā Samuela 1:1",
			"Pirmā Samuēla 1:1",
			"Pirmā. Samuela 1:1",
			"Pirmā. Samuēla 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (lvs)", () => {
		assert.equal(p.parse("2 Samuela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuēla 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuēla 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Otra Samuela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Otra Samuēla 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Otra. Samuela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Otra. Samuēla 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (lvs)", () => {
		const samples = [
			"2 Samuela 1:1",
			"2 Samuēla 1:1",
			"2. Samuela 1:1",
			"2. Samuēla 1:1",
			"Otra Samuela 1:1",
			"Otra Samuēla 1:1",
			"Otra. Samuela 1:1",
			"Otra. Samuēla 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (lvs)", () => {
		assert.equal(p.parse("1 Ķēniņu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Ķēniņu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Pirmā Ķēniņu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Pirmā. Ķēniņu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Ķēn 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (lvs)", () => {
		const samples = [
			"1 Ķēniņu 1:1",
			"1. Ķēniņu 1:1",
			"Pirmā Ķēniņu 1:1",
			"Pirmā. Ķēniņu 1:1",
			"1Ķēn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (lvs)", () => {
		assert.equal(p.parse("2 Ķēniņu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Ķēniņu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Otra Ķēniņu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Otra. Ķēniņu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Ķēn 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (lvs)", () => {
		const samples = [
			"2 Ķēniņu 1:1",
			"2. Ķēniņu 1:1",
			"Otra Ķēniņu 1:1",
			"Otra. Ķēniņu 1:1",
			"2Ķēn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (lvs)", () => {
		assert.equal(p.parse("1Laik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1L 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Laiku 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Laiku 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Pirmā Laiku 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Pirmā. Laiku 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (lvs)", () => {
		const samples = [
			"1Laik 1:1",
			"1L 1:1",
			"1 Laiku 1:1",
			"1. Laiku 1:1",
			"Pirmā Laiku 1:1",
			"Pirmā. Laiku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (lvs)", () => {
		assert.equal(p.parse("Otrā Laiku 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Laik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2L 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Laiku 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Laiku 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Otra Laiku 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Otra. Laiku 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (lvs)", () => {
		const samples = [
			"Otrā Laiku 1:1",
			"2Laik 1:1",
			"2L 1:1",
			"2 Laiku 1:1",
			"2. Laiku 1:1",
			"Otra Laiku 1:1",
			"Otra. Laiku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (lvs)", () => {
		assert.equal(p.parse("Ezras 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (lvs)", () => {
		const samples = [
			"Ezras 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (lvs)", () => {
		assert.equal(p.parse("Nechemijas 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemijas 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehem 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (lvs)", () => {
		const samples = [
			"Nechemijas 1:1",
			"Nehemijas 1:1",
			"Nehem 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (lvs)", () => {
		assert.equal(p.parse("Esteres 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (lvs)", () => {
		const samples = [
			"Esteres 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (lvs)", () => {
		assert.equal(p.parse("Ījaba 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ījab 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Īj 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (lvs)", () => {
		const samples = [
			"Ījaba 1:1",
			"Ījab 1:1",
			"Īj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (lvs)", () => {
		assert.equal(p.parse("Dāvida dziesmas 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Dāv.dz 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmi 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalms 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Dāvida dziesma 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (lvs)", () => {
		const samples = [
			"Dāvida dziesmas 1:1",
			"Dāv.dz 1:1",
			"Psalmi 1:1",
			"Ps 1:1",
			"Psalms 1:1",
			"Dāvida dziesma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (lvs)", () => {
		assert.equal(p.parse("Salamana Pamācības 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Sakāmie vārdi 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Sakāmvārdi 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pam 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Sak 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (lvs)", () => {
		const samples = [
			"Salamana Pamācības 1:1",
			"Sakāmie vārdi 1:1",
			"Sakāmvārdi 1:1",
			"Pam 1:1",
			"Sak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (lvs)", () => {
		assert.equal(p.parse("Salamans mācītājs 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mācītājs 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Māc 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (lvs)", () => {
		const samples = [
			"Salamans mācītājs 1:1",
			"Mācītājs 1:1",
			"Māc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (lvs)", () => {
		assert.equal(p.parse("Dziesmu dziesma 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Augstā dziesma 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Augst.dz 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Dz 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (lvs)", () => {
		const samples = [
			"Dziesmu dziesma 1:1",
			"Augstā dziesma 1:1",
			"Augst.dz 1:1",
			"Dz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (lvs)", () => {
		assert.equal(p.parse("Jeremijas 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremija 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (lvs)", () => {
		const samples = [
			"Jeremijas 1:1",
			"Jeremija 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (lvs)", () => {
		assert.equal(p.parse("Ecechiela 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ecehiēla 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ecēhiēla 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ecehiēls 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eceh 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ech 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (lvs)", () => {
		const samples = [
			"Ecechiela 1:1",
			"Ecehiēla 1:1",
			"Ecēhiēla 1:1",
			"Ecehiēls 1:1",
			"Eceh 1:1",
			"Ech 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (lvs)", () => {
		assert.equal(p.parse("Daniēla 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Daniēls 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (lvs)", () => {
		const samples = [
			"Daniēla 1:1",
			"Daniēls 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (lvs)", () => {
		assert.equal(p.parse("Hozejas 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hozeja 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hoz 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (lvs)", () => {
		const samples = [
			"Hozejas 1:1",
			"Hozeja 1:1",
			"Hoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (lvs)", () => {
		assert.equal(p.parse("Joēla 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joēls 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joēl 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (lvs)", () => {
		const samples = [
			"Joēla 1:1",
			"Joēls 1:1",
			"Joēl 1:1",
			"Jl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (lvs)", () => {
		assert.equal(p.parse("Amosa 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (lvs)", () => {
		const samples = [
			"Amosa 1:1",
			"Amos 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (lvs)", () => {
		assert.equal(p.parse("Obadija 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadjas 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ob 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (lvs)", () => {
		const samples = [
			"Obadija 1:1",
			"Obadjas 1:1",
			"Obad 1:1",
			"Ob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (lvs)", () => {
		assert.equal(p.parse("Jonas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (lvs)", () => {
		const samples = [
			"Jonas 1:1",
			"Jona 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (lvs)", () => {
		assert.equal(p.parse("Michas 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mihas 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Miha 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mih 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (lvs)", () => {
		const samples = [
			"Michas 1:1",
			"Mihas 1:1",
			"Miha 1:1",
			"Mih 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (lvs)", () => {
		assert.equal(p.parse("Nachuma 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahuma 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahūma 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nakums 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nak 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (lvs)", () => {
		const samples = [
			"Nachuma 1:1",
			"Nahuma 1:1",
			"Nahūma 1:1",
			"Nakums 1:1",
			"Nah 1:1",
			"Nak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (lvs)", () => {
		assert.equal(p.parse("Habakuka 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakuks 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habak 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (lvs)", () => {
		const samples = [
			"Habakuka 1:1",
			"Habakuks 1:1",
			"Habak 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (lvs)", () => {
		assert.equal(p.parse("Cefanija 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Cefanjas 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Cef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (lvs)", () => {
		const samples = [
			"Cefanija 1:1",
			"Cefanjas 1:1",
			"Cef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (lvs)", () => {
		assert.equal(p.parse("Hagaja 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (lvs)", () => {
		const samples = [
			"Hagaja 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (lvs)", () => {
		assert.equal(p.parse("Caharijas 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Cakarijas 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zaharijas 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zaharija 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zaha 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Cah 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zah 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (lvs)", () => {
		const samples = [
			"Caharijas 1:1",
			"Cakarijas 1:1",
			"Zaharijas 1:1",
			"Zaharija 1:1",
			"Zaha 1:1",
			"Cah 1:1",
			"Zah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (lvs)", () => {
		assert.equal(p.parse("Maleachija 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Maleahija 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malahija 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (lvs)", () => {
		const samples = [
			"Maleachija 1:1",
			"Maleahija 1:1",
			"Malahija 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lvs)", () => {
		assert.equal(p.parse("Mateja Evaņg̒elijs 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mateja evaņģēlijs 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mateja ev. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mateja 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lvs)", () => {
		const samples = [
			"Mateja Evaņg̒elijs 1:1",
			"Mateja evaņģēlijs 1:1",
			"Mateja ev. 1:1",
			"Mateja 1:1",
			"Mat 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lvs)", () => {
		assert.equal(p.parse("Marka Evaņg̒elijs 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marka evaņģēlijs 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marka ev. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marka 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lvs)", () => {
		const samples = [
			"Marka Evaņg̒elijs 1:1",
			"Marka evaņģēlijs 1:1",
			"Marka ev. 1:1",
			"Marka 1:1",
			"Mark 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lvs)", () => {
		assert.equal(p.parse("Lūkas Evaņg̒elijs 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lūkas evaņģēlijs 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lūkas ev. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lūkas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lūk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lvs)", () => {
		const samples = [
			"Lūkas Evaņg̒elijs 1:1",
			"Lūkas evaņģēlijs 1:1",
			"Lūkas ev. 1:1",
			"Lūkas 1:1",
			"Lūk 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lvs)", () => {
		assert.equal(p.parse("Jāņa 1. Vēstule 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Jāņ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Jņ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jāņa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jāņa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Pirmā Jāņa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Pirmā. Jāņa 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lvs)", () => {
		const samples = [
			"Jāņa 1. Vēstule 1:1",
			"1Jāņ 1:1",
			"1Jņ 1:1",
			"1 Jāņa 1:1",
			"1. Jāņa 1:1",
			"Pirmā Jāņa 1:1",
			"Pirmā. Jāņa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lvs)", () => {
		assert.equal(p.parse("Jāņa 2. Vēstule 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Jāņ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Jņ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jāņa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jāņa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Otra Jāņa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Otra. Jāņa 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lvs)", () => {
		const samples = [
			"Jāņa 2. Vēstule 1:1",
			"2Jāņ 1:1",
			"2Jņ 1:1",
			"2 Jāņa 1:1",
			"2. Jāņa 1:1",
			"Otra Jāņa 1:1",
			"Otra. Jāņa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lvs)", () => {
		assert.equal(p.parse("Jāņa 3. Vēstule 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jāņa 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jāņ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jņ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jāņa 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lvs)", () => {
		const samples = [
			"Jāņa 3. Vēstule 1:1",
			"3. Jāņa 1:1",
			"3Jāņ 1:1",
			"3Jņ 1:1",
			"3 Jāņa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lvs)", () => {
		assert.equal(p.parse("Jāņa Evaņg̒elijs 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jāņa evaņģēlijs 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jāņa ev. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jāņa 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jāņ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jņ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lvs)", () => {
		const samples = [
			"Jāņa Evaņg̒elijs 1:1",
			"Jāņa evaņģēlijs 1:1",
			"Jāņa ev. 1:1",
			"Jāņa 1:1",
			"Jāņ 1:1",
			"Jņ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lvs)", () => {
		assert.equal(p.parse("Apustuļu darbi 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ap.darb 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Apd 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lvs)", () => {
		const samples = [
			"Apustuļu darbi 1:1",
			"Ap.darb 1:1",
			"Apd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lvs)", () => {
		assert.equal(p.parse("Pāvilavēstulē Romiešiem 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romiešiem 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lvs)", () => {
		const samples = [
			"Pāvilavēstulē Romiešiem 1:1",
			"Romiešiem 1:1",
			"Rom 1:1",
			"Rm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lvs)", () => {
		assert.equal(p.parse("Pāvila 1. Vēstule Korintiešiem 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintiešiem 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintiešiem 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Pirmā Korintiešiem 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Pirmā. Korintiešiem 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lvs)", () => {
		const samples = [
			"Pāvila 1. Vēstule Korintiešiem 1:1",
			"1Kor 1:1",
			"1 Korintiešiem 1:1",
			"1. Korintiešiem 1:1",
			"Pirmā Korintiešiem 1:1",
			"Pirmā. Korintiešiem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lvs)", () => {
		assert.equal(p.parse("Pāvila 2. Vēstule Korintiešiem 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintiešiem 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintiešiem 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Otra Korintiešiem 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Otra. Korintiešiem 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lvs)", () => {
		const samples = [
			"Pāvila 2. Vēstule Korintiešiem 1:1",
			"2Kor 1:1",
			"2 Korintiešiem 1:1",
			"2. Korintiešiem 1:1",
			"Otra Korintiešiem 1:1",
			"Otra. Korintiešiem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lvs)", () => {
		assert.equal(p.parse("Pāvila Vēstule Kolosiešiem 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosiešiem 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lvs)", () => {
		const samples = [
			"Pāvila Vēstule Kolosiešiem 1:1",
			"Kolosiešiem 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lvs)", () => {
		assert.equal(p.parse("Pāvila Vēstule Galatiešiem 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatiešiem 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lvs)", () => {
		const samples = [
			"Pāvila Vēstule Galatiešiem 1:1",
			"Galatiešiem 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lvs)", () => {
		assert.equal(p.parse("Pāvila Vēstule Efeziešiem 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesiešiem 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efeziešiem 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lvs)", () => {
		const samples = [
			"Pāvila Vēstule Efeziešiem 1:1",
			"Efesiešiem 1:1",
			"Efeziešiem 1:1",
			"Efe 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lvs)", () => {
		assert.equal(p.parse("Pāvila Vēstule Filipiešiem 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipiešiem 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lvs)", () => {
		const samples = [
			"Pāvila Vēstule Filipiešiem 1:1",
			"Filipiešiem 1:1",
			"Filip 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lvs)", () => {
		assert.equal(p.parse("Pāvila 1. Vēstule Tesalonikiešiem 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesaloniķiešiem 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonīkiešiem 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloniķiešiem 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonīkiešiem 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Pirmā Tesaloniķiešiem 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Pirmā Tesalonīkiešiem 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Pirmā. Tesaloniķiešiem 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Pirmā. Tesalonīkiešiem 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lvs)", () => {
		const samples = [
			"Pāvila 1. Vēstule Tesalonikiešiem 1:1",
			"1Tes 1:1",
			"1 Tesaloniķiešiem 1:1",
			"1 Tesalonīkiešiem 1:1",
			"1. Tesaloniķiešiem 1:1",
			"1. Tesalonīkiešiem 1:1",
			"Pirmā Tesaloniķiešiem 1:1",
			"Pirmā Tesalonīkiešiem 1:1",
			"Pirmā. Tesaloniķiešiem 1:1",
			"Pirmā. Tesalonīkiešiem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lvs)", () => {
		assert.equal(p.parse("Pāvila 2. Vēstule Tesaloniķiešiem 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesaloniķiešiem 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonīkiešiem 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloniķiešiem 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonīkiešiem 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Otra Tesaloniķiešiem 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Otra Tesalonīkiešiem 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Otra. Tesaloniķiešiem 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Otra. Tesalonīkiešiem 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lvs)", () => {
		const samples = [
			"Pāvila 2. Vēstule Tesaloniķiešiem 1:1",
			"2Tes 1:1",
			"2 Tesaloniķiešiem 1:1",
			"2 Tesalonīkiešiem 1:1",
			"2. Tesaloniķiešiem 1:1",
			"2. Tesalonīkiešiem 1:1",
			"Otra Tesaloniķiešiem 1:1",
			"Otra Tesalonīkiešiem 1:1",
			"Otra. Tesaloniķiešiem 1:1",
			"Otra. Tesalonīkiešiem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lvs)", () => {
		assert.equal(p.parse("Pāvila 1. Vēstule Timotejam 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timotejam 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotejam 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Pirmā Timotejam 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Pirmā. Timotejam 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lvs)", () => {
		const samples = [
			"Pāvila 1. Vēstule Timotejam 1:1",
			"1Tim 1:1",
			"1 Timotejam 1:1",
			"1. Timotejam 1:1",
			"Pirmā Timotejam 1:1",
			"Pirmā. Timotejam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lvs)", () => {
		assert.equal(p.parse("Pāvila 2. Vēstule Timotejam 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timotejam 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotejam 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Otra Timotejam 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Otra. Timotejam 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lvs)", () => {
		const samples = [
			"Pāvila 2. Vēstule Timotejam 1:1",
			"2Tim 1:1",
			"2 Timotejam 1:1",
			"2. Timotejam 1:1",
			"Otra Timotejam 1:1",
			"Otra. Timotejam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lvs)", () => {
		assert.equal(p.parse("Pāvila Vēstule Tītam 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titam 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titum 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lvs)", () => {
		const samples = [
			"Pāvila Vēstule Tītam 1:1",
			"Titam 1:1",
			"Titum 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lvs)", () => {
		assert.equal(p.parse("Pāvila Vēstule Filemonam 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemonam 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lvs)", () => {
		const samples = [
			"Pāvila Vēstule Filemonam 1:1",
			"Filemonam 1:1",
			"Filem 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lvs)", () => {
		assert.equal(p.parse("Vēstule Ebrējiem 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebrejiem 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lvs)", () => {
		const samples = [
			"Vēstule Ebrējiem 1:1",
			"Ebrejiem 1:1",
			"Ebr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lvs)", () => {
		assert.equal(p.parse("Jēkaba Vēstule 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jēkaba 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jēk 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jk 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lvs)", () => {
		const samples = [
			"Jēkaba Vēstule 1:1",
			"Jēkaba 1:1",
			"Jēk 1:1",
			"Jk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lvs)", () => {
		assert.equal(p.parse("1 Pētera 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pētera 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pirmā Pētera 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pirmā. Pētera 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pēteŗa 1. Vēstule 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pēt 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lvs)", () => {
		const samples = [
			"1 Pētera 1:1",
			"1. Pētera 1:1",
			"Pirmā Pētera 1:1",
			"Pirmā. Pētera 1:1",
			"Pēteŗa 1. Vēstule 1:1",
			"1Pēt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lvs)", () => {
		assert.equal(p.parse("2 Pētera 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pētera 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Otra Pētera 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Otra. Pētera 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pēteŗa 2. Vēstule 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pēt 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lvs)", () => {
		const samples = [
			"2 Pētera 1:1",
			"2. Pētera 1:1",
			"Otra Pētera 1:1",
			"Otra. Pētera 1:1",
			"Pēteŗa 2. Vēstule 1:1",
			"2Pēt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lvs)", () => {
		assert.equal(p.parse("Jūdas Vēstule 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jūdas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jūd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lvs)", () => {
		const samples = [
			"Jūdas Vēstule 1:1",
			"Jūdas 1:1",
			"Jūd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (lvs)", () => {
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (lvs)", () => {
		const samples = [
			"Tobit 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (lvs)", () => {
		assert.equal(p.parse("Judith 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (lvs)", () => {
		const samples = [
			"Judith 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (lvs)", () => {
		assert.equal(p.parse("Baruch 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (lvs)", () => {
		const samples = [
			"Baruch 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (lvs)", () => {
		assert.equal(p.parse("1Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Maccabees 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Maccabees 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Pirmā Maccabees 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Pirmā. Maccabees 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (lvs)", () => {
		const samples = [
			"1Mak 1:1",
			"1 Maccabees 1:1",
			"1. Maccabees 1:1",
			"Pirmā Maccabees 1:1",
			"Pirmā. Maccabees 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (lvs)", () => {
		assert.equal(p.parse("2Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Maccabees 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Maccabees 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Otra Maccabees 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Otra. Maccabees 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (lvs)", () => {
		const samples = [
			"2Mak 1:1",
			"2 Maccabees 1:1",
			"2. Maccabees 1:1",
			"Otra Maccabees 1:1",
			"Otra. Maccabees 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (lvs)", () => {
		assert.equal(p.parse("3Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Maccabees 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Maccabees 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (lvs)", () => {
		const samples = [
			"3Mak 1:1",
			"3 Maccabees 1:1",
			"3. Maccabees 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (lvs)", () => {
		assert.equal(p.parse("4 Maccabees 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Mak 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (lvs)", () => {
		const samples = [
			"4 Maccabees 1:1",
			"4Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (lvs)", () => {
		assert.equal(p.parse("Esther Greek 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("EstS 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (lvs)", () => {
		const samples = [
			"Esther Greek 1:1",
			"EstS 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle titles (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (lvs)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle book ranges (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lvs)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Jāņa 1. Vēstule - Jāņa 3. Vēstule").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Jāņa 1. Vēstule – Jāņa 3. Vēstule").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Jāņa 1. Vēstule — Jāņa 3. Vēstule").osis(), "1John.1-3John.1");
	});
});
describe("Custom tests (lvs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle custom tests", () => {
		assert.equal(p.parse("23. psalms").osis(), "Ps.23");
		assert.deepEqual(p.parse("23. psalms").osis_and_indices().map((found) => found.indices), [[0,10]]);
		assert.equal(p.parse("Dāvida dziesma 23").osis(), "Ps.23");
		assert.deepEqual(p.parse("Dāvida dziesma 23").osis_and_indices().map((found) => found.indices), [[0,17]]);
	});
});
