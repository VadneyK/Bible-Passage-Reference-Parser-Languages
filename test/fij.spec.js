import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/fij.js";

describe("Localized book Gen (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (fij)", () => {
		assert.equal(p.parse("Nai Vakatekivu 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Vakatekivu 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Vteki 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (fij)", () => {
		const samples = [
			"Nai Vakatekivu 1:1",
			"Vakatekivu 1:1",
			"Vteki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (fij)", () => {
		assert.equal(p.parse("Na Lako Yani 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Lako Yani 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Lako 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (fij)", () => {
		const samples = [
			"Na Lako Yani 1:1",
			"Lako Yani 1:1",
			"Lako 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (fij)", () => {
		assert.equal(p.parse("O Bele Kei Na Drakoni Daukata 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("3. Tn 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("3. O Bele Kei Na Drakoni Daukata 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (fij)", () => {
		const samples = [
			"O Bele Kei Na Drakoni Daukata 1:1",
			"3. Tn 1:1",
			"3. O Bele Kei Na Drakoni Daukata 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (fij)", () => {
		assert.equal(p.parse("Na Vunau Ni Soro 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Vunau ni Soro 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Vsoro 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (fij)", () => {
		const samples = [
			"Na Vunau Ni Soro 1:1",
			"Vunau ni Soro 1:1",
			"Vsoro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (fij)", () => {
		assert.equal(p.parse("Na Tiko Voli Mai Na Lekutu 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Tiko Voli mai na Lekutu 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Na Tiko Mai Na Lekutu 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Tiko mai na Lekutu 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Tiko 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (fij)", () => {
		const samples = [
			"Na Tiko Voli Mai Na Lekutu 1:1",
			"Tiko Voli mai na Lekutu 1:1",
			"Na Tiko Mai Na Lekutu 1:1",
			"Tiko mai na Lekutu 1:1",
			"Tiko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (fij)", () => {
		assert.equal(p.parse("Siraki 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sr 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (fij)", () => {
		const samples = [
			"Siraki 1:1",
			"Sr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (fij)", () => {
		assert.equal(p.parse("Yalomatua 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Ym 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (fij)", () => {
		const samples = [
			"Yalomatua 1:1",
			"Ym 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (fij)", () => {
		assert.equal(p.parse("A Lele I Jeremaia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lele i Jeremaia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lele 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (fij)", () => {
		const samples = [
			"A Lele I Jeremaia 1:1",
			"Lele i Jeremaia 1:1",
			"Lele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (fij)", () => {
		assert.equal(p.parse("Nai Vakatakila I Joni 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ai Vakatakila 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Vakatakila 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Vtaki 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (fij)", () => {
		const samples = [
			"Nai Vakatakila I Joni 1:1",
			"Ai Vakatakila 1:1",
			"Vakatakila 1:1",
			"Vtaki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (fij)", () => {
		assert.equal(p.parse("Nai Vakarua 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Vakarua 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Vrua 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (fij)", () => {
		const samples = [
			"Nai Vakarua 1:1",
			"Vakarua 1:1",
			"Vrua 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (fij)", () => {
		assert.equal(p.parse("Ai Vola Kei Josua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josua 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (fij)", () => {
		const samples = [
			"Ai Vola Kei Josua 1:1",
			"Josua 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (fij)", () => {
		assert.equal(p.parse("A Kedrai Vola Na Dauveilewai 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Na Dauveilewai 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Dauveilewai 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Dvei 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (fij)", () => {
		const samples = [
			"A Kedrai Vola Na Dauveilewai 1:1",
			"Na Dauveilewai 1:1",
			"Dauveilewai 1:1",
			"Dvei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (fij)", () => {
		assert.equal(p.parse("Ai Vola Kei Ruci 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruci 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (fij)", () => {
		const samples = [
			"Ai Vola Kei Ruci 1:1",
			"Ruci 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (fij)", () => {
		assert.equal(p.parse("Ai Vola I Isaia, na Parofita 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Aisea 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (fij)", () => {
		const samples = [
			"Ai Vola I Isaia, na Parofita 1:1",
			"Aisea 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (fij)", () => {
		assert.equal(p.parse("1 Samuela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Ai I Vola I Simueli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Samu 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (fij)", () => {
		const samples = [
			"1 Samuela 1:1",
			"1. Samuela 1:1",
			"I. Samuela 1:1",
			"Ai I Vola I Simueli 1:1",
			"1Samu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (fij)", () => {
		assert.equal(p.parse("2 Ai Ni Vola I Samueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Ai Ni Vola I Samueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Ai Ni Vola I Samueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Samu 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (fij)", () => {
		const samples = [
			"2 Ai Ni Vola I Samueli 1:1",
			"2 Samuela 1:1",
			"2. Ai Ni Vola I Samueli 1:1",
			"2. Samuela 1:1",
			"II. Ai Ni Vola I Samueli 1:1",
			"II. Samuela 1:1",
			"2Samu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (fij)", () => {
		assert.equal(p.parse("1 A Kedrai Vola Na Tui 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Tui 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. A Kedrai Vola Na Tui 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Tui 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. A Kedrai Vola Na Tui 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Tui 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Tui 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (fij)", () => {
		const samples = [
			"1 A Kedrai Vola Na Tui 1:1",
			"1 Tui 1:1",
			"1. A Kedrai Vola Na Tui 1:1",
			"1. Tui 1:1",
			"I. A Kedrai Vola Na Tui 1:1",
			"I. Tui 1:1",
			"1Tui 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (fij)", () => {
		assert.equal(p.parse("2 Ai Kedrai Vola Na Tui 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Tui 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Ai Kedrai Vola Na Tui 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Tui 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Ai Kedrai Vola Na Tui 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Tui 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Tui 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (fij)", () => {
		const samples = [
			"2 Ai Kedrai Vola Na Tui 1:1",
			"2 Tui 1:1",
			"2. Ai Kedrai Vola Na Tui 1:1",
			"2. Tui 1:1",
			"II. Ai Kedrai Vola Na Tui 1:1",
			"II. Tui 1:1",
			"2Tui 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (fij)", () => {
		assert.equal(p.parse("1 A Veika Sa Caka E Na Veigauna 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Veigauna 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. A Veika Sa Caka E Na Veigauna 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Veigauna 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. A Veika Sa Caka E Na Veigauna 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Veigauna 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Vei 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (fij)", () => {
		const samples = [
			"1 A Veika Sa Caka E Na Veigauna 1:1",
			"1 Veigauna 1:1",
			"1. A Veika Sa Caka E Na Veigauna 1:1",
			"1. Veigauna 1:1",
			"I. A Veika Sa Caka E Na Veigauna 1:1",
			"I. Veigauna 1:1",
			"1Vei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (fij)", () => {
		assert.equal(p.parse("2 A Veika Sa Caka E Na Veigauna 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Veigauna 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. A Veika Sa Caka E Na Veigauna 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Veigauna 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. A Veika Sa Caka E Na Veigauna 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Veigauna 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Vei 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (fij)", () => {
		const samples = [
			"2 A Veika Sa Caka E Na Veigauna 1:1",
			"2 Veigauna 1:1",
			"2. A Veika Sa Caka E Na Veigauna 1:1",
			"2. Veigauna 1:1",
			"II. A Veika Sa Caka E Na Veigauna 1:1",
			"II. Veigauna 1:1",
			"2Vei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (fij)", () => {
		assert.equal(p.parse("Ai Vola I Esira 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esera 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (fij)", () => {
		const samples = [
			"Ai Vola I Esira 1:1",
			"Esera 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (fij)", () => {
		assert.equal(p.parse("Ai Vola I Niemiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Niemaia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nie 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (fij)", () => {
		const samples = [
			"Ai Vola I Niemiya 1:1",
			"Niemaia 1:1",
			"Nie 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (fij)", () => {
		assert.equal(p.parse("Ai Vola Kei Jope 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jope 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (fij)", () => {
		const samples = [
			"Ai Vola Kei Jope 1:1",
			"Jope 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (fij)", () => {
		assert.equal(p.parse("Na Masu I Asaria 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("1. Tn 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (fij)", () => {
		const samples = [
			"Na Masu I Asaria 1:1",
			"1. Tn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (fij)", () => {
		assert.equal(p.parse("Ai Vola Vakaibalebale 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Na Vosa Vakaibalebale 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Vosa Vakaibalebale 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Vosavakaibalebale 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Vbale 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (fij)", () => {
		const samples = [
			"Ai Vola Vakaibalebale 1:1",
			"Na Vosa Vakaibalebale 1:1",
			"Vosa Vakaibalebale 1:1",
			"Vosavakaibalebale 1:1",
			"Vbale 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (fij)", () => {
		assert.equal(p.parse("A Nonai Vola Na Dauvunau 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Na Dauvunau 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Dauvunau 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Dvu 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (fij)", () => {
		const samples = [
			"A Nonai Vola Na Dauvunau 1:1",
			"Na Dauvunau 1:1",
			"Dauvunau 1:1",
			"Dvu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (fij)", () => {
		assert.equal(p.parse("Na Nodratou Sere Na Tolu Na Cauravou 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (fij)", () => {
		const samples = [
			"Na Nodratou Sere Na Tolu Na Cauravou 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (fij)", () => {
		assert.equal(p.parse("Na Sere I Solomoni 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("A Meke I Solomoni 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Sere i Solomoni 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Sere 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (fij)", () => {
		const samples = [
			"Na Sere I Solomoni 1:1",
			"A Meke I Solomoni 1:1",
			"Sere i Solomoni 1:1",
			"Sere 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (fij)", () => {
		assert.equal(p.parse("Na Same 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Meke 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Same 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (fij)", () => {
		const samples = [
			"Na Same 1:1",
			"Meke 1:1",
			"Same 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (fij)", () => {
		assert.equal(p.parse("Ai Vola I Jeremaia Na Parofita 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremaia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jere 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (fij)", () => {
		const samples = [
			"Ai Vola I Jeremaia Na Parofita 1:1",
			"Jeremaia 1:1",
			"Jere 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (fij)", () => {
		assert.equal(p.parse("Ai Vola I Isirieli Na Parofita 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Isikeli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Isi 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (fij)", () => {
		const samples = [
			"Ai Vola I Isirieli Na Parofita 1:1",
			"Isikeli 1:1",
			"Isi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (fij)", () => {
		assert.equal(p.parse("Ai Vola I Tanieli Na Parofita 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Taniela 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Tani 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (fij)", () => {
		const samples = [
			"Ai Vola I Tanieli Na Parofita 1:1",
			"Taniela 1:1",
			"Tani 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (fij)", () => {
		assert.equal(p.parse("Ai Vola I Osea Na Parofita 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Osea 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (fij)", () => {
		const samples = [
			"Ai Vola I Osea Na Parofita 1:1",
			"Osea 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (fij)", () => {
		assert.equal(p.parse("Ai Vola I Joeli Na Parofita 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joeli 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (fij)", () => {
		const samples = [
			"Ai Vola I Joeli Na Parofita 1:1",
			"Joeli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (fij)", () => {
		assert.equal(p.parse("Ai Vola I Amosi Na Parofita 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Emosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Emo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (fij)", () => {
		const samples = [
			"Ai Vola I Amosi Na Parofita 1:1",
			"Emosi 1:1",
			"Emo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (fij)", () => {
		assert.equal(p.parse("Ai Vola I Opatiya Na Parofita. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ai Vola I Opatiya Na Parofita 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Opetaia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ope 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (fij)", () => {
		const samples = [
			"Ai Vola I Opatiya Na Parofita. 1:1",
			"Ai Vola I Opatiya Na Parofita 1:1",
			"Opetaia 1:1",
			"Ope 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (fij)", () => {
		assert.equal(p.parse("Ai Vola I Jona Na Parofita 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (fij)", () => {
		const samples = [
			"Ai Vola I Jona Na Parofita 1:1",
			"Jona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (fij)", () => {
		assert.equal(p.parse("Ai Vola I Maika Na Parofita 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Maika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (fij)", () => {
		const samples = [
			"Ai Vola I Maika Na Parofita 1:1",
			"Maika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (fij)", () => {
		assert.equal(p.parse("Ai Vola I Neumi Na Parofita. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Ai Vola I Neumi Na Parofita 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Neumi 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (fij)", () => {
		const samples = [
			"Ai Vola I Neumi Na Parofita. 1:1",
			"Ai Vola I Neumi Na Parofita 1:1",
			"Neumi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (fij)", () => {
		assert.equal(p.parse("Ai Vola I Epakuki Na Parofita 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Apakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Apa 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (fij)", () => {
		const samples = [
			"Ai Vola I Epakuki Na Parofita 1:1",
			"Apakuki 1:1",
			"Apa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (fij)", () => {
		assert.equal(p.parse("Ai Vola I Sifaniya Na Parofita 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sefanaia 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sefa 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (fij)", () => {
		const samples = [
			"Ai Vola I Sifaniya Na Parofita 1:1",
			"Sefanaia 1:1",
			"Sefa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (fij)", () => {
		assert.equal(p.parse("Ai Vola I Akei Na Parofita 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Akeai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ake 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (fij)", () => {
		const samples = [
			"Ai Vola I Akei Na Parofita 1:1",
			"Akeai 1:1",
			"Ake 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (fij)", () => {
		assert.equal(p.parse("Ai Vola I Sikariya Na Parofita 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sakaraia 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Saka 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (fij)", () => {
		const samples = [
			"Ai Vola I Sikariya Na Parofita 1:1",
			"Sakaraia 1:1",
			"Saka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (fij)", () => {
		assert.equal(p.parse("Ai Vola I Malakai Na Parofita 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malakai 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mala 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (fij)", () => {
		const samples = [
			"Ai Vola I Malakai Na Parofita 1:1",
			"Malakai 1:1",
			"Mala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (fij)", () => {
		assert.equal(p.parse("Maciu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (fij)", () => {
		const samples = [
			"Maciu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (fij)", () => {
		assert.equal(p.parse("Marika 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mari 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (fij)", () => {
		const samples = [
			"Marika 1:1",
			"Mari 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (fij)", () => {
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (fij)", () => {
		const samples = [
			"Luke 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (fij)", () => {
		assert.equal(p.parse("1Joni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ai Vola I Joni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Joni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ai Vola I Joni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Ai Vola I Joni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Joni 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (fij)", () => {
		const samples = [
			"1Joni 1:1",
			"1 Ai Vola I Joni 1:1",
			"1 Joni 1:1",
			"1. Ai Vola I Joni 1:1",
			"1. Joni 1:1",
			"I. Ai Vola I Joni 1:1",
			"I. Joni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (fij)", () => {
		assert.equal(p.parse("2Joni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ai Vola I Joni. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Joni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ai Vola I Joni. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Ai Vola I Joni. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Joni 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (fij)", () => {
		const samples = [
			"2Joni 1:1",
			"2 Ai Vola I Joni. 1:1",
			"2 Joni 1:1",
			"2. Ai Vola I Joni. 1:1",
			"2. Joni 1:1",
			"II. Ai Vola I Joni. 1:1",
			"II. Joni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (fij)", () => {
		assert.equal(p.parse("III. Ai Vola I Joni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Joni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Joni 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (fij)", () => {
		const samples = [
			"III. Ai Vola I Joni 1:1",
			"3 Joni 1:1",
			"3Joni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (fij)", () => {
		assert.equal(p.parse("Joni 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (fij)", () => {
		const samples = [
			"Joni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (fij)", () => {
		assert.equal(p.parse("A Cakacaka 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Cakacaka 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Caka 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (fij)", () => {
		const samples = [
			"A Cakacaka 1:1",
			"Cakacaka 1:1",
			"Caka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (fij)", () => {
		assert.equal(p.parse("Vei Ira Na Kai Roma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (fij)", () => {
		const samples = [
			"Vei Ira Na Kai Roma 1:1",
			"Roma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (fij)", () => {
		assert.equal(p.parse("1 Vei Ira Na Kai Korinica 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinica 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Vei Ira Na Kai Korinica 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinica 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Vei Ira Na Kai Korinica 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korinica 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kori 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (fij)", () => {
		const samples = [
			"1 Vei Ira Na Kai Korinica 1:1",
			"1 Korinica 1:1",
			"1. Vei Ira Na Kai Korinica 1:1",
			"1. Korinica 1:1",
			"I. Vei Ira Na Kai Korinica 1:1",
			"I. Korinica 1:1",
			"1Kori 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (fij)", () => {
		assert.equal(p.parse("2 Vei Ira Na Kai Korinica 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinica 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Vei Ira Na Kai Korinica 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinica 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Vei Ira Na Kai Korinica 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korinica 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kori 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (fij)", () => {
		const samples = [
			"2 Vei Ira Na Kai Korinica 1:1",
			"2 Korinica 1:1",
			"2. Vei Ira Na Kai Korinica 1:1",
			"2. Korinica 1:1",
			"II. Vei Ira Na Kai Korinica 1:1",
			"II. Korinica 1:1",
			"2Kori 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (fij)", () => {
		assert.equal(p.parse("Vei Ira Na Kai Kolosa 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosa 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolo 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (fij)", () => {
		const samples = [
			"Vei Ira Na Kai Kolosa 1:1",
			"Kolosa 1:1",
			"Kolo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (fij)", () => {
		assert.equal(p.parse("Vei Ira Na Kai Kalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kala 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (fij)", () => {
		const samples = [
			"Vei Ira Na Kai Kalatia 1:1",
			"Kalatia 1:1",
			"Kala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (fij)", () => {
		assert.equal(p.parse("Vei Ira Na Kai Efeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (fij)", () => {
		const samples = [
			"Vei Ira Na Kai Efeso 1:1",
			"Efeso 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (fij)", () => {
		assert.equal(p.parse("Vei Ira Na Kai Filipai 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipai 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fpai 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (fij)", () => {
		const samples = [
			"Vei Ira Na Kai Filipai 1:1",
			"Filipai 1:1",
			"Fpai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (fij)", () => {
		assert.equal(p.parse("1 Vei Ira Na Kai Cesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Cesalonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Vei Ira Na Kai Cesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Cesalonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Vei Ira Na Kai Cesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Cesalonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Cesa 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (fij)", () => {
		const samples = [
			"1 Vei Ira Na Kai Cesalonika 1:1",
			"1 Cesalonaika 1:1",
			"1. Vei Ira Na Kai Cesalonika 1:1",
			"1. Cesalonaika 1:1",
			"I. Vei Ira Na Kai Cesalonika 1:1",
			"I. Cesalonaika 1:1",
			"1Cesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (fij)", () => {
		assert.equal(p.parse("2 Vei Ira Na Kai Cesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Cesalonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Vei Ira Na Kai Cesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Cesalonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Vei Ira Na Kai Cesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Cesalonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Cesa 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (fij)", () => {
		const samples = [
			"2 Vei Ira Na Kai Cesalonika 1:1",
			"2 Cesalonaika 1:1",
			"2. Vei Ira Na Kai Cesalonika 1:1",
			"2. Cesalonaika 1:1",
			"II. Vei Ira Na Kai Cesalonika 1:1",
			"II. Cesalonaika 1:1",
			"2Cesa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (fij)", () => {
		assert.equal(p.parse("1 Timoci 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoci 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoci 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Timo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (fij)", () => {
		const samples = [
			"1 Timoci 1:1",
			"1. Timoci 1:1",
			"I. Timoci 1:1",
			"1Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (fij)", () => {
		assert.equal(p.parse("2 Timoci 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoci 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoci 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Timo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (fij)", () => {
		const samples = [
			"2 Timoci 1:1",
			"2. Timoci 1:1",
			"II. Timoci 1:1",
			"2Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (fij)", () => {
		assert.equal(p.parse("Vei Taito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Taito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (fij)", () => {
		const samples = [
			"Vei Taito 1:1",
			"Taito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (fij)", () => {
		assert.equal(p.parse("Vei Filimoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filimoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fmoni 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (fij)", () => {
		const samples = [
			"Vei Filimoni 1:1",
			"Filimoni 1:1",
			"Fmoni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (fij)", () => {
		assert.equal(p.parse("Vei Ira Na Iperiu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Iperiu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ipe 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (fij)", () => {
		const samples = [
			"Vei Ira Na Iperiu 1:1",
			"Iperiu 1:1",
			"Ipe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (fij)", () => {
		assert.equal(p.parse("Ai Vola I Jemesi 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jemesa 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jeme 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (fij)", () => {
		const samples = [
			"Ai Vola I Jemesi 1:1",
			"Jemesa 1:1",
			"Jeme 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (fij)", () => {
		assert.equal(p.parse("1 Ai Vola I Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Ai Vola I Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Ai Vola I Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pita 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (fij)", () => {
		const samples = [
			"1 Ai Vola I Petero 1:1",
			"1 Pita 1:1",
			"1. Ai Vola I Petero 1:1",
			"1. Pita 1:1",
			"I. Ai Vola I Petero 1:1",
			"I. Pita 1:1",
			"1Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (fij)", () => {
		assert.equal(p.parse("2 Ai Vola I Petero. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Ai Vola I Petero. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Ai Vola I Petero. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pita 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (fij)", () => {
		const samples = [
			"2 Ai Vola I Petero. 1:1",
			"2 Pita 1:1",
			"2. Ai Vola I Petero. 1:1",
			"2. Pita 1:1",
			"II. Ai Vola I Petero. 1:1",
			"II. Pita 1:1",
			"2Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (fij)", () => {
		assert.equal(p.parse("Ai Vola I Juta 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Juta 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (fij)", () => {
		const samples = [
			"Ai Vola I Juta 1:1",
			"Juta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (fij)", () => {
		assert.equal(p.parse("Tobita 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tb 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (fij)", () => {
		const samples = [
			"Tobita 1:1",
			"Tb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (fij)", () => {
		assert.equal(p.parse("Udite 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Ud 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (fij)", () => {
		const samples = [
			"Udite 1:1",
			"Ud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (fij)", () => {
		assert.equal(p.parse("Baruki 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Br 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (fij)", () => {
		const samples = [
			"Baruki 1:1",
			"Br 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (fij)", () => {
		assert.equal(p.parse("Na Ivola I Susana 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("2. Tn 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("2. Na Ivola I Susana 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (fij)", () => {
		const samples = [
			"Na Ivola I Susana 1:1",
			"2. Tn 1:1",
			"2. Na Ivola I Susana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (fij)", () => {
		assert.equal(p.parse("1 Makabe 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makabe 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Makabe 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1M 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (fij)", () => {
		const samples = [
			"1 Makabe 1:1",
			"1. Makabe 1:1",
			"I. Makabe 1:1",
			"1M 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (fij)", () => {
		assert.equal(p.parse("2 Makabe 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makabe 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Makabe 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2M 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (fij)", () => {
		const samples = [
			"2 Makabe 1:1",
			"2. Makabe 1:1",
			"II. Makabe 1:1",
			"2M 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (fij)", () => {
		assert.equal(p.parse("Gk Esiteri 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Gk Est 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (fij)", () => {
		const samples = [
			"Gk Esiteri 1:1",
			"Gk Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (fij)", () => {
		assert.equal(p.parse("Ai Vola Kei Esiteri 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esiteri 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esi 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (fij)", () => {
		const samples = [
			"Ai Vola Kei Esiteri 1:1",
			"Esiteri 1:1",
			"Esi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (fij)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (fij)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Joni - III. Ai Vola I Joni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Joni – III. Ai Vola I Joni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Joni — III. Ai Vola I Joni").osis(), "1John.1-3John.1");
	});
});
