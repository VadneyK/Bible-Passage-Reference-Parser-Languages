import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ron.js";

describe("Localized book Gen (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ron)", () => {
		assert.equal(p.parse("Facerea 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Genesa 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Geneza 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ӂенеза 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ron)", () => {
		const samples = [
			"Facerea 1:1",
			"Genesa 1:1",
			"Geneza 1:1",
			"Gen 1:1",
			"Ӂенеза 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ron)", () => {
		assert.equal(p.parse("Ieşirea 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ieșirea 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exodul 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ex 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Екзодул 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ron)", () => {
		const samples = [
			"Ieşirea 1:1",
			"Ieșirea 1:1",
			"Exodul 1:1",
			"Exod 1:1",
			"Ex 1:1",
			"Екзодул 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (ron)", () => {
		assert.equal(p.parse("Istoria omorârii balaurului şi a sfărâmarii lui Bel 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Istoria omorârii balaurului şi a sfărâmării lui Bel 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Istoria Balaurului 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel și dragonul 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (ron)", () => {
		const samples = [
			"Istoria omorârii balaurului şi a sfărâmarii lui Bel 1:1",
			"Istoria omorârii balaurului şi a sfărâmării lui Bel 1:1",
			"Istoria Balaurului 1:1",
			"Bel și dragonul 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ron)", () => {
		assert.equal(p.parse("Leviticul 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levitic 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Левитикул 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ron)", () => {
		const samples = [
			"Leviticul 1:1",
			"Levitic 1:1",
			"Lev 1:1",
			"Левитикул 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ron)", () => {
		assert.equal(p.parse("Numerii 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Numeri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Нумерь 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ron)", () => {
		const samples = [
			"Numerii 1:1",
			"Numeri 1:1",
			"Num 1:1",
			"Нумерь 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (ron)", () => {
		assert.equal(p.parse("Cartea înţelepciunii lui Isus, fiul lui Sirah 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Ecclesiasticul 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Ecleziastic 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sirach 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Ben Sirah 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (ron)", () => {
		const samples = [
			"Cartea înţelepciunii lui Isus, fiul lui Sirah 1:1",
			"Ecclesiasticul 1:1",
			"Ecleziastic 1:1",
			"Sirach 1:1",
			"Sir 1:1",
			"Ben Sirah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ron)", () => {
		assert.equal(p.parse("Plângerile profetului Ieremia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Plangerile lui Ieremia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Plângerile lui Ieremia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Plangeri 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Plângeri 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Plâng 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Pl 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Cartea Plângerilor 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Plângerile 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lamentările lui Ieremia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lamentațiuni 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Плынӂериле 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ron)", () => {
		const samples = [
			"Plângerile profetului Ieremia 1:1",
			"Plangerile lui Ieremia 1:1",
			"Plângerile lui Ieremia 1:1",
			"Plangeri 1:1",
			"Plângeri 1:1",
			"Plâng 1:1",
			"Lam 1:1",
			"Pl 1:1",
			"Cartea Plângerilor 1:1",
			"Plângerile 1:1",
			"Lamentările lui Ieremia 1:1",
			"Lamentațiuni 1:1",
			"Плынӂериле 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (ron)", () => {
		assert.equal(p.parse("Epistola lui Ieremia 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (ron)", () => {
		const samples = [
			"Epistola lui Ieremia 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (ron)", () => {
		assert.equal(p.parse("Rugăciunea regelui Manase 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Rugăciunea lui Manase 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Manase 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (ron)", () => {
		const samples = [
			"Rugăciunea regelui Manase 1:1",
			"Rugăciunea lui Manase 1:1",
			"Manase 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ron)", () => {
		assert.equal(p.parse("Deuteronomul 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deuteronom 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Деутерономул 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ron)", () => {
		const samples = [
			"Deuteronomul 1:1",
			"Deuteronom 1:1",
			"Deut 1:1",
			"Деутерономул 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ron)", () => {
		assert.equal(p.parse("Iosua Navi 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Iosua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ios 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Iosue 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Иосуа 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ron)", () => {
		const samples = [
			"Iosua Navi 1:1",
			"Iosua 1:1",
			"Josh 1:1",
			"Ios 1:1",
			"Iosue 1:1",
			"Иосуа 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ron)", () => {
		assert.equal(p.parse("Judecatorii 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judecători 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judecătorii 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Жудекэторий 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ron)", () => {
		const samples = [
			"Judecatorii 1:1",
			"Judecători 1:1",
			"Judg 1:1",
			"Jud 1:1",
			"Judecătorii 1:1",
			"Жудекэторий 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ron)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ron)", () => {
		const samples = [
			"Ruth 1:1",
			"Rut 1:1",
			"Рут 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (ron)", () => {
		assert.equal(p.parse("1 Ezdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Ezdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Ezdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Ezdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3 Ezdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("3. Ezdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("III Ezdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("III. Ezdra 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (ron)", () => {
		const samples = [
			"1 Ezdra 1:1",
			"1. Ezdra 1:1",
			"I Ezdra 1:1",
			"I. Ezdra 1:1",
			"3 Ezdra 1:1",
			"3. Ezdra 1:1",
			"III Ezdra 1:1",
			"III. Ezdra 1:1",
			"1Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (ron)", () => {
		assert.equal(p.parse("4 Ezdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("4. Ezdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("IV Ezdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("IV. Ezdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Ezdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Ezdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Ezdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Ezdra 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (ron)", () => {
		const samples = [
			"4 Ezdra 1:1",
			"4. Ezdra 1:1",
			"IV Ezdra 1:1",
			"IV. Ezdra 1:1",
			"2 Ezdra 1:1",
			"2. Ezdra 1:1",
			"II Ezdra 1:1",
			"II. Ezdra 1:1",
			"2Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ron)", () => {
		assert.equal(p.parse("Isaia 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Is 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Исая 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ron)", () => {
		const samples = [
			"Isaia 1:1",
			"Isa 1:1",
			"Is 1:1",
			"Исая 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ron)", () => {
		assert.equal(p.parse("1 Regilor 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sa 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Regilor 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sa 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Regilor 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sa 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Regilor 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sa 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Cartea întâi a Regilor 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Cartea I a lui Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Cartea I a Regilor 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Самуел 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ron)", () => {
		const samples = [
			"1 Regilor 1:1",
			"1 Samuel 1:1",
			"1 Sam 1:1",
			"1 Sa 1:1",
			"1. Regilor 1:1",
			"1. Samuel 1:1",
			"1. Sam 1:1",
			"1. Sa 1:1",
			"I Regilor 1:1",
			"I Samuel 1:1",
			"I Sam 1:1",
			"I Sa 1:1",
			"I. Regilor 1:1",
			"I. Samuel 1:1",
			"I. Sam 1:1",
			"I. Sa 1:1",
			"Cartea întâi a Regilor 1:1",
			"Cartea I a lui Samuel 1:1",
			"Cartea I a Regilor 1:1",
			"1Sam 1:1",
			"1 Самуел 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ron)", () => {
		assert.equal(p.parse("2 Regilor 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sa 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Regilor 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sa 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Regilor 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sa 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Regilor 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sa 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Cartea a doua a Regilor 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Cartea II a lui Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Cartea II a Regilor 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Самуел 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ron)", () => {
		const samples = [
			"2 Regilor 1:1",
			"2 Samuel 1:1",
			"2 Sam 1:1",
			"2 Sa 1:1",
			"2. Regilor 1:1",
			"2. Samuel 1:1",
			"2. Sam 1:1",
			"2. Sa 1:1",
			"II Regilor 1:1",
			"II Samuel 1:1",
			"II Sam 1:1",
			"II Sa 1:1",
			"II. Regilor 1:1",
			"II. Samuel 1:1",
			"II. Sam 1:1",
			"II. Sa 1:1",
			"Cartea a doua a Regilor 1:1",
			"Cartea II a lui Samuel 1:1",
			"Cartea II a Regilor 1:1",
			"2Sam 1:1",
			"2 Самуел 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ron)", () => {
		assert.equal(p.parse("1 Imparati 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Împăraţi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Imp 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Împ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Imparati 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Împăraţi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Imp 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Împ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Imparati 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Împăraţi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Imp 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Împ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Imparati 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Împăraţi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Imp 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Împ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Regi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Regi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Regi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Regi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 Regi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3. Regi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III Regi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("III. Regi 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Cartea a treia a Regilor 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Cartea III a Regilor 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I a Împăraţilor 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Împăraţilor 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Împărați 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Ымпэрацилор 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ron)", () => {
		const samples = [
			"1 Imparati 1:1",
			"1 Împăraţi 1:1",
			"1 Imp 1:1",
			"1 Împ 1:1",
			"1. Imparati 1:1",
			"1. Împăraţi 1:1",
			"1. Imp 1:1",
			"1. Împ 1:1",
			"I Imparati 1:1",
			"I Împăraţi 1:1",
			"I Imp 1:1",
			"I Împ 1:1",
			"I. Imparati 1:1",
			"I. Împăraţi 1:1",
			"I. Imp 1:1",
			"I. Împ 1:1",
			"1 Regi 1:1",
			"1. Regi 1:1",
			"I Regi 1:1",
			"I. Regi 1:1",
			"3 Regi 1:1",
			"3. Regi 1:1",
			"III Regi 1:1",
			"III. Regi 1:1",
			"Cartea a treia a Regilor 1:1",
			"Cartea III a Regilor 1:1",
			"I a Împăraţilor 1:1",
			"1Kgs 1:1",
			"1 Împăraţilor 1:1",
			"1 Împărați 1:1",
			"1 Ымпэрацилор 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ron)", () => {
		assert.equal(p.parse("2 Imparati 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Împăraţi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Imp 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Împ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Imparati 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Împăraţi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Imp 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Împ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Imparati 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Împăraţi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Imp 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Împ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Imparati 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Împăraţi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Imp 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Împ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 Regi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4. Regi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV Regi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("IV. Regi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Regi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Regi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Regi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Regi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Cartea a patra a Regilor 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Cartea IV a Regilor 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II a Împăraţilor 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Împăraţilor 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Împărați 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Ымпэрацилор 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ron)", () => {
		const samples = [
			"2 Imparati 1:1",
			"2 Împăraţi 1:1",
			"2 Imp 1:1",
			"2 Împ 1:1",
			"2. Imparati 1:1",
			"2. Împăraţi 1:1",
			"2. Imp 1:1",
			"2. Împ 1:1",
			"II Imparati 1:1",
			"II Împăraţi 1:1",
			"II Imp 1:1",
			"II Împ 1:1",
			"II. Imparati 1:1",
			"II. Împăraţi 1:1",
			"II. Imp 1:1",
			"II. Împ 1:1",
			"4 Regi 1:1",
			"4. Regi 1:1",
			"IV Regi 1:1",
			"IV. Regi 1:1",
			"2 Regi 1:1",
			"2. Regi 1:1",
			"II Regi 1:1",
			"II. Regi 1:1",
			"Cartea a patra a Regilor 1:1",
			"Cartea IV a Regilor 1:1",
			"II a Împăraţilor 1:1",
			"2Kgs 1:1",
			"2 Împăraţilor 1:1",
			"2 Împărați 1:1",
			"2 Ымпэрацилор 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ron)", () => {
		assert.equal(p.parse("1 Paralipomena 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Cronicilor 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Cronici 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Cron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Paralipomena 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Cronicilor 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Cronici 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Cron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Paralipomena 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Cronicilor 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Cronici 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Cron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Paralipomena 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Cronicilor 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Cronici 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Cron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Cartea întâi Paralipomena 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Кроничь 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ron)", () => {
		const samples = [
			"1 Paralipomena 1:1",
			"1 Cronicilor 1:1",
			"1 Cronici 1:1",
			"1 Cron 1:1",
			"1. Paralipomena 1:1",
			"1. Cronicilor 1:1",
			"1. Cronici 1:1",
			"1. Cron 1:1",
			"I Paralipomena 1:1",
			"I Cronicilor 1:1",
			"I Cronici 1:1",
			"I Cron 1:1",
			"I. Paralipomena 1:1",
			"I. Cronicilor 1:1",
			"I. Cronici 1:1",
			"I. Cron 1:1",
			"Cartea întâi Paralipomena 1:1",
			"1Chr 1:1",
			"1 Кроничь 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ron)", () => {
		assert.equal(p.parse("2 Paralipomena 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Cronicilor 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Cronici 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Cron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Paralipomena 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Cronicilor 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Cronici 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Cron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Paralipomena 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Cronicilor 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Cronici 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Cron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Paralipomena 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Cronicilor 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Cronici 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Cron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Cartea a doua Paralipomena 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Кроничь 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ron)", () => {
		const samples = [
			"2 Paralipomena 1:1",
			"2 Cronicilor 1:1",
			"2 Cronici 1:1",
			"2 Cron 1:1",
			"2. Paralipomena 1:1",
			"2. Cronicilor 1:1",
			"2. Cronici 1:1",
			"2. Cron 1:1",
			"II Paralipomena 1:1",
			"II Cronicilor 1:1",
			"II Cronici 1:1",
			"II Cron 1:1",
			"II. Paralipomena 1:1",
			"II. Cronicilor 1:1",
			"II. Cronici 1:1",
			"II. Cron 1:1",
			"Cartea a doua Paralipomena 1:1",
			"2Chr 1:1",
			"2 Кроничь 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ron)", () => {
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esdra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Езра 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ron)", () => {
		const samples = [
			"Ezra 1:1",
			"Esdra 1:1",
			"Езра 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ron)", () => {
		assert.equal(p.parse("Neemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neem 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Неемия 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ron)", () => {
		const samples = [
			"Neemia 1:1",
			"Neem 1:1",
			"Neh 1:1",
			"Nehemia 1:1",
			"Неемия 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (ron)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (ron)", () => {
		const samples = [
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ron)", () => {
		assert.equal(p.parse("Esterei 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Estera 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Естера 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ron)", () => {
		const samples = [
			"Esterei 1:1",
			"Estera 1:1",
			"Esth 1:1",
			"Est 1:1",
			"Естера 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ron)", () => {
		assert.equal(p.parse("Iov 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Iob 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Йов 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ron)", () => {
		const samples = [
			"Iov 1:1",
			"Job 1:1",
			"Iob 1:1",
			"Йов 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ron)", () => {
		assert.equal(p.parse("Псалмул 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Псалмий 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Cartea Psalmilor 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmii 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmul 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalmi 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalm 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ron)", () => {
		const samples = [
			"Псалмул 1:1",
			"Псалмий 1:1",
			"Cartea Psalmilor 1:1",
			"Psalmii 1:1",
			"Psalmul 1:1",
			"Psalmi 1:1",
			"Psalm 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (ron)", () => {
		assert.equal(p.parse("Rugăciunea lui Azaria 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (ron)", () => {
		const samples = [
			"Rugăciunea lui Azaria 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ron)", () => {
		assert.equal(p.parse("Proverbele lui Solomon 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pildele lui Solomon 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Proverbele 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Proverbe 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Провербеле 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ron)", () => {
		const samples = [
			"Proverbele lui Solomon 1:1",
			"Pildele lui Solomon 1:1",
			"Proverbele 1:1",
			"Proverbe 1:1",
			"Prov 1:1",
			"Провербеле 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ron)", () => {
		assert.equal(p.parse("Ecclesiastul 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eclesiastul 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecleziastul 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecleziast 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Oratorul 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Qohelet 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Еклезиастул 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ron)", () => {
		const samples = [
			"Ecclesiastul 1:1",
			"Eclesiastul 1:1",
			"Ecleziastul 1:1",
			"Ecleziast 1:1",
			"Eccl 1:1",
			"Ecl 1:1",
			"Oratorul 1:1",
			"Qohelet 1:1",
			"Еклезиастул 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (ron)", () => {
		assert.equal(p.parse("Cântarea celor trei tineri 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Cântarea celor trei evrei 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Trei tineri 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("3 tineri 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (ron)", () => {
		const samples = [
			"Cântarea celor trei tineri 1:1",
			"Cântarea celor trei evrei 1:1",
			"Trei tineri 1:1",
			"3 tineri 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ron)", () => {
		assert.equal(p.parse("Cântarea lui Solomon 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cantarea cantarilor 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cântarea Cântărilor 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cântări 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cânt 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cant 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cântecul Cântecelor 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Кынтаря кынтэрилор 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ron)", () => {
		const samples = [
			"Cântarea lui Solomon 1:1",
			"Cantarea cantarilor 1:1",
			"Cântarea Cântărilor 1:1",
			"Cântări 1:1",
			"Cânt 1:1",
			"Song 1:1",
			"Cant 1:1",
			"Cântecul Cântecelor 1:1",
			"Кынтаря кынтэрилор 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (ron)", () => {
		assert.equal(p.parse("Cartea înţelepciunii lui Solomon 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Înțelepciunea lui Solomon 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Cartea Înțelepciunii 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Solomon 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (ron)", () => {
		const samples = [
			"Cartea înţelepciunii lui Solomon 1:1",
			"Înțelepciunea lui Solomon 1:1",
			"Cartea Înțelepciunii 1:1",
			"Solomon 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ron)", () => {
		assert.equal(p.parse("Ieremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ier 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Иеремия 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ron)", () => {
		const samples = [
			"Ieremia 1:1",
			"Ier 1:1",
			"Jer 1:1",
			"Иеремия 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ron)", () => {
		assert.equal(p.parse("Iezechiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezechiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezech 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezec 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eze 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Езекиел 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ron)", () => {
		const samples = [
			"Iezechiel 1:1",
			"Ezechiel 1:1",
			"Ezech 1:1",
			"Ezec 1:1",
			"Ezek 1:1",
			"Eze 1:1",
			"Ez 1:1",
			"Езекиел 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ron)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Даниел 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ron)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan 1:1",
			"Даниел 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ron)", () => {
		assert.equal(p.parse("Osea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Os 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Осея 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ron)", () => {
		const samples = [
			"Osea 1:1",
			"Hos 1:1",
			"Os 1:1",
			"Осея 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ron)", () => {
		assert.equal(p.parse("Ioel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Ioil 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Иоел 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ron)", () => {
		const samples = [
			"Ioel 1:1",
			"Ioil 1:1",
			"Joel 1:1",
			"Иоел 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ron)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Амос 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ron)", () => {
		const samples = [
			"Amos 1:1",
			"Амос 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ron)", () => {
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Avdie 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abdia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Обадия 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ron)", () => {
		const samples = [
			"Obadia 1:1",
			"Avdie 1:1",
			"Obad 1:1",
			"Abdia 1:1",
			"Обадия 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ron)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Iona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Иона 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ron)", () => {
		const samples = [
			"Jonah 1:1",
			"Iona 1:1",
			"Иона 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ron)", () => {
		assert.equal(p.parse("Miheia 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mica 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Мика 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ron)", () => {
		const samples = [
			"Miheia 1:1",
			"Mica 1:1",
			"Mic 1:1",
			"Мика 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ron)", () => {
		assert.equal(p.parse("Naum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Наум 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ron)", () => {
		const samples = [
			"Naum 1:1",
			"Nah 1:1",
			"Nahum 1:1",
			"Наум 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ron)", () => {
		assert.equal(p.parse("Habacuc 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Avacum 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Хабакук 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ron)", () => {
		const samples = [
			"Habacuc 1:1",
			"Avacum 1:1",
			"Hab 1:1",
			"Хабакук 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ron)", () => {
		assert.equal(p.parse("Sofonie 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Tefania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Ţefania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Țefania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Tef 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Ţef 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Țef 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofonia 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Цефания 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ron)", () => {
		const samples = [
			"Sofonie 1:1",
			"Tefania 1:1",
			"Ţefania 1:1",
			"Țefania 1:1",
			"Zeph 1:1",
			"Tef 1:1",
			"Ţef 1:1",
			"Țef 1:1",
			"Sofonia 1:1",
			"Цефания 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ron)", () => {
		assert.equal(p.parse("Agheu 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Aggeu 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Хагай 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ron)", () => {
		const samples = [
			"Agheu 1:1",
			"Hagai 1:1",
			"Hag 1:1",
			"Aggeu 1:1",
			"Хагай 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ron)", () => {
		assert.equal(p.parse("Zaharia 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zah 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Захария 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ron)", () => {
		const samples = [
			"Zaharia 1:1",
			"Zech 1:1",
			"Zah 1:1",
			"Захария 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ron)", () => {
		assert.equal(p.parse("Maleahi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malahia 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Малеахи 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ron)", () => {
		const samples = [
			"Maleahi 1:1",
			"Mal 1:1",
			"Malahia 1:1",
			"Малеахи 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ron)", () => {
		assert.equal(p.parse("Matei 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Матей 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ron)", () => {
		const samples = [
			"Matei 1:1",
			"Matt 1:1",
			"Mat 1:1",
			"Mt 1:1",
			"Матей 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ron)", () => {
		assert.equal(p.parse("Marcu 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Марку 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ron)", () => {
		const samples = [
			"Marcu 1:1",
			"Marc 1:1",
			"Mark 1:1",
			"Mc 1:1",
			"Марку 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ron)", () => {
		assert.equal(p.parse("Luca 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luc 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lc 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ron)", () => {
		const samples = [
			"Luca 1:1",
			"Luke 1:1",
			"Luc 1:1",
			"Lc 1:1",
			"Лука 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ron)", () => {
		assert.equal(p.parse("1 Ioan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 In 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ioan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Ioan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Ioan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Иоан 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ron)", () => {
		const samples = [
			"1 Ioan 1:1",
			"1John 1:1",
			"1 In 1:1",
			"1. Ioan 1:1",
			"I Ioan 1:1",
			"I. Ioan 1:1",
			"1 Иоан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ron)", () => {
		assert.equal(p.parse("2 Ioan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 In 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ioan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Ioan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Ioan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Иоан 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ron)", () => {
		const samples = [
			"2 Ioan 1:1",
			"2John 1:1",
			"2 In 1:1",
			"2. Ioan 1:1",
			"II Ioan 1:1",
			"II. Ioan 1:1",
			"2 Иоан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ron)", () => {
		assert.equal(p.parse("3 Ioan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 In 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ioan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Ioan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Ioan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Иоан 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ron)", () => {
		const samples = [
			"3 Ioan 1:1",
			"3John 1:1",
			"3 In 1:1",
			"3. Ioan 1:1",
			"III Ioan 1:1",
			"III. Ioan 1:1",
			"3 Иоан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ron)", () => {
		assert.equal(p.parse("Faptele Apostolilor 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Fapte Apostolilor 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Faptele 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("F. Ap. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("F Ap. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("F. Ap 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Fapte 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("F Ap 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("F.A. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Fapt 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("FA. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("F.A 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Fap 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("FA 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Фаптеле Апостолилор 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ron)", () => {
		const samples = [
			"Faptele Apostolilor 1:1",
			"Fapte Apostolilor 1:1",
			"Faptele 1:1",
			"F. Ap. 1:1",
			"F Ap. 1:1",
			"F. Ap 1:1",
			"Fapte 1:1",
			"Acts 1:1",
			"F Ap 1:1",
			"F.A. 1:1",
			"Fapt 1:1",
			"FA. 1:1",
			"F.A 1:1",
			"Fap 1:1",
			"FA 1:1",
			"Фаптеле Апостолилор 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ron)", () => {
		assert.equal(p.parse("Apocalipsa lui Ioan 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apocalipsa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apoc 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ap 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Revelația 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apocalipsul 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Апокалипса 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ron)", () => {
		const samples = [
			"Apocalipsa lui Ioan 1:1",
			"Apocalipsa 1:1",
			"Apoc 1:1",
			"Rev 1:1",
			"Ap 1:1",
			"Revelația 1:1",
			"Apocalipsul 1:1",
			"Апокалипса 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ron)", () => {
		assert.equal(p.parse("Ioan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Иоан 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("In 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ron)", () => {
		const samples = [
			"Ioan 1:1",
			"Иоан 1:1",
			"John 1:1",
			"In 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ron)", () => {
		assert.equal(p.parse("Romani 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Романь 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ron)", () => {
		const samples = [
			"Romani 1:1",
			"Rom 1:1",
			"Романь 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ron)", () => {
		assert.equal(p.parse("1 Corintieni 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corinteni 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Co 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corintieni 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinteni 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Co 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Corintieni 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Corinteni 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Co 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Corintieni 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Corinteni 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Co 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Коринтень 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ron)", () => {
		const samples = [
			"1 Corintieni 1:1",
			"1 Corinteni 1:1",
			"1 Cor 1:1",
			"1 Co 1:1",
			"1. Corintieni 1:1",
			"1. Corinteni 1:1",
			"1. Cor 1:1",
			"1. Co 1:1",
			"I Corintieni 1:1",
			"I Corinteni 1:1",
			"I Cor 1:1",
			"I Co 1:1",
			"I. Corintieni 1:1",
			"I. Corinteni 1:1",
			"I. Cor 1:1",
			"I. Co 1:1",
			"1Cor 1:1",
			"1 Коринтень 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ron)", () => {
		assert.equal(p.parse("2 Corintieni 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corinteni 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Co 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corintieni 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinteni 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Co 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Corintieni 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Corinteni 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Co 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Corintieni 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Corinteni 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Co 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Коринтень 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ron)", () => {
		const samples = [
			"2 Corintieni 1:1",
			"2 Corinteni 1:1",
			"2 Cor 1:1",
			"2 Co 1:1",
			"2. Corintieni 1:1",
			"2. Corinteni 1:1",
			"2. Cor 1:1",
			"2. Co 1:1",
			"II Corintieni 1:1",
			"II Corinteni 1:1",
			"II Cor 1:1",
			"II Co 1:1",
			"II. Corintieni 1:1",
			"II. Corinteni 1:1",
			"II. Cor 1:1",
			"II. Co 1:1",
			"2Cor 1:1",
			"2 Коринтень 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ron)", () => {
		assert.equal(p.parse("Galateni 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Галатень 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ron)", () => {
		const samples = [
			"Galateni 1:1",
			"Gal 1:1",
			"Галатень 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ron)", () => {
		assert.equal(p.parse("Efeseni 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efes 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ефесень 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ron)", () => {
		const samples = [
			"Efeseni 1:1",
			"Efes 1:1",
			"Eph 1:1",
			"Ef 1:1",
			"Ефесень 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ron)", () => {
		assert.equal(p.parse("Filipeni 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Филипень 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ron)", () => {
		const samples = [
			"Filipeni 1:1",
			"Filip 1:1",
			"Phil 1:1",
			"Fil 1:1",
			"Flp 1:1",
			"Филипень 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ron)", () => {
		assert.equal(p.parse("Coloseni 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Колосень 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ron)", () => {
		const samples = [
			"Coloseni 1:1",
			"Col 1:1",
			"Колосень 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ron)", () => {
		assert.equal(p.parse("1 Tesaloniceni 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloniceni 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tesaloniceni 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tesaloniceni 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonicieni 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Тесалоничень 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ron)", () => {
		const samples = [
			"1 Tesaloniceni 1:1",
			"1 Tes 1:1",
			"1. Tesaloniceni 1:1",
			"1. Tes 1:1",
			"I Tesaloniceni 1:1",
			"I Tes 1:1",
			"I. Tesaloniceni 1:1",
			"I. Tes 1:1",
			"1Thess 1:1",
			"1 Tesalonicieni 1:1",
			"1 Тесалоничень 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ron)", () => {
		assert.equal(p.parse("2 Tesaloniceni 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloniceni 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tesaloniceni 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tesaloniceni 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Тесалоничень 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ron)", () => {
		const samples = [
			"2 Tesaloniceni 1:1",
			"2 Tes 1:1",
			"2. Tesaloniceni 1:1",
			"2. Tes 1:1",
			"II Tesaloniceni 1:1",
			"II Tes 1:1",
			"II. Tesaloniceni 1:1",
			"II. Tes 1:1",
			"2Thess 1:1",
			"2 Тесалоничень 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ron)", () => {
		assert.equal(p.parse("1 Timotei 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotei 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timotei 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timotei 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Тимотей 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ron)", () => {
		const samples = [
			"1 Timotei 1:1",
			"1 Tim 1:1",
			"1. Timotei 1:1",
			"1. Tim 1:1",
			"I Timotei 1:1",
			"I Tim 1:1",
			"I. Timotei 1:1",
			"I. Tim 1:1",
			"1Tim 1:1",
			"1 Тимотей 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ron)", () => {
		assert.equal(p.parse("2 Timotei 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotei 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timotei 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timotei 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Тимотей 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ron)", () => {
		const samples = [
			"2 Timotei 1:1",
			"2 Tim 1:1",
			"2. Timotei 1:1",
			"2. Tim 1:1",
			"II Timotei 1:1",
			"II Tim 1:1",
			"II. Timotei 1:1",
			"II. Tim 1:1",
			"2Tim 1:1",
			"2 Тимотей 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ron)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ron)", () => {
		const samples = [
			"Titus 1:1",
			"Tit 1:1",
			"Тит 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ron)", () => {
		assert.equal(p.parse("Filimon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filim 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Филимон 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ron)", () => {
		const samples = [
			"Filimon 1:1",
			"Filim 1:1",
			"Phlm 1:1",
			"Filemon 1:1",
			"Филимон 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ron)", () => {
		assert.equal(p.parse("Evrei 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Evr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Еврей 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ron)", () => {
		const samples = [
			"Evrei 1:1",
			"Evr 1:1",
			"Heb 1:1",
			"Еврей 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ron)", () => {
		assert.equal(p.parse("Iacob 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Iacov 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Iac 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Иаков 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ron)", () => {
		const samples = [
			"Iacob 1:1",
			"Iacov 1:1",
			"Iac 1:1",
			"Jas 1:1",
			"Иаков 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ron)", () => {
		assert.equal(p.parse("1 Petru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Петру 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ron)", () => {
		const samples = [
			"1 Petru 1:1",
			"1 Pet 1:1",
			"1 Pt 1:1",
			"1. Petru 1:1",
			"1. Pet 1:1",
			"1. Pt 1:1",
			"I Petru 1:1",
			"I Pet 1:1",
			"I Pt 1:1",
			"I. Petru 1:1",
			"I. Pet 1:1",
			"I. Pt 1:1",
			"1Pet 1:1",
			"1 Петру 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ron)", () => {
		assert.equal(p.parse("2 Petru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Petru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Петру 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ron)", () => {
		const samples = [
			"2 Petru 1:1",
			"2 Pet 1:1",
			"2 Pt 1:1",
			"2. Petru 1:1",
			"2. Pet 1:1",
			"2. Pt 1:1",
			"II Petru 1:1",
			"II Pet 1:1",
			"II Pt 1:1",
			"II. Petru 1:1",
			"II. Pet 1:1",
			"II. Pt 1:1",
			"2Pet 1:1",
			"2 Петру 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ron)", () => {
		assert.equal(p.parse("Iuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Иуда 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ron)", () => {
		const samples = [
			"Iuda 1:1",
			"Jude 1:1",
			"Иуда 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (ron)", () => {
		assert.equal(p.parse("Cartea lui Tobit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobia 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (ron)", () => {
		const samples = [
			"Cartea lui Tobit 1:1",
			"Tobit 1:1",
			"Tob 1:1",
			"Tobia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (ron)", () => {
		assert.equal(p.parse("Iudita 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (ron)", () => {
		const samples = [
			"Iudita 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (ron)", () => {
		assert.equal(p.parse("Baruh 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (ron)", () => {
		const samples = [
			"Baruh 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (ron)", () => {
		assert.equal(p.parse("Istoria Susanei 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Susanei 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Susana 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (ron)", () => {
		const samples = [
			"Istoria Susanei 1:1",
			"Susanei 1:1",
			"Susana 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (ron)", () => {
		assert.equal(p.parse("1 Macabei 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Macabei 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Macabei 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Macabei 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (ron)", () => {
		const samples = [
			"1 Macabei 1:1",
			"1. Macabei 1:1",
			"I Macabei 1:1",
			"I. Macabei 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (ron)", () => {
		assert.equal(p.parse("2 Macabei 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Macabei 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Macabei 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Macabei 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (ron)", () => {
		const samples = [
			"2 Macabei 1:1",
			"2. Macabei 1:1",
			"II Macabei 1:1",
			"II. Macabei 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (ron)", () => {
		assert.equal(p.parse("3 Macabei 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Macabei 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Macabei 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Macabei 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (ron)", () => {
		const samples = [
			"3 Macabei 1:1",
			"3. Macabei 1:1",
			"III Macabei 1:1",
			"III. Macabei 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (ron)", () => {
		assert.equal(p.parse("4 Macabei 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Macabei 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Macabei 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Macabei 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (ron)", () => {
		const samples = [
			"4 Macabei 1:1",
			"4. Macabei 1:1",
			"IV Macabei 1:1",
			"IV. Macabei 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (ron)", () => {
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
describe("Parser helper should handle chapters (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (ron)", () => {
		assert.equal(p.parse("Titus 1:1, capitolele 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 capitolele 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, capitolul 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 capitolul 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, cap. 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 cap. 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, cap 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 cap 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (ron)", () => {
		assert.equal(p.parse("Exod 1:1 versetul 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm versetul 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 versetele 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm versetele 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 versete 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm versete 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 vers. 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm vers. 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 vers 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm vers 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 vs. 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm vs. 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (ron)", () => {
		assert.equal(p.parse("Exod 1:1 şi 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 şi 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 cf. 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 cf. 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 cf 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 cf 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 cp. 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 cp. 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 cp 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 cp 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (ron)", () => {
		assert.equal(p.parse("Ps 3 titlu, 4:2, 5:titlu").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (ron)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (ron)", () => {
		assert.deepEqual(p.parse("Lev 1 (NTLR)").osis_and_translations(), [["Lev.1","NTLR"]]);
	});
});
describe("Parser helper should handle book ranges (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ron)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ioan - 3 Ioan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ioan – 3 Ioan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ioan — 3 Ioan").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (ron)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (ron)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
