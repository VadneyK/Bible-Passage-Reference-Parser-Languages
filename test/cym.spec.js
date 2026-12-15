import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/cym.js";

describe("Localized book John (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (cym)", () => {
		assert.equal(p.parse("S. Ioan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ioan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("In 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (cym)", () => {
		const samples = [
			"S. Ioan 1:1",
			"Ioan 1:1",
			"John 1:1",
			"In 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (cym)", () => {
		assert.equal(p.parse("1 Tymothiws 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timotheus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotheus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timotheus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timotheus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (cym)", () => {
		const samples = [
			"1 Tymothiws 1:1",
			"1 Timotheus 1:1",
			"1. Timotheus 1:1",
			"I Timotheus 1:1",
			"I. Timotheus 1:1",
			"1 Tim 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (cym)", () => {
		assert.equal(p.parse("Galarnad Ieremia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Galarnad Jeremiah 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Galarnad 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Galar 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Galarnad Ieremi 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (cym)", () => {
		const samples = [
			"Galarnad Ieremia 1:1",
			"Galarnad Jeremiah 1:1",
			"Galarnad 1:1",
			"Galar 1:1",
			"Lam 1:1",
			"Galarnad Ieremi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gen (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (cym)", () => {
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (cym)", () => {
		const samples = [
			"Genesis 1:1",
			"Gen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (cym)", () => {
		assert.equal(p.parse("Ecsodus 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exodus 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ecs 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ex 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (cym)", () => {
		const samples = [
			"Ecsodus 1:1",
			"Exodus 1:1",
			"Exod 1:1",
			"Ecs 1:1",
			"Ex 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (cym)", () => {
		assert.equal(p.parse("Bel a'r Ddraig 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (cym)", () => {
		const samples = [
			"Bel a'r Ddraig 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (cym)", () => {
		assert.equal(p.parse("Lefiticus 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lef 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (cym)", () => {
		const samples = [
			"Lefiticus 1:1",
			"Lef 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (cym)", () => {
		assert.equal(p.parse("Numeri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (cym)", () => {
		const samples = [
			"Numeri 1:1",
			"Num 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (cym)", () => {
		assert.equal(p.parse("Ecclesiasticus 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (cym)", () => {
		const samples = [
			"Ecclesiasticus 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (cym)", () => {
		assert.equal(p.parse("Doethineb Solomon 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Doethineb 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (cym)", () => {
		const samples = [
			"Doethineb Solomon 1:1",
			"Wis 1:1",
			"Doethineb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (cym)", () => {
		assert.equal(p.parse("Llythyr Jeremeia 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Epistol Jeremi 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Epistola Dedicatoria 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (cym)", () => {
		const samples = [
			"Llythyr Jeremeia 1:1",
			"EpJer 1:1",
			"Epistol Jeremi 1:1",
			"Epistola Dedicatoria 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (cym)", () => {
		assert.equal(p.parse("Datguddiad 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Datgudd 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Dat 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Gweledigeth 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Dadguddiad 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Gweledigaeth Ioan 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Dadguddiad Ioan 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (cym)", () => {
		const samples = [
			"Datguddiad 1:1",
			"Datgudd 1:1",
			"Dat 1:1",
			"Rev 1:1",
			"Gweledigeth 1:1",
			"Dadguddiad 1:1",
			"Gweledigaeth Ioan 1:1",
			"Dadguddiad Ioan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (cym)", () => {
		assert.equal(p.parse("Gweddi Manasse 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Gweddi Manasses 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (cym)", () => {
		const samples = [
			"Gweddi Manasse 1:1",
			"PrMan 1:1",
			"Gweddi Manasses 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (cym)", () => {
		assert.equal(p.parse("Deuteronomium 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (cym)", () => {
		const samples = [
			"Deuteronomium 1:1",
			"Deut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (cym)", () => {
		assert.equal(p.parse("Josuah 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Iosuah 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (cym)", () => {
		const samples = [
			"Josuah 1:1",
			"Josua 1:1",
			"Josh 1:1",
			"Jos 1:1",
			"Iosuah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (cym)", () => {
		assert.equal(p.parse("Barnwyr 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Barn 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Barn-wŷr 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (cym)", () => {
		const samples = [
			"Barnwyr 1:1",
			"Barn 1:1",
			"Judg 1:1",
			"Barn-wŷr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (cym)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (cym)", () => {
		const samples = [
			"Ruth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (cym)", () => {
		assert.equal(p.parse("1 Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Esdras 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3.Esdras 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (cym)", () => {
		const samples = [
			"1 Esdras 1:1",
			"1. Esdras 1:1",
			"I Esdras 1:1",
			"I. Esdras 1:1",
			"1Esd 1:1",
			"3.Esdras 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (cym)", () => {
		assert.equal(p.parse("2 Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Esdras 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("4.Esdras 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (cym)", () => {
		const samples = [
			"2 Esdras 1:1",
			"2. Esdras 1:1",
			"II Esdras 1:1",
			"II. Esdras 1:1",
			"2Esd 1:1",
			"4.Esdras 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (cym)", () => {
		assert.equal(p.parse("Isaiah 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Eseia 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isiah 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Esai 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isai 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Esa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Eshaiah 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Esay 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (cym)", () => {
		const samples = [
			"Isaiah 1:1",
			"Eseia 1:1",
			"Isiah 1:1",
			"Esai 1:1",
			"Isai 1:1",
			"Esa 1:1",
			"Isa 1:1",
			"Eshaiah 1:1",
			"Esay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (cym)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (cym)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1. Samuel 1:1",
			"I Samuel 1:1",
			"I. Samuel 1:1",
			"1 Sam 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (cym)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (cym)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2. Samuel 1:1",
			"II Samuel 1:1",
			"II. Samuel 1:1",
			"2 Sam 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (cym)", () => {
		assert.equal(p.parse("1 Brenhinoedd 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Breninoedd 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Brenhinoedd 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Breninoedd 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Brenhinoedd 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Breninoedd 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Brenhinoedd 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Breninoedd 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Bren 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (cym)", () => {
		const samples = [
			"1 Brenhinoedd 1:1",
			"1 Breninoedd 1:1",
			"1. Brenhinoedd 1:1",
			"1. Breninoedd 1:1",
			"I Brenhinoedd 1:1",
			"I Breninoedd 1:1",
			"I. Brenhinoedd 1:1",
			"I. Breninoedd 1:1",
			"1 Bren 1:1",
			"1Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (cym)", () => {
		assert.equal(p.parse("2 Brenhinoedd 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Breninoedd 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Brenhinoedd 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Breninoedd 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Brenhinoedd 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Breninoedd 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Brenhinoedd 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Breninoedd 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Bren 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (cym)", () => {
		const samples = [
			"2 Brenhinoedd 1:1",
			"2 Breninoedd 1:1",
			"2. Brenhinoedd 1:1",
			"2. Breninoedd 1:1",
			"II Brenhinoedd 1:1",
			"II Breninoedd 1:1",
			"II. Brenhinoedd 1:1",
			"II. Breninoedd 1:1",
			"2 Bren 1:1",
			"2Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (cym)", () => {
		assert.equal(p.parse("1 Cronicl 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Cronicl 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Cronicl 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Cronicl 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Cron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Cr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (cym)", () => {
		const samples = [
			"1 Cronicl 1:1",
			"1. Cronicl 1:1",
			"I Cronicl 1:1",
			"I. Cronicl 1:1",
			"1 Cron 1:1",
			"1 Cr 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (cym)", () => {
		assert.equal(p.parse("2 Cronicl 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Cronicl 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Cronicl 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Cronicl 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Cron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Cr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (cym)", () => {
		const samples = [
			"2 Cronicl 1:1",
			"2. Cronicl 1:1",
			"II Cronicl 1:1",
			"II. Cronicl 1:1",
			"2 Cron 1:1",
			"2 Cr 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (cym)", () => {
		assert.equal(p.parse("Esra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (cym)", () => {
		const samples = [
			"Esra 1:1",
			"Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (cym)", () => {
		assert.equal(p.parse("Nehemeia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemiah 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("2.Esdras neu Nehemias 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (cym)", () => {
		const samples = [
			"Nehemeia 1:1",
			"Nehemiah 1:1",
			"Neh 1:1",
			"2.Esdras neu Nehemias 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (cym)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Yr ychwanegiadau at Esther 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Esther (Y Rhan Arall) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Darn o lyfr Esther 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (cym)", () => {
		const samples = [
			"GkEsth 1:1",
			"Yr ychwanegiadau at Esther 1:1",
			"Esther (Y Rhan Arall) 1:1",
			"Darn o lyfr Esther 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (cym)", () => {
		assert.equal(p.parse("Esther 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (cym)", () => {
		const samples = [
			"Esther 1:1",
			"Ester 1:1",
			"Esth 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (cym)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Iöb 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Iob 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (cym)", () => {
		const samples = [
			"Job 1:1",
			"Iöb 1:1",
			"Iob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (cym)", () => {
		assert.equal(p.parse("Psalm 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmae 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmau 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salmau 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salm 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (cym)", () => {
		const samples = [
			"Psalm 1:1",
			"Psalmae 1:1",
			"Psalmau 1:1",
			"Salmau 1:1",
			"Salm 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (cym)", () => {
		assert.equal(p.parse("Gweddi Asarias 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (cym)", () => {
		const samples = [
			"Gweddi Asarias 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (cym)", () => {
		assert.equal(p.parse("Diarhebion 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Diarebion 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Diar 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Diharebion 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (cym)", () => {
		const samples = [
			"Diarhebion 1:1",
			"Diarebion 1:1",
			"Prov 1:1",
			"Diar 1:1",
			"Diharebion 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (cym)", () => {
		assert.equal(p.parse("Ecclesiastes 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Pregethwr 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Preg 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Y Pregethwr 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Pregeth-wr 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (cym)", () => {
		const samples = [
			"Ecclesiastes 1:1",
			"Pregethwr 1:1",
			"Eccl 1:1",
			"Preg 1:1",
			"Y Pregethwr 1:1",
			"Pregeth-wr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (cym)", () => {
		assert.equal(p.parse("Cân y Tri Llanc 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Cân y Tri Lanc 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Cân y tri llangc 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (cym)", () => {
		const samples = [
			"Cân y Tri Llanc 1:1",
			"Cân y Tri Lanc 1:1",
			"SgThree 1:1",
			"Cân y tri llangc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (cym)", () => {
		assert.equal(p.parse("Caniad Solomon 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Caniadau 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Can 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Caniadau Salomon 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (cym)", () => {
		const samples = [
			"Caniad Solomon 1:1",
			"Caniadau 1:1",
			"Song 1:1",
			"Can 1:1",
			"Caniadau Salomon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (cym)", () => {
		assert.equal(p.parse("Jeremeia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremiah 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ieremi 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (cym)", () => {
		const samples = [
			"Jeremeia 1:1",
			"Jeremiah 1:1",
			"Jer 1:1",
			"Ieremi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (cym)", () => {
		assert.equal(p.parse("Eseciel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezeciel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Esec 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezec 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (cym)", () => {
		const samples = [
			"Eseciel 1:1",
			"Ezeciel 1:1",
			"Esec 1:1",
			"Ezec 1:1",
			"Ezek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (cym)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (cym)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (cym)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Osea 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (cym)", () => {
		const samples = [
			"Hosea 1:1",
			"Hos 1:1",
			"Osea 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (cym)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jl 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Ioel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (cym)", () => {
		const samples = [
			"Joel 1:1",
			"Jl 1:1",
			"Ioel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (cym)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (cym)", () => {
		const samples = [
			"Amos 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (cym)", () => {
		assert.equal(p.parse("Obadeia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadiah 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ob 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abdias 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (cym)", () => {
		const samples = [
			"Obadeia 1:1",
			"Obadiah 1:1",
			"Obad 1:1",
			"Ob 1:1",
			"Obadia 1:1",
			"Abdias 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (cym)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Iona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Ionas 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (cym)", () => {
		const samples = [
			"Jonah 1:1",
			"Jona 1:1",
			"Jon 1:1",
			"Iona 1:1",
			"Ionas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (cym)", () => {
		assert.equal(p.parse("Micah 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Micha 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mica 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Michaes 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (cym)", () => {
		const samples = [
			"Micah 1:1",
			"Micha 1:1",
			"Mica 1:1",
			"Mic 1:1",
			"Michaes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (cym)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (cym)", () => {
		const samples = [
			"Nahum 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (cym)", () => {
		assert.equal(p.parse("Habaccuc 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habacuc 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (cym)", () => {
		const samples = [
			"Habaccuc 1:1",
			"Habacuc 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (cym)", () => {
		assert.equal(p.parse("Seffaneia 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zephaniah 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zephan 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Seff 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Seph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Tsephanïah 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sophonia 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (cym)", () => {
		const samples = [
			"Seffaneia 1:1",
			"Zephaniah 1:1",
			"Zephan 1:1",
			"Seff 1:1",
			"Seph 1:1",
			"Zeph 1:1",
			"Tsephanïah 1:1",
			"Sophonia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (cym)", () => {
		assert.equal(p.parse("Haggai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Aggeus 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (cym)", () => {
		const samples = [
			"Haggai 1:1",
			"Hag 1:1",
			"Aggeus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (cym)", () => {
		assert.equal(p.parse("Sechareia 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zechariah 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zec 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zacharias 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (cym)", () => {
		const samples = [
			"Sechareia 1:1",
			"Zechariah 1:1",
			"Sech 1:1",
			"Zech 1:1",
			"Zec 1:1",
			"Zacharias 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (cym)", () => {
		assert.equal(p.parse("Malachi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malaci 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (cym)", () => {
		const samples = [
			"Malachi 1:1",
			"Mal 1:1",
			"Malaci 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (cym)", () => {
		assert.equal(p.parse("Matthew 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mathew 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matth 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mth 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("S. Matthew 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matthaw 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matthew Lefi 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (cym)", () => {
		const samples = [
			"Matthew 1:1",
			"Mathew 1:1",
			"Matth 1:1",
			"Matt 1:1",
			"Mat 1:1",
			"Mth 1:1",
			"S. Matthew 1:1",
			"Matthaw 1:1",
			"Matthew Lefi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (cym)", () => {
		assert.equal(p.parse("Marc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("S. Marc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Ioan Marc 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (cym)", () => {
		const samples = [
			"Marc 1:1",
			"Mark 1:1",
			"Mc 1:1",
			"S. Marc 1:1",
			"Ioan Marc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (cym)", () => {
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("S. Luc 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luwc 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (cym)", () => {
		const samples = [
			"Luke 1:1",
			"Luc 1:1",
			"S. Luc 1:1",
			"Luk 1:1",
			"Luwc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (cym)", () => {
		assert.equal(p.parse("1 Ioan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 In 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ioan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Ioan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Ioan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (cym)", () => {
		const samples = [
			"1 Ioan 1:1",
			"1John 1:1",
			"1 In 1:1",
			"1. Ioan 1:1",
			"I Ioan 1:1",
			"I. Ioan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (cym)", () => {
		assert.equal(p.parse("2 Ioan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 In 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ioan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Ioan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Ioan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (cym)", () => {
		const samples = [
			"2 Ioan 1:1",
			"2John 1:1",
			"2 In 1:1",
			"2. Ioan 1:1",
			"II Ioan 1:1",
			"II. Ioan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (cym)", () => {
		assert.equal(p.parse("3 Ioan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 In 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ioan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Ioan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Ioan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (cym)", () => {
		const samples = [
			"3 Ioan 1:1",
			"3John 1:1",
			"3 In 1:1",
			"3. Ioan 1:1",
			"III Ioan 1:1",
			"III. Ioan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (cym)", () => {
		assert.equal(p.parse("Actau'r Apostolion 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Actau 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Act 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Yr Actæ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Yr Actau 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gweithredoedd 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gweithredoedd yr Apostolion 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (cym)", () => {
		const samples = [
			"Actau'r Apostolion 1:1",
			"Actau 1:1",
			"Acts 1:1",
			"Act 1:1",
			"Yr Actæ 1:1",
			"Yr Actau 1:1",
			"Gweithredoedd 1:1",
			"Gweithredoedd yr Apostolion 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (cym)", () => {
		assert.equal(p.parse("Rhufeiniaid 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rhuf 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ruueinieit 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (cym)", () => {
		const samples = [
			"Rhufeiniaid 1:1",
			"Rhuf 1:1",
			"Rom 1:1",
			"Ruueinieit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (cym)", () => {
		assert.equal(p.parse("1 Corinthiaid 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthiaid 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Corinthiaid 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Corinthiaid 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinthieit 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (cym)", () => {
		const samples = [
			"1 Corinthiaid 1:1",
			"1. Corinthiaid 1:1",
			"I Corinthiaid 1:1",
			"I. Corinthiaid 1:1",
			"1 Cor 1:1",
			"1Cor 1:1",
			"1. Corinthieit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (cym)", () => {
		assert.equal(p.parse("2 Corinthiaid 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthiaid 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Corinthiaid 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Corinthiaid 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinthieit 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (cym)", () => {
		const samples = [
			"2 Corinthiaid 1:1",
			"2. Corinthiaid 1:1",
			"II Corinthiaid 1:1",
			"II. Corinthiaid 1:1",
			"2 Cor 1:1",
			"2Cor 1:1",
			"2. Corinthieit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (cym)", () => {
		assert.equal(p.parse("Galatiaid 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatieit 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galathiaid 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (cym)", () => {
		const samples = [
			"Galatiaid 1:1",
			"Gal 1:1",
			"Galatieit 1:1",
			"Galathiaid 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (cym)", () => {
		assert.equal(p.parse("Effesiaid 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ephesiaid 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eff 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ephesieit 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (cym)", () => {
		const samples = [
			"Effesiaid 1:1",
			"Ephesiaid 1:1",
			"Eff 1:1",
			"Eph 1:1",
			"Ephesieit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (cym)", () => {
		assert.equal(p.parse("Philipiaid 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Philippieit 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Philippiaid 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (cym)", () => {
		const samples = [
			"Philipiaid 1:1",
			"Phil 1:1",
			"Philippieit 1:1",
			"Philippiaid 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (cym)", () => {
		assert.equal(p.parse("Colossiaid 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Colosiaid 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Colossieit 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (cym)", () => {
		const samples = [
			"Colossiaid 1:1",
			"Colosiaid 1:1",
			"Col 1:1",
			"Colossieit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (cym)", () => {
		assert.equal(p.parse("1 Thessaloniaid 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thesaloniaid 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessaloniaid 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thesaloniaid 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thessaloniaid 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thesaloniaid 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thessaloniaid 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thesaloniaid 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessalonieit 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (cym)", () => {
		const samples = [
			"1 Thessaloniaid 1:1",
			"1 Thesaloniaid 1:1",
			"1. Thessaloniaid 1:1",
			"1. Thesaloniaid 1:1",
			"I Thessaloniaid 1:1",
			"I Thesaloniaid 1:1",
			"I. Thessaloniaid 1:1",
			"I. Thesaloniaid 1:1",
			"1 Thes 1:1",
			"1Thess 1:1",
			"1. Thessalonieit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (cym)", () => {
		assert.equal(p.parse("2 Thessaloniaid 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thesaloniaid 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessaloniaid 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thesaloniaid 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thessaloniaid 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thesaloniaid 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thessaloniaid 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thesaloniaid 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessalonieit 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (cym)", () => {
		const samples = [
			"2 Thessaloniaid 1:1",
			"2 Thesaloniaid 1:1",
			"2. Thessaloniaid 1:1",
			"2. Thesaloniaid 1:1",
			"II Thessaloniaid 1:1",
			"II Thesaloniaid 1:1",
			"II. Thessaloniaid 1:1",
			"II. Thesaloniaid 1:1",
			"2 Thes 1:1",
			"2Thess 1:1",
			"2. Thessalonieit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (cym)", () => {
		assert.equal(p.parse("2 Timotheus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotheus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timotheus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timotheus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tymothiws 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (cym)", () => {
		const samples = [
			"2 Timotheus 1:1",
			"2. Timotheus 1:1",
			"II Timotheus 1:1",
			"II. Timotheus 1:1",
			"2 Tim 1:1",
			"2Tim 1:1",
			"2 Tymothiws 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (cym)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tytws 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (cym)", () => {
		const samples = [
			"Titus 1:1",
			"Tit 1:1",
			"Tytws 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (cym)", () => {
		assert.equal(p.parse("Philemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Philem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phylomenes 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (cym)", () => {
		const samples = [
			"Philemon 1:1",
			"Philem 1:1",
			"Phlm 1:1",
			"Phylomenes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (cym)", () => {
		assert.equal(p.parse("Hebreaid 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebraieit 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebræaid 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (cym)", () => {
		const samples = [
			"Hebreaid 1:1",
			"Heb 1:1",
			"Ebraieit 1:1",
			"Hebræaid 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (cym)", () => {
		assert.equal(p.parse("Iago 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Iag 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Iaco 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (cym)", () => {
		const samples = [
			"Iago 1:1",
			"Iag 1:1",
			"Jas 1:1",
			"Iaco 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (cym)", () => {
		assert.equal(p.parse("1 Pedr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pedr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pedr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pedr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Ped 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (cym)", () => {
		const samples = [
			"1 Pedr 1:1",
			"1. Pedr 1:1",
			"I Pedr 1:1",
			"I. Pedr 1:1",
			"1 Petr 1:1",
			"1. Petr 1:1",
			"I Petr 1:1",
			"I. Petr 1:1",
			"1 Ped 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (cym)", () => {
		assert.equal(p.parse("2 Pedr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pedr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pedr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pedr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Ped 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2.Petr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petr 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (cym)", () => {
		const samples = [
			"2 Pedr 1:1",
			"2. Pedr 1:1",
			"II Pedr 1:1",
			"II. Pedr 1:1",
			"2 Petr 1:1",
			"2 Ped 1:1",
			"2Pet 1:1",
			"2.Petr 1:1",
			"II. Petr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (cym)", () => {
		assert.equal(p.parse("Judas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jwdas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jwd 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Iudas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Iwdas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Iuwdas 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (cym)", () => {
		const samples = [
			"Judas 1:1",
			"Jwdas 1:1",
			"Jude 1:1",
			"Jud 1:1",
			"Jwd 1:1",
			"Iudas 1:1",
			"Iwdas 1:1",
			"Iuwdas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (cym)", () => {
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobias 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (cym)", () => {
		const samples = [
			"Tobit 1:1",
			"Tob 1:1",
			"Tobias 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (cym)", () => {
		assert.equal(p.parse("Judith 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Iudith 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (cym)", () => {
		const samples = [
			"Judith 1:1",
			"Jdt 1:1",
			"Iudith 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (cym)", () => {
		assert.equal(p.parse("Baruch 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (cym)", () => {
		const samples = [
			"Baruch 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (cym)", () => {
		assert.equal(p.parse("Swsanna 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Susanna 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (cym)", () => {
		const samples = [
			"Swsanna 1:1",
			"Sus 1:1",
			"Susanna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (cym)", () => {
		assert.equal(p.parse("1 Macabeaid 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Macabeaid 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Macabeaid 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Macabeaid 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Macabeiad 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1.Machabæaid 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (cym)", () => {
		const samples = [
			"1 Macabeaid 1:1",
			"1. Macabeaid 1:1",
			"I Macabeaid 1:1",
			"I. Macabeaid 1:1",
			"1Macc 1:1",
			"I Macabeiad 1:1",
			"1.Machabæaid 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (cym)", () => {
		assert.equal(p.parse("2 Macabeaid 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Macabeaid 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Macabeaid 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Macabeaid 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Macabeiad 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2.Machabæaid 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (cym)", () => {
		const samples = [
			"2 Macabeaid 1:1",
			"2. Macabeaid 1:1",
			"II Macabeaid 1:1",
			"II. Macabeaid 1:1",
			"2Macc 1:1",
			"II Macabeiad 1:1",
			"2.Machabæaid 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (cym)", () => {
		assert.equal(p.parse("3 Macabeaid 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Macabeaid 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Macabeaid 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Macabeaid 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (cym)", () => {
		const samples = [
			"3 Macabeaid 1:1",
			"3. Macabeaid 1:1",
			"III Macabeaid 1:1",
			"III. Macabeaid 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (cym)", () => {
		assert.equal(p.parse("4 Macabeaid 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Macabeaid 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Macabeaid 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Macabeaid 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (cym)", () => {
		const samples = [
			"4 Macabeaid 1:1",
			"4. Macabeaid 1:1",
			"IV Macabeaid 1:1",
			"IV. Macabeaid 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa,Ezra,Esth (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa,Ezra,Esth (cym)", () => {
		assert.equal(p.parse("Es 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa,Ezra,Esth (cym)", () => {
		const samples = [
			"Es 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (cym)", () => {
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
describe("Parser helper should handle chapters (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (cym)", () => {
		assert.equal(p.parse("Titus 1:1, pennod 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 pennod 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, pen. 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 pen. 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, pen 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 pen 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (cym)", () => {
		assert.equal(p.parse("Exod 1:1 adnodau 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm adnodau 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 adnod 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm adnod 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (cym)", () => {
		assert.equal(p.parse("Exod 1:1 and 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 and 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (cym)", () => {
		assert.equal(p.parse("Ps 3 teitl, 4:2, 5:teitl").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (cym)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (cym)", () => {
		assert.deepEqual(p.parse("Lev 1 (BWM)").osis_and_translations(), [["Lev.1","BWM"]]);
	});
});
describe("Parser helper should handle book ranges (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (cym)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ioan - 3 Ioan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ioan – 3 Ioan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ioan — 3 Ioan").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (cym)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (cym)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
