import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ffm.js";

describe("Localized book Gen (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ffm)", () => {
		assert.equal(p.parse("Fuɗɗoode 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Fuɗ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ffm)", () => {
		const samples = [
			"Fuɗɗoode 1:1",
			"Fuɗ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ffm)", () => {
		assert.equal(p.parse("Wurtagol 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Wur 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ffm)", () => {
		const samples = [
			"Wurtagol 1:1",
			"Wur 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ffm)", () => {
		assert.equal(p.parse("Lewinkooɓe 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lew 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ffm)", () => {
		const samples = [
			"Lewinkooɓe 1:1",
			"Lew 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ffm)", () => {
		assert.equal(p.parse("Limle 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Lim 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ffm)", () => {
		const samples = [
			"Limle 1:1",
			"Lim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ffm)", () => {
		assert.equal(p.parse("Ɓanngingol 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ɓangingol 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Holleede 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ɓan. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Hol 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ffm)", () => {
		const samples = [
			"Ɓanngingol 1:1",
			"Ɓangingol 1:1",
			"Holleede 1:1",
			"Ɓan. 1:1",
			"Hol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ffm)", () => {
		assert.equal(p.parse("Fillitagol 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Fill 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ffm)", () => {
		const samples = [
			"Fillitagol 1:1",
			"Fill 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ffm)", () => {
		assert.equal(p.parse("Yoosuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ffm)", () => {
		const samples = [
			"Yoosuwa 1:1",
			"Yos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ffm)", () => {
		assert.equal(p.parse("Ardiiɓe 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ard 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ffm)", () => {
		const samples = [
			"Ardiiɓe 1:1",
			"Ard 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ffm)", () => {
		assert.equal(p.parse("Ruttu 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ffm)", () => {
		const samples = [
			"Ruttu 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ffm)", () => {
		assert.equal(p.parse("1 Samuwiila 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuwiila 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sa 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ffm)", () => {
		const samples = [
			"1 Samuwiila 1:1",
			"1. Samuwiila 1:1",
			"1Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ffm)", () => {
		assert.equal(p.parse("2 Samuwiila 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuwiila 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sa 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ffm)", () => {
		const samples = [
			"2 Samuwiila 1:1",
			"2. Samuwiila 1:1",
			"2Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ffm)", () => {
		assert.equal(p.parse("1 Kaanankooɓe 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kaanankooɓe 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kn 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ffm)", () => {
		const samples = [
			"1 Kaanankooɓe 1:1",
			"1. Kaanankooɓe 1:1",
			"1Kn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ffm)", () => {
		assert.equal(p.parse("2 Kaanankooɓe 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kaanankooɓe 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kn 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ffm)", () => {
		const samples = [
			"2 Kaanankooɓe 1:1",
			"2. Kaanankooɓe 1:1",
			"2Kn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ffm)", () => {
		assert.equal(p.parse("1 Kabaaruuji Laamiiɓe 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kabaaruuji Laamiiɓe 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Kab 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ffm)", () => {
		const samples = [
			"1 Kabaaruuji Laamiiɓe 1:1",
			"1. Kabaaruuji Laamiiɓe 1:1",
			"1Kab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ffm)", () => {
		assert.equal(p.parse("Isira 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Isr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ffm)", () => {
		const samples = [
			"Isira 1:1",
			"Isr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ffm)", () => {
		assert.equal(p.parse("Nehemiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ffm)", () => {
		const samples = [
			"Nehemiya 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ffm)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ffm)", () => {
		const samples = [
			"Ester 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ffm)", () => {
		assert.equal(p.parse("Ayuuba 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ayu 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ffm)", () => {
		const samples = [
			"Ayuuba 1:1",
			"Ayu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ffm)", () => {
		assert.equal(p.parse("Banndi 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ban 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ffm)", () => {
		const samples = [
			"Banndi 1:1",
			"Ban 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ffm)", () => {
		assert.equal(p.parse("Tindinoowo 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Tind 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ffm)", () => {
		const samples = [
			"Tindinoowo 1:1",
			"Tind 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ffm)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ffm)", () => {
		const samples = [
			"Amos 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ffm)", () => {
		assert.equal(p.parse("Yuunusa 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yun 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ffm)", () => {
		const samples = [
			"Yuunusa 1:1",
			"Yun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ffm)", () => {
		assert.equal(p.parse("Matta 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ffm)", () => {
		const samples = [
			"Matta 1:1",
			"Mat. 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ffm)", () => {
		assert.equal(p.parse("Marka 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marku 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ffm)", () => {
		const samples = [
			"Marka 1:1",
			"Marku 1:1",
			"Mrk. 1:1",
			"Mrk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ffm)", () => {
		assert.equal(p.parse("Lukka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luuka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ffm)", () => {
		const samples = [
			"Lukka 1:1",
			"Luuka 1:1",
			"Luk. 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ffm)", () => {
		assert.equal(p.parse("1Yn. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Yu 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yuhanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuhanna 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ffm)", () => {
		const samples = [
			"1Yn. 1:1",
			"1Yu 1:1",
			"1 Yuhanna 1:1",
			"1. Yuhanna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ffm)", () => {
		assert.equal(p.parse("2Yn. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Yu 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yuhanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yuhanna 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ffm)", () => {
		const samples = [
			"2Yn. 1:1",
			"2Yu 1:1",
			"2 Yuhanna 1:1",
			"2. Yuhanna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ffm)", () => {
		assert.equal(p.parse("3 Yuhanna 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yn. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yu 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ffm)", () => {
		const samples = [
			"3 Yuhanna 1:1",
			"3Yn. 1:1",
			"3Yu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ffm)", () => {
		assert.equal(p.parse("Yuhanna 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yhn. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yuh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ffm)", () => {
		const samples = [
			"Yuhanna 1:1",
			"Yhn. 1:1",
			"Yuh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ffm)", () => {
		assert.equal(p.parse("Golle Nelaaɓe 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Golle Nulaaɓe 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gol. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gol 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ffm)", () => {
		const samples = [
			"Golle Nelaaɓe 1:1",
			"Golle Nulaaɓe 1:1",
			"Gol. 1:1",
			"Gol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ffm)", () => {
		assert.equal(p.parse("Romankooɓe 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ffm)", () => {
		const samples = [
			"Romankooɓe 1:1",
			"Rom. 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ffm)", () => {
		assert.equal(p.parse("1 Korintunkooɓe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintunkooɓe 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ffm)", () => {
		const samples = [
			"1 Korintunkooɓe 1:1",
			"1. Korintunkooɓe 1:1",
			"1Ko. 1:1",
			"1Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ffm)", () => {
		assert.equal(p.parse("2 Korintunkooɓe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintunkooɓe 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ffm)", () => {
		const samples = [
			"2 Korintunkooɓe 1:1",
			"2. Korintunkooɓe 1:1",
			"2Ko. 1:1",
			"2Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ffm)", () => {
		assert.equal(p.parse("Koloosiyankooɓe 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ffm)", () => {
		const samples = [
			"Koloosiyankooɓe 1:1",
			"Col. 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ffm)", () => {
		assert.equal(p.parse("Galaatiyankooɓe 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ffm)", () => {
		const samples = [
			"Galaatiyankooɓe 1:1",
			"Gal. 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ffm)", () => {
		assert.equal(p.parse("Efeesunkooɓe 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efs. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ffm)", () => {
		const samples = [
			"Efeesunkooɓe 1:1",
			"Efs. 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ffm)", () => {
		assert.equal(p.parse("Filipiyankooɓe 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ffm)", () => {
		const samples = [
			"Filipiyankooɓe 1:1",
			"Flp. 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ffm)", () => {
		assert.equal(p.parse("1 Tesaloniikiyankooɓe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesaloniyankooɓe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloniikiyankooɓe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloniyankooɓe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Ts. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ffm)", () => {
		const samples = [
			"1 Tesaloniikiyankooɓe 1:1",
			"1 Tesaloniyankooɓe 1:1",
			"1. Tesaloniikiyankooɓe 1:1",
			"1. Tesaloniyankooɓe 1:1",
			"1Ts. 1:1",
			"1Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ffm)", () => {
		assert.equal(p.parse("2 Tesaloniikiyankooɓe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesaloniyankooɓe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloniikiyankooɓe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloniyankooɓe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Ts. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ffm)", () => {
		const samples = [
			"2 Tesaloniikiyankooɓe 1:1",
			"2 Tesaloniyankooɓe 1:1",
			"2. Tesaloniikiyankooɓe 1:1",
			"2. Tesaloniyankooɓe 1:1",
			"2Ts. 1:1",
			"2Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ffm)", () => {
		assert.equal(p.parse("1 Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tm 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ffm)", () => {
		const samples = [
			"1 Timote 1:1",
			"1. Timote 1:1",
			"1Ti. 1:1",
			"1Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ffm)", () => {
		assert.equal(p.parse("2 Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tm 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ffm)", () => {
		const samples = [
			"2 Timote 1:1",
			"2. Timote 1:1",
			"2Ti. 1:1",
			"2Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ffm)", () => {
		assert.equal(p.parse("Tiitu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ffm)", () => {
		const samples = [
			"Tiitu 1:1",
			"Titus 1:1",
			"Tit. 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ffm)", () => {
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ffm)", () => {
		const samples = [
			"Filemon 1:1",
			"Flm. 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ffm)", () => {
		assert.equal(p.parse("Ibaraninkooɓe 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibraninkooɓe 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibr. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ffm)", () => {
		const samples = [
			"Ibaraninkooɓe 1:1",
			"Ibraninkooɓe 1:1",
			"Ibr. 1:1",
			"Ibr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ffm)", () => {
		assert.equal(p.parse("Yaakuuba 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ffm)", () => {
		const samples = [
			"Yaakuuba 1:1",
			"Yak. 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ffm)", () => {
		assert.equal(p.parse("1 Piyeer 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piyeer 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Py. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ffm)", () => {
		const samples = [
			"1 Piyeer 1:1",
			"1. Piyeer 1:1",
			"1Py. 1:1",
			"1Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ffm)", () => {
		assert.equal(p.parse("2 Piyeer 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piyeer 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Py. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ffm)", () => {
		const samples = [
			"2 Piyeer 1:1",
			"2. Piyeer 1:1",
			"2Py. 1:1",
			"2Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ffm)", () => {
		assert.equal(p.parse("Yahuuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yah. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yhd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ffm)", () => {
		const samples = [
			"Yahuuda 1:1",
			"Yah. 1:1",
			"Yhd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (ffm)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (ffm)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (ffm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ffm)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yn. - 3 Yuhanna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yn. – 3 Yuhanna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yn. — 3 Yuhanna").osis(), "1John.1-3John.1");
	});
});
