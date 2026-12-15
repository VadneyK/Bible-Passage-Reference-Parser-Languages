import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/fin.js";

describe("Localized book John (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (fin)", () => {
		assert.equal(p.parse("Johannes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joh 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Evankeliumi Johanneksen mukaan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Johanneksen evankeliumi 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Johanneksen 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (fin)", () => {
		const samples = [
			"Johannes 1:1",
			"Joh 1:1",
			"Evankeliumi Johanneksen mukaan 1:1",
			"Johanneksen evankeliumi 1:1",
			"John 1:1",
			"Johanneksen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (fin)", () => {
		assert.equal(p.parse("Joosua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joosuan kirja 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joosuan 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joos 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (fin)", () => {
		const samples = [
			"Joosua 1:1",
			"Joosuan kirja 1:1",
			"Joosuan 1:1",
			"Joos 1:1",
			"Josh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (fin)", () => {
		assert.equal(p.parse("1. Kuningasten kirja 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Ensimmäinen Kuninkaiden kirja 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Ensimmäinen Kuninkaiden 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Ensimmäinen. Kuninkaiden kirja 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Ensimmäinen. Kuninkaiden 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kuninkaiden kirja 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kuninkaiden 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kuninkaiden kirja 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kuninkaiden 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Kuninkaiden kirja 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Kuninkaiden 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Kuninkaiden kirja 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Kuninkaiden 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kun 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (fin)", () => {
		const samples = [
			"1. Kuningasten kirja 1:1",
			"Ensimmäinen Kuninkaiden kirja 1:1",
			"Ensimmäinen Kuninkaiden 1:1",
			"Ensimmäinen. Kuninkaiden kirja 1:1",
			"Ensimmäinen. Kuninkaiden 1:1",
			"1 Kuninkaiden kirja 1:1",
			"1 Kuninkaiden 1:1",
			"1. Kuninkaiden kirja 1:1",
			"1. Kuninkaiden 1:1",
			"I Kuninkaiden kirja 1:1",
			"I Kuninkaiden 1:1",
			"I. Kuninkaiden kirja 1:1",
			"I. Kuninkaiden 1:1",
			"1 Kun 1:1",
			"1Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (fin)", () => {
		assert.equal(p.parse("2. Kuningasten kirja 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Toinen Kuninkaiden kirja 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Toinen Kuninkaiden 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Toinen. Kuninkaiden kirja 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Toinen. Kuninkaiden 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kuninkaiden kirja 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kuninkaiden 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kuninkaiden kirja 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kuninkaiden 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Kuninkaiden kirja 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Kuninkaiden 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Kuninkaiden kirja 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Kuninkaiden 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kun 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (fin)", () => {
		const samples = [
			"2. Kuningasten kirja 1:1",
			"Toinen Kuninkaiden kirja 1:1",
			"Toinen Kuninkaiden 1:1",
			"Toinen. Kuninkaiden kirja 1:1",
			"Toinen. Kuninkaiden 1:1",
			"2 Kuninkaiden kirja 1:1",
			"2 Kuninkaiden 1:1",
			"2. Kuninkaiden kirja 1:1",
			"2. Kuninkaiden 1:1",
			"II Kuninkaiden kirja 1:1",
			"II Kuninkaiden 1:1",
			"II. Kuninkaiden kirja 1:1",
			"II. Kuninkaiden 1:1",
			"2 Kun 1:1",
			"2Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (fin)", () => {
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemian kirja 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemian 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (fin)", () => {
		const samples = [
			"Nehemia 1:1",
			"Nehemian kirja 1:1",
			"Nehemian 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (fin)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esterin kirja 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esterin 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (fin)", () => {
		const samples = [
			"Ester 1:1",
			"Esterin kirja 1:1",
			"Esterin 1:1",
			"Esth 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (fin)", () => {
		assert.equal(p.parse("Jesaja 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jesajan kirja 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jesajan 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jes 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (fin)", () => {
		const samples = [
			"Jesaja 1:1",
			"Jesajan kirja 1:1",
			"Jesajan 1:1",
			"Isa 1:1",
			"Jes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (fin)", () => {
		assert.equal(p.parse("Jeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremian kirja 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremian 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (fin)", () => {
		const samples = [
			"Jeremia 1:1",
			"Jeremian kirja 1:1",
			"Jeremian 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (fin)", () => {
		assert.equal(p.parse("Hesekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hesekielin kirja 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hesekielin 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hes 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (fin)", () => {
		const samples = [
			"Hesekiel 1:1",
			"Hesekielin kirja 1:1",
			"Hesekielin 1:1",
			"Ezek 1:1",
			"Hes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (fin)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Danielin kirja 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Danielin 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (fin)", () => {
		const samples = [
			"Daniel 1:1",
			"Danielin kirja 1:1",
			"Danielin 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (fin)", () => {
		assert.equal(p.parse("Hoosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hoosean kirja 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hoosean 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hoos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (fin)", () => {
		const samples = [
			"Hoosea 1:1",
			"Hoosean kirja 1:1",
			"Hoosean 1:1",
			"Hoos 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (fin)", () => {
		assert.equal(p.parse("Jooel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joelin kirja 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joelin 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (fin)", () => {
		const samples = [
			"Jooel 1:1",
			"Joelin kirja 1:1",
			"Joelin 1:1",
			"Joel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (fin)", () => {
		assert.equal(p.parse("Aamos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Aamoksen kirja 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Aamoksen 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Aam 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (fin)", () => {
		const samples = [
			"Aamos 1:1",
			"Aamoksen kirja 1:1",
			"Aamoksen 1:1",
			"Amos 1:1",
			"Aam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (fin)", () => {
		assert.equal(p.parse("Obadja 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadjan kirja 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadjan 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadj 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ob 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (fin)", () => {
		const samples = [
			"Obadja 1:1",
			"Obadjan kirja 1:1",
			"Obadjan 1:1",
			"Obadj 1:1",
			"Obad 1:1",
			"Ob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (fin)", () => {
		assert.equal(p.parse("Naahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahumin kirja 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahumin 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (fin)", () => {
		const samples = [
			"Naahum 1:1",
			"Nahumin kirja 1:1",
			"Nahumin 1:1",
			"Nah 1:1",
			"Nahum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (fin)", () => {
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakukin kirja 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakukin 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (fin)", () => {
		const samples = [
			"Habakuk 1:1",
			"Habakukin kirja 1:1",
			"Habakukin 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (fin)", () => {
		assert.equal(p.parse("Sefanja 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sefanjan kirja 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sefanjan 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (fin)", () => {
		const samples = [
			"Sefanja 1:1",
			"Sefanjan kirja 1:1",
			"Sefanjan 1:1",
			"Zeph 1:1",
			"Sef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (fin)", () => {
		assert.equal(p.parse("Haggai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haggain kirja 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haggain 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hagg 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (fin)", () => {
		const samples = [
			"Haggai 1:1",
			"Haggain kirja 1:1",
			"Haggain 1:1",
			"Hagg 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (fin)", () => {
		assert.equal(p.parse("Sakarja 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sakarjan kirja 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sakarjan 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (fin)", () => {
		const samples = [
			"Sakarja 1:1",
			"Sakarjan kirja 1:1",
			"Sakarjan 1:1",
			"Zech 1:1",
			"Sak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (fin)", () => {
		assert.equal(p.parse("Malakia 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malakian kirja 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malakian 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (fin)", () => {
		const samples = [
			"Malakia 1:1",
			"Malakian kirja 1:1",
			"Malakian 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (fin)", () => {
		assert.equal(p.parse("Matteus 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Evankeliumi Matteuksen mukaan 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matteuksen evankeliumi 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matteuksen 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (fin)", () => {
		const samples = [
			"Matteus 1:1",
			"Evankeliumi Matteuksen mukaan 1:1",
			"Matteuksen evankeliumi 1:1",
			"Matteuksen 1:1",
			"Matt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (fin)", () => {
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Evankeliumi Markuksen mukaan 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markuksen evankeliumi 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markuksen 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (fin)", () => {
		const samples = [
			"Markus 1:1",
			"Evankeliumi Markuksen mukaan 1:1",
			"Markuksen evankeliumi 1:1",
			"Markuksen 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (fin)", () => {
		assert.equal(p.parse("Luukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Evankeliumi Luukkaan mukaan 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luukkaan evankeliumi 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luukkaan 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luuk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (fin)", () => {
		const samples = [
			"Luukas 1:1",
			"Evankeliumi Luukkaan mukaan 1:1",
			"Luukkaan evankeliumi 1:1",
			"Luukkaan 1:1",
			"Luke 1:1",
			"Luuk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (fin)", () => {
		assert.equal(p.parse("1. Korinttilaiskirje 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ensimmäinen Kirje korinttilaisille 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ensimmäinen Korinttolaiskirje 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ensimmäinen Korinttilaisille 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ensimmäinen. Kirje korinttilaisille 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ensimmäinen. Korinttolaiskirje 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ensimmäinen. Korinttilaisille 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kirje korinttilaisille 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinttolaiskirje 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinttilaisille 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kirje korinttilaisille 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinttolaiskirje 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinttilaisille 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kirje korinttilaisille 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korinttolaiskirje 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korinttilaisille 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kirje korinttilaisille 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korinttolaiskirje 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korinttilaisille 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (fin)", () => {
		const samples = [
			"1. Korinttilaiskirje 1:1",
			"Ensimmäinen Kirje korinttilaisille 1:1",
			"Ensimmäinen Korinttolaiskirje 1:1",
			"Ensimmäinen Korinttilaisille 1:1",
			"Ensimmäinen. Kirje korinttilaisille 1:1",
			"Ensimmäinen. Korinttolaiskirje 1:1",
			"Ensimmäinen. Korinttilaisille 1:1",
			"1 Kirje korinttilaisille 1:1",
			"1 Korinttolaiskirje 1:1",
			"1 Korinttilaisille 1:1",
			"1. Kirje korinttilaisille 1:1",
			"1. Korinttolaiskirje 1:1",
			"1. Korinttilaisille 1:1",
			"I Kirje korinttilaisille 1:1",
			"I Korinttolaiskirje 1:1",
			"I Korinttilaisille 1:1",
			"I. Kirje korinttilaisille 1:1",
			"I. Korinttolaiskirje 1:1",
			"I. Korinttilaisille 1:1",
			"1 Kor 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (fin)", () => {
		assert.equal(p.parse("2. Korinttilaiskirje 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Toinen Kirje korinttilaisille 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Toinen Korinttolaiskirje 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Toinen Korinttilaisille 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Toinen. Kirje korinttilaisille 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Toinen. Korinttolaiskirje 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Toinen. Korinttilaisille 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kirje korinttilaisille 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinttolaiskirje 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinttilaisille 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kirje korinttilaisille 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinttolaiskirje 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinttilaisille 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kirje korinttilaisille 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korinttolaiskirje 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korinttilaisille 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kirje korinttilaisille 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korinttolaiskirje 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korinttilaisille 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (fin)", () => {
		const samples = [
			"2. Korinttilaiskirje 1:1",
			"Toinen Kirje korinttilaisille 1:1",
			"Toinen Korinttolaiskirje 1:1",
			"Toinen Korinttilaisille 1:1",
			"Toinen. Kirje korinttilaisille 1:1",
			"Toinen. Korinttolaiskirje 1:1",
			"Toinen. Korinttilaisille 1:1",
			"2 Kirje korinttilaisille 1:1",
			"2 Korinttolaiskirje 1:1",
			"2 Korinttilaisille 1:1",
			"2. Kirje korinttilaisille 1:1",
			"2. Korinttolaiskirje 1:1",
			"2. Korinttilaisille 1:1",
			"II Kirje korinttilaisille 1:1",
			"II Korinttolaiskirje 1:1",
			"II Korinttilaisille 1:1",
			"II. Kirje korinttilaisille 1:1",
			"II. Korinttolaiskirje 1:1",
			"II. Korinttilaisille 1:1",
			"2 Kor 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (fin)", () => {
		assert.equal(p.parse("Galatalaiskirje 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kirje galatalaisille 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatalaisille 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatalaiskirj 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (fin)", () => {
		const samples = [
			"Galatalaiskirje 1:1",
			"Kirje galatalaisille 1:1",
			"Galatalaisille 1:1",
			"Galatalaiskirj 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (fin)", () => {
		assert.equal(p.parse("Tituskirje 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Kirje Titukselle 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titukselle 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (fin)", () => {
		const samples = [
			"Tituskirje 1:1",
			"Kirje Titukselle 1:1",
			"Titukselle 1:1",
			"Titus 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (fin)", () => {
		assert.equal(p.parse("Filemonkirje 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Kirje Filemonille 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemonille 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (fin)", () => {
		const samples = [
			"Filemonkirje 1:1",
			"Kirje Filemonille 1:1",
			"Filemonille 1:1",
			"Filem 1:1",
			"Phlm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gen (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (fin)", () => {
		assert.equal(p.parse("Ensimmäinen Mooseksen kirja 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ensimmäinen Mooseksen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ensimmäinen. Mooseksen kirja 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ensimmäinen. Mooseksen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Mooseksen kirja 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Mooseksen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Mooseksen kirja 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Mooseksen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I Mooseksen kirja 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I Mooseksen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I. Mooseksen kirja 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I. Mooseksen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Moos 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (fin)", () => {
		const samples = [
			"Ensimmäinen Mooseksen kirja 1:1",
			"Ensimmäinen Mooseksen 1:1",
			"Ensimmäinen. Mooseksen kirja 1:1",
			"Ensimmäinen. Mooseksen 1:1",
			"1 Mooseksen kirja 1:1",
			"1 Mooseksen 1:1",
			"1. Mooseksen kirja 1:1",
			"1. Mooseksen 1:1",
			"I Mooseksen kirja 1:1",
			"I Mooseksen 1:1",
			"I. Mooseksen kirja 1:1",
			"I. Mooseksen 1:1",
			"1 Moos 1:1",
			"Gen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (fin)", () => {
		assert.equal(p.parse("Toinen Mooseksen kirja 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Toinen Mooseksen 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Toinen. Mooseksen kirja 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Toinen. Mooseksen 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Mooseksen kirja 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Mooseksen 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Mooseksen kirja 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Mooseksen 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II Mooseksen kirja 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II Mooseksen 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II. Mooseksen kirja 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II. Mooseksen 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Moos 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (fin)", () => {
		const samples = [
			"Toinen Mooseksen kirja 1:1",
			"Toinen Mooseksen 1:1",
			"Toinen. Mooseksen kirja 1:1",
			"Toinen. Mooseksen 1:1",
			"2 Mooseksen kirja 1:1",
			"2 Mooseksen 1:1",
			"2. Mooseksen kirja 1:1",
			"2. Mooseksen 1:1",
			"II Mooseksen kirja 1:1",
			"II Mooseksen 1:1",
			"II. Mooseksen kirja 1:1",
			"II. Mooseksen 1:1",
			"2 Moos 1:1",
			"Exod 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (fin)", () => {
		assert.equal(p.parse("Kolmas Mooseksen kirja 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Kolmas Mooseksen 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Kolmas. Mooseksen kirja 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Kolmas. Mooseksen 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Mooseksen kirja 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Mooseksen 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Mooseksen kirja 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Mooseksen 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III Mooseksen kirja 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III Mooseksen 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III. Mooseksen kirja 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III. Mooseksen 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Moos 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (fin)", () => {
		const samples = [
			"Kolmas Mooseksen kirja 1:1",
			"Kolmas Mooseksen 1:1",
			"Kolmas. Mooseksen kirja 1:1",
			"Kolmas. Mooseksen 1:1",
			"3 Mooseksen kirja 1:1",
			"3 Mooseksen 1:1",
			"3. Mooseksen kirja 1:1",
			"3. Mooseksen 1:1",
			"III Mooseksen kirja 1:1",
			"III Mooseksen 1:1",
			"III. Mooseksen kirja 1:1",
			"III. Mooseksen 1:1",
			"3 Moos 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (fin)", () => {
		assert.equal(p.parse("Neljäs Mooseksen kirja 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Neljäs Mooseksen 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Neljäs. Mooseksen kirja 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Neljäs. Mooseksen 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Mooseksen kirja 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Mooseksen 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Mooseksen kirja 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Mooseksen 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV Mooseksen kirja 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV Mooseksen 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV. Mooseksen kirja 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV. Mooseksen 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Moos 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (fin)", () => {
		const samples = [
			"Neljäs Mooseksen kirja 1:1",
			"Neljäs Mooseksen 1:1",
			"Neljäs. Mooseksen kirja 1:1",
			"Neljäs. Mooseksen 1:1",
			"4 Mooseksen kirja 1:1",
			"4 Mooseksen 1:1",
			"4. Mooseksen kirja 1:1",
			"4. Mooseksen 1:1",
			"IV Mooseksen kirja 1:1",
			"IV Mooseksen 1:1",
			"IV. Mooseksen kirja 1:1",
			"IV. Mooseksen 1:1",
			"4 Moos 1:1",
			"Num 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (fin)", () => {
		assert.equal(p.parse("Viides Mooseksen kirja 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Viides Mooseksen 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Viides. Mooseksen kirja 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Viides. Mooseksen 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Mooseksen kirja 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Mooseksen 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5. Mooseksen kirja 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5. Mooseksen 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V Mooseksen kirja 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V Mooseksen 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V. Mooseksen kirja 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("V. Mooseksen 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Moos 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (fin)", () => {
		const samples = [
			"Viides Mooseksen kirja 1:1",
			"Viides Mooseksen 1:1",
			"Viides. Mooseksen kirja 1:1",
			"Viides. Mooseksen 1:1",
			"5 Mooseksen kirja 1:1",
			"5 Mooseksen 1:1",
			"5. Mooseksen kirja 1:1",
			"5. Mooseksen 1:1",
			"V Mooseksen kirja 1:1",
			"V Mooseksen 1:1",
			"V. Mooseksen kirja 1:1",
			"V. Mooseksen 1:1",
			"5 Moos 1:1",
			"Deut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (fin)", () => {
		assert.equal(p.parse("Bel ja lohikäärme 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (fin)", () => {
		const samples = [
			"Bel ja lohikäärme 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (fin)", () => {
		assert.equal(p.parse("Jeesus Siirakin kirja 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Jesus Siirakin kirja 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Siirakin kirja 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sirakin kirja 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Siirakin 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sirakin 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (fin)", () => {
		const samples = [
			"Jeesus Siirakin kirja 1:1",
			"Jesus Siirakin kirja 1:1",
			"Siirakin kirja 1:1",
			"Sirakin kirja 1:1",
			"Siirakin 1:1",
			"Sirakin 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (fin)", () => {
		assert.equal(p.parse("Salomon viisaus 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Viisauden kirja 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Viis 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (fin)", () => {
		const samples = [
			"Salomon viisaus 1:1",
			"Viisauden kirja 1:1",
			"Viis 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (fin)", () => {
		assert.equal(p.parse("Valitusvirret 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Valit 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (fin)", () => {
		const samples = [
			"Valitusvirret 1:1",
			"Valit 1:1",
			"Lam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (fin)", () => {
		assert.equal(p.parse("Jeremian kirje 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (fin)", () => {
		const samples = [
			"Jeremian kirje 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (fin)", () => {
		assert.equal(p.parse("Johanneksen ilmestys 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ilmestyskirja 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ilmestys 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ilm 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (fin)", () => {
		const samples = [
			"Johanneksen ilmestys 1:1",
			"Ilmestyskirja 1:1",
			"Ilmestys 1:1",
			"Ilm 1:1",
			"Rev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (fin)", () => {
		assert.equal(p.parse("Manassen rukouksen 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Man ru 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Manassen rukous 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (fin)", () => {
		const samples = [
			"Manassen rukouksen 1:1",
			"Man ru 1:1",
			"PrMan 1:1",
			"Manassen rukous 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (fin)", () => {
		assert.equal(p.parse("Tuomarien kirja 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Tuomarien 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Tuom 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (fin)", () => {
		const samples = [
			"Tuomarien kirja 1:1",
			"Tuomarien 1:1",
			"Judg 1:1",
			"Tuom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (fin)", () => {
		assert.equal(p.parse("Ruutin kirja 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruutin 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (fin)", () => {
		const samples = [
			"Ruutin kirja 1:1",
			"Ruutin 1:1",
			"Ruth 1:1",
			"Ruut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (fin)", () => {
		assert.equal(p.parse("1 Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Es 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Ensimmäinen Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Ensimmäinen. Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Esra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Kreikkalainen Esran kirja 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (fin)", () => {
		const samples = [
			"1 Esra 1:1",
			"1 Es 1:1",
			"1Esd 1:1",
			"Ensimmäinen Esra 1:1",
			"Ensimmäinen. Esra 1:1",
			"1. Esra 1:1",
			"I Esra 1:1",
			"I. Esra 1:1",
			"Kreikkalainen Esran kirja 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (fin)", () => {
		assert.equal(p.parse("2 Esra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Es 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Toinen Esra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Toinen. Esra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Esra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Esra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Esra 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (fin)", () => {
		const samples = [
			"2 Esra 1:1",
			"2 Es 1:1",
			"2Esd 1:1",
			"Toinen Esra 1:1",
			"Toinen. Esra 1:1",
			"2. Esra 1:1",
			"II Esra 1:1",
			"II. Esra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (fin)", () => {
		assert.equal(p.parse("Esra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esran kirja 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esran 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (fin)", () => {
		const samples = [
			"Esra 1:1",
			"Esran kirja 1:1",
			"Esran 1:1",
			"Ezra 1:1",
			"Esr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (fin)", () => {
		assert.equal(p.parse("Ensimmäinen Samuelin kirja 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Ensimmäinen Samuelin 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Ensimmäinen. Samuelin kirja 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Ensimmäinen. Samuelin 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuelin kirja 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuelin 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuelin kirja 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuelin 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuelin kirja 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuelin 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuelin kirja 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuelin 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (fin)", () => {
		const samples = [
			"Ensimmäinen Samuelin kirja 1:1",
			"Ensimmäinen Samuelin 1:1",
			"Ensimmäinen. Samuelin kirja 1:1",
			"Ensimmäinen. Samuelin 1:1",
			"1 Samuelin kirja 1:1",
			"1 Samuelin 1:1",
			"1. Samuelin kirja 1:1",
			"1. Samuelin 1:1",
			"I Samuelin kirja 1:1",
			"I Samuelin 1:1",
			"I. Samuelin kirja 1:1",
			"I. Samuelin 1:1",
			"1 Sam 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (fin)", () => {
		assert.equal(p.parse("Toinen Samuelin kirja 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Toinen Samuelin 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Toinen. Samuelin kirja 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Toinen. Samuelin 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuelin kirja 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuelin 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuelin kirja 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuelin 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuelin kirja 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuelin 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuelin kirja 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuelin 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (fin)", () => {
		const samples = [
			"Toinen Samuelin kirja 1:1",
			"Toinen Samuelin 1:1",
			"Toinen. Samuelin kirja 1:1",
			"Toinen. Samuelin 1:1",
			"2 Samuelin kirja 1:1",
			"2 Samuelin 1:1",
			"2. Samuelin kirja 1:1",
			"2. Samuelin 1:1",
			"II Samuelin kirja 1:1",
			"II Samuelin 1:1",
			"II. Samuelin kirja 1:1",
			"II. Samuelin 1:1",
			"2 Sam 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (fin)", () => {
		assert.equal(p.parse("Ensimmäinen Aikakirja 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Ensimmäinen. Aikakirja 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Aikakirja 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Aikakirja 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Aikakirja 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Aikakirja 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Aikak 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Aik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (fin)", () => {
		const samples = [
			"Ensimmäinen Aikakirja 1:1",
			"Ensimmäinen. Aikakirja 1:1",
			"1 Aikakirja 1:1",
			"1. Aikakirja 1:1",
			"I Aikakirja 1:1",
			"I. Aikakirja 1:1",
			"1 Aikak 1:1",
			"1 Aik 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (fin)", () => {
		assert.equal(p.parse("Toinen Aikakirja 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Toinen. Aikakirja 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Aikakirja 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Aikakirja 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Aikakirja 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Aikakirja 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Aikak 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Aik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (fin)", () => {
		const samples = [
			"Toinen Aikakirja 1:1",
			"Toinen. Aikakirja 1:1",
			"2 Aikakirja 1:1",
			"2. Aikakirja 1:1",
			"II Aikakirja 1:1",
			"II. Aikakirja 1:1",
			"2 Aikak 1:1",
			"2 Aik 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (fin)", () => {
		assert.equal(p.parse("Kreikkalainen Esterin kirja 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Kreikkalainen Esterin 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Kr. Est 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Kr Est 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (fin)", () => {
		const samples = [
			"Kreikkalainen Esterin kirja 1:1",
			"Kreikkalainen Esterin 1:1",
			"Kr. Est 1:1",
			"GkEsth 1:1",
			"Kr Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (fin)", () => {
		assert.equal(p.parse("Jobin kirja 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jobin 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (fin)", () => {
		const samples = [
			"Jobin kirja 1:1",
			"Jobin 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (fin)", () => {
		assert.equal(p.parse("Psalmien kirja 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmien 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmit 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmi 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (fin)", () => {
		const samples = [
			"Psalmien kirja 1:1",
			"Psalmien 1:1",
			"Psalmit 1:1",
			"Psalmi 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (fin)", () => {
		assert.equal(p.parse("Asarjan rukous 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Asar ru 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (fin)", () => {
		const samples = [
			"Asarjan rukous 1:1",
			"Asar ru 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (fin)", () => {
		assert.equal(p.parse("Sananlaskujen kirja 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Sananlaskujen 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Sananlaskut 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Sananl 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Snl 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (fin)", () => {
		const samples = [
			"Sananlaskujen kirja 1:1",
			"Sananlaskujen 1:1",
			"Sananlaskut 1:1",
			"Sananl 1:1",
			"Prov 1:1",
			"Snl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (fin)", () => {
		assert.equal(p.parse("Saarnaajan kirja 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Saarnaajan 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Saarnaaja 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Saarn 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Saar 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (fin)", () => {
		const samples = [
			"Saarnaajan kirja 1:1",
			"Saarnaajan 1:1",
			"Saarnaaja 1:1",
			"Saarn 1:1",
			"Eccl 1:1",
			"Saar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (fin)", () => {
		assert.equal(p.parse("Kolmen nuoren miehen ollessa tulisessa pätsissä 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Kolmen miehen kiitosvirsi tulessa 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Kolmen miehen kiitosvirsi 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Kolmen nuoren miehen 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Kolmen miehen 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (fin)", () => {
		const samples = [
			"Kolmen nuoren miehen ollessa tulisessa pätsissä 1:1",
			"Kolmen miehen kiitosvirsi tulessa 1:1",
			"Kolmen miehen kiitosvirsi 1:1",
			"Kolmen nuoren miehen 1:1",
			"Kolmen miehen 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (fin)", () => {
		assert.equal(p.parse("Laulujen laulu 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Korkea veisu 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Laul. l 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Laul l 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (fin)", () => {
		const samples = [
			"Laulujen laulu 1:1",
			"Korkea veisu 1:1",
			"Laul. l 1:1",
			"Laul l 1:1",
			"Song 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (fin)", () => {
		assert.equal(p.parse("Joonan kirja 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Joonan 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Joona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Joon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (fin)", () => {
		const samples = [
			"Joonan kirja 1:1",
			"Joonan 1:1",
			"Jonah 1:1",
			"Joona 1:1",
			"Joon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (fin)", () => {
		assert.equal(p.parse("Miikan kirja 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Miikan 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Miika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Miik 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (fin)", () => {
		const samples = [
			"Miikan kirja 1:1",
			"Miikan 1:1",
			"Miika 1:1",
			"Miik 1:1",
			"Mic 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (fin)", () => {
		assert.equal(p.parse("Ensimmäinen Johanneksen kirje 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ensimmäinen. Johanneksen kirje 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Johanneksen kirje 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johanneksen kirje 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Johanneksen kirje 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Johanneksen kirje 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Johanneksen 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ensimmäinen Johanneksen 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ensimmäinen. Johanneksen 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johanneksen 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Johanneksen 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Johanneksen 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (fin)", () => {
		const samples = [
			"Ensimmäinen Johanneksen kirje 1:1",
			"Ensimmäinen. Johanneksen kirje 1:1",
			"1 Johanneksen kirje 1:1",
			"1. Johanneksen kirje 1:1",
			"I Johanneksen kirje 1:1",
			"I. Johanneksen kirje 1:1",
			"1 Johanneksen 1:1",
			"1 Joh 1:1",
			"1John 1:1",
			"Ensimmäinen Johanneksen 1:1",
			"Ensimmäinen. Johanneksen 1:1",
			"1. Johanneksen 1:1",
			"I Johanneksen 1:1",
			"I. Johanneksen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (fin)", () => {
		assert.equal(p.parse("Toinen Johanneksen kirje 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Toinen. Johanneksen kirje 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Johanneksen kirje 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johanneksen kirje 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Johanneksen kirje 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Johanneksen kirje 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Johanneksen 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Toinen Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Toinen. Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Toinen Johanneksen 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Toinen. Johanneksen 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johanneksen 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Johanneksen 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Johanneksen 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (fin)", () => {
		const samples = [
			"Toinen Johanneksen kirje 1:1",
			"Toinen. Johanneksen kirje 1:1",
			"2 Johanneksen kirje 1:1",
			"2. Johanneksen kirje 1:1",
			"II Johanneksen kirje 1:1",
			"II. Johanneksen kirje 1:1",
			"2 Johanneksen 1:1",
			"2John 1:1",
			"2 Joh 1:1",
			"Toinen Joh 1:1",
			"Toinen. Joh 1:1",
			"2. Joh 1:1",
			"II Joh 1:1",
			"II. Joh 1:1",
			"Toinen Johanneksen 1:1",
			"Toinen. Johanneksen 1:1",
			"2. Johanneksen 1:1",
			"II Johanneksen 1:1",
			"II. Johanneksen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (fin)", () => {
		assert.equal(p.parse("Kolmas Johanneksen kirje 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Kolmas. Johanneksen kirje 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Johanneksen kirje 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Johanneksen kirje 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Johanneksen kirje 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Johanneksen kirje 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Johanneksen 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Kolmas Johanneksen 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Kolmas. Johanneksen 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Johanneksen 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Johanneksen 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Johanneksen 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (fin)", () => {
		const samples = [
			"Kolmas Johanneksen kirje 1:1",
			"Kolmas. Johanneksen kirje 1:1",
			"3 Johanneksen kirje 1:1",
			"3. Johanneksen kirje 1:1",
			"III Johanneksen kirje 1:1",
			"III. Johanneksen kirje 1:1",
			"3 Johanneksen 1:1",
			"3 Joh 1:1",
			"3John 1:1",
			"Kolmas Johanneksen 1:1",
			"Kolmas. Johanneksen 1:1",
			"3. Johanneksen 1:1",
			"III Johanneksen 1:1",
			"III. Johanneksen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (fin)", () => {
		assert.equal(p.parse("Apostolien teot 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ap. t 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ap t 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Teot 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ap.t 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Apt 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (fin)", () => {
		const samples = [
			"Apostolien teot 1:1",
			"Ap. t 1:1",
			"Acts 1:1",
			"Ap t 1:1",
			"Teot 1:1",
			"Ap.t 1:1",
			"Apt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (fin)", () => {
		assert.equal(p.parse("Kirje roomalaisille 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roomalaiskirje 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roomalaisille 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Room 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (fin)", () => {
		const samples = [
			"Kirje roomalaisille 1:1",
			"Roomalaiskirje 1:1",
			"Roomalaisille 1:1",
			"Room 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (fin)", () => {
		assert.equal(p.parse("Kirje efesolaisille 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesolaiskirje 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesolaisille 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (fin)", () => {
		const samples = [
			"Kirje efesolaisille 1:1",
			"Efesolaiskirje 1:1",
			"Efesolaisille 1:1",
			"Eph 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (fin)", () => {
		assert.equal(p.parse("Kirje filippiläisille 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filippiläiskirje 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filippiläisille 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (fin)", () => {
		const samples = [
			"Kirje filippiläisille 1:1",
			"Filippiläiskirje 1:1",
			"Filippiläisille 1:1",
			"Phil 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (fin)", () => {
		assert.equal(p.parse("Kirje kolossalaisille 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolossalaiskirje 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolossalaisille 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (fin)", () => {
		const samples = [
			"Kirje kolossalaisille 1:1",
			"Kolossalaiskirje 1:1",
			"Kolossalaisille 1:1",
			"Col 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (fin)", () => {
		assert.equal(p.parse("Ensimmäinen Kirje tessalonikalaisille 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ensimmäinen Tessalonikalaiskirje 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ensimmäinen Tessalonikalaisille 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ensimmäinen. Kirje tessalonikalaisille 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ensimmäinen. Tessalonikalaiskirje 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ensimmäinen. Tessalonikalaisille 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Kirje tessalonikalaisille 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tessalonikalaiskirje 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tessalonikalaisille 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Kirje tessalonikalaisille 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tessalonikalaiskirje 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tessalonikalaisille 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Kirje tessalonikalaisille 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tessalonikalaiskirje 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tessalonikalaisille 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Kirje tessalonikalaisille 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tessalonikalaiskirje 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tessalonikalaisille 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (fin)", () => {
		const samples = [
			"Ensimmäinen Kirje tessalonikalaisille 1:1",
			"Ensimmäinen Tessalonikalaiskirje 1:1",
			"Ensimmäinen Tessalonikalaisille 1:1",
			"Ensimmäinen. Kirje tessalonikalaisille 1:1",
			"Ensimmäinen. Tessalonikalaiskirje 1:1",
			"Ensimmäinen. Tessalonikalaisille 1:1",
			"1 Kirje tessalonikalaisille 1:1",
			"1 Tessalonikalaiskirje 1:1",
			"1 Tessalonikalaisille 1:1",
			"1. Kirje tessalonikalaisille 1:1",
			"1. Tessalonikalaiskirje 1:1",
			"1. Tessalonikalaisille 1:1",
			"I Kirje tessalonikalaisille 1:1",
			"I Tessalonikalaiskirje 1:1",
			"I Tessalonikalaisille 1:1",
			"I. Kirje tessalonikalaisille 1:1",
			"I. Tessalonikalaiskirje 1:1",
			"I. Tessalonikalaisille 1:1",
			"1 Tess 1:1",
			"1Thess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (fin)", () => {
		assert.equal(p.parse("Toinen Kirje tessalonikalaisille 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Toinen Tessalonikalaiskirje 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Toinen Tessalonikalaisille 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Toinen. Kirje tessalonikalaisille 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Toinen. Tessalonikalaiskirje 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Toinen. Tessalonikalaisille 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Kirje tessalonikalaisille 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tessalonikalaiskirje 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tessalonikalaisille 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Kirje tessalonikalaisille 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tessalonikalaiskirje 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tessalonikalaisille 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Kirje tessalonikalaisille 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tessalonikalaiskirje 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tessalonikalaisille 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Kirje tessalonikalaisille 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tessalonikalaiskirje 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tessalonikalaisille 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (fin)", () => {
		const samples = [
			"Toinen Kirje tessalonikalaisille 1:1",
			"Toinen Tessalonikalaiskirje 1:1",
			"Toinen Tessalonikalaisille 1:1",
			"Toinen. Kirje tessalonikalaisille 1:1",
			"Toinen. Tessalonikalaiskirje 1:1",
			"Toinen. Tessalonikalaisille 1:1",
			"2 Kirje tessalonikalaisille 1:1",
			"2 Tessalonikalaiskirje 1:1",
			"2 Tessalonikalaisille 1:1",
			"2. Kirje tessalonikalaisille 1:1",
			"2. Tessalonikalaiskirje 1:1",
			"2. Tessalonikalaisille 1:1",
			"II Kirje tessalonikalaisille 1:1",
			"II Tessalonikalaiskirje 1:1",
			"II Tessalonikalaisille 1:1",
			"II. Kirje tessalonikalaisille 1:1",
			"II. Tessalonikalaiskirje 1:1",
			"II. Tessalonikalaisille 1:1",
			"2 Tess 1:1",
			"2Thess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (fin)", () => {
		assert.equal(p.parse("Ensimmäinen Kirje Timoteukselle 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ensimmäinen Timoteukselle 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ensimmäinen Timoteuskirje 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ensimmäinen. Kirje Timoteukselle 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ensimmäinen. Timoteukselle 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ensimmäinen. Timoteuskirje 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Kirje Timoteukselle 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteukselle 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteuskirje 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Kirje Timoteukselle 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteukselle 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteuskirje 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Kirje Timoteukselle 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timoteukselle 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timoteuskirje 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Kirje Timoteukselle 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoteukselle 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoteuskirje 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (fin)", () => {
		const samples = [
			"Ensimmäinen Kirje Timoteukselle 1:1",
			"Ensimmäinen Timoteukselle 1:1",
			"Ensimmäinen Timoteuskirje 1:1",
			"Ensimmäinen. Kirje Timoteukselle 1:1",
			"Ensimmäinen. Timoteukselle 1:1",
			"Ensimmäinen. Timoteuskirje 1:1",
			"1 Kirje Timoteukselle 1:1",
			"1 Timoteukselle 1:1",
			"1 Timoteuskirje 1:1",
			"1. Kirje Timoteukselle 1:1",
			"1. Timoteukselle 1:1",
			"1. Timoteuskirje 1:1",
			"I Kirje Timoteukselle 1:1",
			"I Timoteukselle 1:1",
			"I Timoteuskirje 1:1",
			"I. Kirje Timoteukselle 1:1",
			"I. Timoteukselle 1:1",
			"I. Timoteuskirje 1:1",
			"1 Tim 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (fin)", () => {
		assert.equal(p.parse("Toinen Kirje Timoteukselle 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Toinen Timoteukselle 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Toinen Timoteuskirje 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Toinen. Kirje Timoteukselle 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Toinen. Timoteukselle 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Toinen. Timoteuskirje 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Kirje Timoteukselle 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteukselle 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteuskirje 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Kirje Timoteukselle 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteukselle 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteuskirje 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Kirje Timoteukselle 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timoteukselle 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timoteuskirje 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Kirje Timoteukselle 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoteukselle 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoteuskirje 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (fin)", () => {
		const samples = [
			"Toinen Kirje Timoteukselle 1:1",
			"Toinen Timoteukselle 1:1",
			"Toinen Timoteuskirje 1:1",
			"Toinen. Kirje Timoteukselle 1:1",
			"Toinen. Timoteukselle 1:1",
			"Toinen. Timoteuskirje 1:1",
			"2 Kirje Timoteukselle 1:1",
			"2 Timoteukselle 1:1",
			"2 Timoteuskirje 1:1",
			"2. Kirje Timoteukselle 1:1",
			"2. Timoteukselle 1:1",
			"2. Timoteuskirje 1:1",
			"II Kirje Timoteukselle 1:1",
			"II Timoteukselle 1:1",
			"II Timoteuskirje 1:1",
			"II. Kirje Timoteukselle 1:1",
			"II. Timoteukselle 1:1",
			"II. Timoteuskirje 1:1",
			"2 Tim 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (fin)", () => {
		assert.equal(p.parse("Kirje hebrealaisille 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Kirje heprealaisille 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heprealaiskirje 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heprealaisille 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hepr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (fin)", () => {
		const samples = [
			"Kirje hebrealaisille 1:1",
			"Kirje heprealaisille 1:1",
			"Heprealaiskirje 1:1",
			"Heprealaisille 1:1",
			"Hebr 1:1",
			"Hepr 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (fin)", () => {
		assert.equal(p.parse("Jaakobin kirje 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jaakobin 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jaak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (fin)", () => {
		const samples = [
			"Jaakobin kirje 1:1",
			"Jaakobin 1:1",
			"Jaak 1:1",
			"Jas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (fin)", () => {
		assert.equal(p.parse("Ensimmäinen Pietarin kirje 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ensimmäinen Pietarin 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ensimmäinen. Pietarin kirje 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ensimmäinen. Pietarin 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pietarin kirje 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pietarin 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pietarin kirje 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pietarin 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pietarin kirje 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pietarin 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pietarin kirje 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pietarin 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Piet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (fin)", () => {
		const samples = [
			"Ensimmäinen Pietarin kirje 1:1",
			"Ensimmäinen Pietarin 1:1",
			"Ensimmäinen. Pietarin kirje 1:1",
			"Ensimmäinen. Pietarin 1:1",
			"1 Pietarin kirje 1:1",
			"1 Pietarin 1:1",
			"1. Pietarin kirje 1:1",
			"1. Pietarin 1:1",
			"I Pietarin kirje 1:1",
			"I Pietarin 1:1",
			"I. Pietarin kirje 1:1",
			"I. Pietarin 1:1",
			"1 Piet 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (fin)", () => {
		assert.equal(p.parse("Toinen Pietarin kirje 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Toinen Pietarin 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Toinen. Pietarin kirje 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Toinen. Pietarin 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pietarin kirje 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pietarin 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pietarin kirje 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pietarin 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pietarin kirje 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pietarin 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pietarin kirje 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pietarin 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Piet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (fin)", () => {
		const samples = [
			"Toinen Pietarin kirje 1:1",
			"Toinen Pietarin 1:1",
			"Toinen. Pietarin kirje 1:1",
			"Toinen. Pietarin 1:1",
			"2 Pietarin kirje 1:1",
			"2 Pietarin 1:1",
			"2. Pietarin kirje 1:1",
			"2. Pietarin 1:1",
			"II Pietarin kirje 1:1",
			"II Pietarin 1:1",
			"II. Pietarin kirje 1:1",
			"II. Pietarin 1:1",
			"2 Piet 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (fin)", () => {
		assert.equal(p.parse("Juudaksen kirje 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Juudaksen 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Juud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (fin)", () => {
		const samples = [
			"Juudaksen kirje 1:1",
			"Juudaksen 1:1",
			"Jude 1:1",
			"Juud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (fin)", () => {
		assert.equal(p.parse("Tobiaan kirja 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobitin kirja 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobian kirja 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobiaan 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobitin 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobian 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (fin)", () => {
		const samples = [
			"Tobiaan kirja 1:1",
			"Tobitin kirja 1:1",
			"Tobian kirja 1:1",
			"Tobiaan 1:1",
			"Tobitin 1:1",
			"Tobian 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (fin)", () => {
		assert.equal(p.parse("Juditin kirja 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Juditin 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (fin)", () => {
		const samples = [
			"Juditin kirja 1:1",
			"Juditin 1:1",
			"Jdt 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (fin)", () => {
		assert.equal(p.parse("Baarukin kirja 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Barukin kirja 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Baarukin 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Barukin 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (fin)", () => {
		const samples = [
			"Baarukin kirja 1:1",
			"Barukin kirja 1:1",
			"Baarukin 1:1",
			"Barukin 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (fin)", () => {
		assert.equal(p.parse("Susanna ja vanhimmat 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Susanna 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (fin)", () => {
		const samples = [
			"Susanna ja vanhimmat 1:1",
			"Susanna 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (fin)", () => {
		assert.equal(p.parse("Ensimmäinen makkabilaiskirja 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Ensimmäinen. makkabilaiskirja 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 makkabilaiskirja 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. makkabilaiskirja 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I makkabilaiskirja 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. makkabilaiskirja 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 makk 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (fin)", () => {
		const samples = [
			"Ensimmäinen makkabilaiskirja 1:1",
			"Ensimmäinen. makkabilaiskirja 1:1",
			"1 makkabilaiskirja 1:1",
			"1. makkabilaiskirja 1:1",
			"I makkabilaiskirja 1:1",
			"I. makkabilaiskirja 1:1",
			"1 makk 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (fin)", () => {
		assert.equal(p.parse("Toinen makkabilaiskirja 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Toinen. makkabilaiskirja 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 makkabilaiskirja 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. makkabilaiskirja 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II makkabilaiskirja 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. makkabilaiskirja 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 makk 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (fin)", () => {
		const samples = [
			"Toinen makkabilaiskirja 1:1",
			"Toinen. makkabilaiskirja 1:1",
			"2 makkabilaiskirja 1:1",
			"2. makkabilaiskirja 1:1",
			"II makkabilaiskirja 1:1",
			"II. makkabilaiskirja 1:1",
			"2 makk 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (fin)", () => {
		assert.equal(p.parse("Kolmas makkabilaiskirja 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Kolmas. makkabilaiskirja 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 makkabilaiskirja 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. makkabilaiskirja 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III makkabilaiskirja 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. makkabilaiskirja 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 makk 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (fin)", () => {
		const samples = [
			"Kolmas makkabilaiskirja 1:1",
			"Kolmas. makkabilaiskirja 1:1",
			"3 makkabilaiskirja 1:1",
			"3. makkabilaiskirja 1:1",
			"III makkabilaiskirja 1:1",
			"III. makkabilaiskirja 1:1",
			"3 makk 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (fin)", () => {
		assert.equal(p.parse("Neljäs makkabilaiskirja 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Neljäs. makkabilaiskirja 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 makkabilaiskirja 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. makkabilaiskirja 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV makkabilaiskirja 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. makkabilaiskirja 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 makk 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (fin)", () => {
		const samples = [
			"Neljäs makkabilaiskirja 1:1",
			"Neljäs. makkabilaiskirja 1:1",
			"4 makkabilaiskirja 1:1",
			"4. makkabilaiskirja 1:1",
			"IV makkabilaiskirja 1:1",
			"IV. makkabilaiskirja 1:1",
			"4 makk 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (fin)", () => {
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1–2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 – 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (fin)", () => {
		assert.equal(p.parse("Titus 1:1, luku 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 luku 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, luvut 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 luvut 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, luvun 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 luvun 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (fin)", () => {
		assert.equal(p.parse("Exod 1:1 jakeet 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm jakeet 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 jakeissa 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm jakeissa 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (fin)", () => {
		assert.equal(p.parse("Exod 1:1 ja 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 ja 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 vrt 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 vrt 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (fin)", () => {
		assert.equal(p.parse("Ps 3 johdannolla, 4:2, 5:johdannolla").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (fin)", () => {
		assert.equal(p.parse("Rev 3ss, 4:2ss").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (fin)", () => {
		assert.deepEqual(p.parse("Lev 1 (R1933)").osis_and_translations(), [["Lev.1","R1933"]]);
		assert.deepEqual(p.parse("Lev 1 (R1992)").osis_and_translations(), [["Lev.1","R1992"]]);
	});
});
describe("Parser helper should handle book ranges (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (fin)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Ensimmäinen Johanneksen kirje – Kolmas Johanneksen kirje").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (fin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (fin)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
