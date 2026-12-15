import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/hun.js";

describe("Localized book Gen (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (hun)", () => {
		assert.equal(p.parse("Első Mózes 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Első. Mózes 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Mózes 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1. Mózes 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I Mózes 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("I. Mózes 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Teremtés 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mózes I 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Móz 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("1 Mz 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ter 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mózes első könyve 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (hun)", () => {
		const samples = [
			"Első Mózes 1:1",
			"Első. Mózes 1:1",
			"1 Mózes 1:1",
			"1. Mózes 1:1",
			"I Mózes 1:1",
			"I. Mózes 1:1",
			"Teremtés 1:1",
			"Mózes I 1:1",
			"1 Móz 1:1",
			"1 Mz 1:1",
			"Gen 1:1",
			"Ter 1:1",
			"Mózes első könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (hun)", () => {
		assert.equal(p.parse("Második Mózes 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Második. Mózes 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Mózes 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2. Mózes 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II Mózes 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("II. Mózes 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kivonulás 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Mózes II 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Móz 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("2 Mz 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kiv 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Mózes második könyve 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (hun)", () => {
		const samples = [
			"Második Mózes 1:1",
			"Második. Mózes 1:1",
			"2 Mózes 1:1",
			"2. Mózes 1:1",
			"II Mózes 1:1",
			"II. Mózes 1:1",
			"Kivonulás 1:1",
			"Mózes II 1:1",
			"2 Móz 1:1",
			"2 Mz 1:1",
			"Exod 1:1",
			"Kiv 1:1",
			"Mózes második könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (hun)", () => {
		assert.equal(p.parse("Harmadik Mózes 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Harmadik. Mózes 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Mózes 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3. Mózes 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III Mózes 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("III. Mózes 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Mózes III 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Leviták 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Móz 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Mz 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Mózes harmadik könyve 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (hun)", () => {
		const samples = [
			"Harmadik Mózes 1:1",
			"Harmadik. Mózes 1:1",
			"3 Mózes 1:1",
			"3. Mózes 1:1",
			"III Mózes 1:1",
			"III. Mózes 1:1",
			"Mózes III 1:1",
			"Leviták 1:1",
			"3 Móz 1:1",
			"3 Mz 1:1",
			"Lev 1:1",
			"Mózes harmadik könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (hun)", () => {
		assert.equal(p.parse("4 Mózes 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4. Mózes 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV Mózes 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("IV. Mózes 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Mózes IV 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Számok 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Móz 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("4 Mz 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Szám 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Mózes negyedik könyve 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (hun)", () => {
		const samples = [
			"4 Mózes 1:1",
			"4. Mózes 1:1",
			"IV Mózes 1:1",
			"IV. Mózes 1:1",
			"Mózes IV 1:1",
			"Számok 1:1",
			"4 Móz 1:1",
			"4 Mz 1:1",
			"Szám 1:1",
			"Num 1:1",
			"Mózes negyedik könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (hun)", () => {
		assert.equal(p.parse("Baál és a sárkány 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bél és a sárkány 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bél 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (hun)", () => {
		const samples = [
			"Baál és a sárkány 1:1",
			"Bél és a sárkány 1:1",
			"Bel 1:1",
			"Bél 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (hun)", () => {
		assert.equal(p.parse("Salamon bölcsessége 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Bölcsesség 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Bölcs 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (hun)", () => {
		const samples = [
			"Salamon bölcsessége 1:1",
			"Bölcsesség 1:1",
			"Bölcs 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (hun)", () => {
		assert.equal(p.parse("Jeremiás siralmai 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Jeremiás sir 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Siralmak 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Siralm 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Siral 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (hun)", () => {
		const samples = [
			"Jeremiás siralmai 1:1",
			"Jeremiás sir 1:1",
			"Siralmak 1:1",
			"Siralm 1:1",
			"Siral 1:1",
			"Lam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (hun)", () => {
		assert.equal(p.parse("Sirák bölcsessége 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Ecclesiasticus 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sirák fia 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (hun)", () => {
		const samples = [
			"Sirák bölcsessége 1:1",
			"Ecclesiasticus 1:1",
			"Sirák fia 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (hun)", () => {
		assert.equal(p.parse("Jeremiás levele 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (hun)", () => {
		const samples = [
			"Jeremiás levele 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (hun)", () => {
		assert.equal(p.parse("János jelenései 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apokalipszis 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Jelenések 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Jel 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("A jelenések könyve 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Jelenések könyve 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (hun)", () => {
		const samples = [
			"János jelenései 1:1",
			"Apokalipszis 1:1",
			"Jelenések 1:1",
			"Jel 1:1",
			"Rev 1:1",
			"A jelenések könyve 1:1",
			"Jelenések könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (hun)", () => {
		assert.equal(p.parse("Manassé imádsága 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Manassze imája 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (hun)", () => {
		const samples = [
			"Manassé imádsága 1:1",
			"Manassze imája 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (hun)", () => {
		assert.equal(p.parse("Második törvénykönyv 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Mózes ötödik könyve 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Mózes 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Mózes V 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Móz 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("MTörv 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Mz 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (hun)", () => {
		const samples = [
			"Második törvénykönyv 1:1",
			"Mózes ötödik könyve 1:1",
			"5 Mózes 1:1",
			"Mózes V 1:1",
			"5 Móz 1:1",
			"MTörv 1:1",
			"5 Mz 1:1",
			"Deut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (hun)", () => {
		assert.equal(p.parse("Józsué 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Józs 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Józsué könyve 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (hun)", () => {
		const samples = [
			"Józsué 1:1",
			"Josh 1:1",
			"Józs 1:1",
			"Józsué könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (hun)", () => {
		assert.equal(p.parse("Bírák 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Bír 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("A bírák könyve 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (hun)", () => {
		const samples = [
			"Bírák 1:1",
			"Judg 1:1",
			"Bír 1:1",
			"A bírák könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (hun)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth könyve 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (hun)", () => {
		const samples = [
			"Ruth 1:1",
			"Rut 1:1",
			"Ruth könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (hun)", () => {
		assert.equal(p.parse("Első Ezdrás 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Első. Ezdrás 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Ezdrás 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Ezdrás 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Ezdrás 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Ezdrás 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Ezdrás I 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1 Ezd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Első Ezd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Első. Ezd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1. Ezd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I Ezd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("I. Ezd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (hun)", () => {
		const samples = [
			"Első Ezdrás 1:1",
			"Első. Ezdrás 1:1",
			"1 Ezdrás 1:1",
			"1. Ezdrás 1:1",
			"I Ezdrás 1:1",
			"I. Ezdrás 1:1",
			"Ezdrás I 1:1",
			"1 Ezd 1:1",
			"1Esd 1:1",
			"Első Ezd 1:1",
			"Első. Ezd 1:1",
			"1. Ezd 1:1",
			"I Ezd 1:1",
			"I. Ezd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (hun)", () => {
		assert.equal(p.parse("Második Ezdrás 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Második. Ezdrás 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Ezdrás 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Ezdrás 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Ezdrás 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Ezdrás 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Ezdrás II 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2 Ezd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Második Ezd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Második. Ezd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2. Ezd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II Ezd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("II. Ezd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (hun)", () => {
		const samples = [
			"Második Ezdrás 1:1",
			"Második. Ezdrás 1:1",
			"2 Ezdrás 1:1",
			"2. Ezdrás 1:1",
			"II Ezdrás 1:1",
			"II. Ezdrás 1:1",
			"Ezdrás II 1:1",
			"2 Ezd 1:1",
			"2Esd 1:1",
			"Második Ezd 1:1",
			"Második. Ezd 1:1",
			"2. Ezd 1:1",
			"II Ezd 1:1",
			"II. Ezd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (hun)", () => {
		assert.equal(p.parse("Ezd 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezsdrás 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezsd 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezsdrás könyve 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (hun)", () => {
		const samples = [
			"Ezd 1:1",
			"Ezsdrás 1:1",
			"Ezra 1:1",
			"Ezsd 1:1",
			"Ezsdrás könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (hun)", () => {
		assert.equal(p.parse("Ézsaiás 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Izajás 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ésaiás 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ézs 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Iz 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ézsaiás próféta könyve 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (hun)", () => {
		const samples = [
			"Ézsaiás 1:1",
			"Izajás 1:1",
			"Ésaiás 1:1",
			"Isa 1:1",
			"Ézs 1:1",
			"Iz 1:1",
			"Ézsaiás próféta könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (hun)", () => {
		assert.equal(p.parse("Első Sámuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Első Sám 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Első. Sámuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Első. Sám 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sámuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sám 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sámuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sám 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sámuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sám 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sámuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sám 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Sámuel I 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Sámuel első könyve 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (hun)", () => {
		const samples = [
			"Első Sámuel 1:1",
			"Első Sám 1:1",
			"Első. Sámuel 1:1",
			"Első. Sám 1:1",
			"1 Sámuel 1:1",
			"1 Sám 1:1",
			"1. Sámuel 1:1",
			"1. Sám 1:1",
			"I Sámuel 1:1",
			"I Sám 1:1",
			"I. Sámuel 1:1",
			"I. Sám 1:1",
			"Sámuel I 1:1",
			"1Sam 1:1",
			"Sámuel első könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (hun)", () => {
		assert.equal(p.parse("Második Sámuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Második Sám 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Második. Sámuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Második. Sám 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sámuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sám 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sámuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sám 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sámuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sám 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sámuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sám 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Sámuel II 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Sámuel második könyve 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (hun)", () => {
		const samples = [
			"Második Sámuel 1:1",
			"Második Sám 1:1",
			"Második. Sámuel 1:1",
			"Második. Sám 1:1",
			"2 Sámuel 1:1",
			"2 Sám 1:1",
			"2. Sámuel 1:1",
			"2. Sám 1:1",
			"II Sámuel 1:1",
			"II Sám 1:1",
			"II. Sámuel 1:1",
			"II. Sám 1:1",
			"Sámuel II 1:1",
			"2Sam 1:1",
			"Sámuel második könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (hun)", () => {
		assert.equal(p.parse("Első Királyok 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Első Kir 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Első. Királyok 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Első. Kir 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Királyok 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kir 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Királyok 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kir 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Királyok 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Kir 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Királyok 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Kir 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Királyok I 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("A királyok első könyve 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (hun)", () => {
		const samples = [
			"Első Királyok 1:1",
			"Első Kir 1:1",
			"Első. Királyok 1:1",
			"Első. Kir 1:1",
			"1 Királyok 1:1",
			"1 Kir 1:1",
			"1. Királyok 1:1",
			"1. Kir 1:1",
			"I Királyok 1:1",
			"I Kir 1:1",
			"I. Királyok 1:1",
			"I. Kir 1:1",
			"Királyok I 1:1",
			"1Kgs 1:1",
			"A királyok első könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (hun)", () => {
		assert.equal(p.parse("Második Királyok 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Második Kir 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Második. Királyok 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Második. Kir 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Királyok 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kir 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Királyok 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kir 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Királyok 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Kir 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Királyok 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Kir 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Királyok II 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("A királyok második könyve 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (hun)", () => {
		const samples = [
			"Második Királyok 1:1",
			"Második Kir 1:1",
			"Második. Királyok 1:1",
			"Második. Kir 1:1",
			"2 Királyok 1:1",
			"2 Kir 1:1",
			"2. Királyok 1:1",
			"2. Kir 1:1",
			"II Királyok 1:1",
			"II Kir 1:1",
			"II. Királyok 1:1",
			"II. Kir 1:1",
			"Királyok II 1:1",
			"2Kgs 1:1",
			"A királyok második könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (hun)", () => {
		assert.equal(p.parse("Első Krónika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Első Krón 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Első. Krónika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Első. Krón 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Krónika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Krón 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Krónika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Krón 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Krónika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Krón 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Krónika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Krón 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Krónikák I 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("A krónikák első könyve 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Krónikák 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (hun)", () => {
		const samples = [
			"Első Krónika 1:1",
			"Első Krón 1:1",
			"Első. Krónika 1:1",
			"Első. Krón 1:1",
			"1 Krónika 1:1",
			"1 Krón 1:1",
			"1. Krónika 1:1",
			"1. Krón 1:1",
			"I Krónika 1:1",
			"I Krón 1:1",
			"I. Krónika 1:1",
			"I. Krón 1:1",
			"Krónikák I 1:1",
			"1Chr 1:1",
			"A krónikák első könyve 1:1",
			"1Krónikák 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (hun)", () => {
		assert.equal(p.parse("Második Krónika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Második Krón 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Második. Krónika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Második. Krón 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Krónika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Krón 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Krónika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Krón 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Krónika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Krón 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Krónika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Krón 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Krónikák II 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("A krónikák második könyve 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Krónikák 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (hun)", () => {
		const samples = [
			"Második Krónika 1:1",
			"Második Krón 1:1",
			"Második. Krónika 1:1",
			"Második. Krón 1:1",
			"2 Krónika 1:1",
			"2 Krón 1:1",
			"2. Krónika 1:1",
			"2. Krón 1:1",
			"II Krónika 1:1",
			"II Krón 1:1",
			"II. Krónika 1:1",
			"II. Krón 1:1",
			"Krónikák II 1:1",
			"2Chr 1:1",
			"A krónikák második könyve 1:1",
			"2Krónikák 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (hun)", () => {
		assert.equal(p.parse("Nehemiás 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehémiás 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehémiás könyve 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (hun)", () => {
		const samples = [
			"Nehemiás 1:1",
			"Neh 1:1",
			"Nehémiás 1:1",
			"Nehémiás könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (hun)", () => {
		assert.equal(p.parse("Eszter könyvének kiegészítése 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (hun)", () => {
		const samples = [
			"Eszter könyvének kiegészítése 1:1",
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (hun)", () => {
		assert.equal(p.parse("Eszter 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Eszt 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Eszter könyve 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (hun)", () => {
		const samples = [
			"Eszter 1:1",
			"Esth 1:1",
			"Eszt 1:1",
			"Eszter könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (hun)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jób 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jób könyve 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (hun)", () => {
		const samples = [
			"Job 1:1",
			"Jób 1:1",
			"Jób könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (hun)", () => {
		assert.equal(p.parse("Zsoltár 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Zsoltárok 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Zsolt 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (hun)", () => {
		const samples = [
			"Zsoltár 1:1",
			"Zsoltárok 1:1",
			"Zsolt 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (hun)", () => {
		assert.equal(p.parse("Azáriás imádsága 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Azáriás imája 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (hun)", () => {
		const samples = [
			"Azáriás imádsága 1:1",
			"Azáriás imája 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (hun)", () => {
		assert.equal(p.parse("Példabeszédek 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Péld 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("A példabeszédek könyve 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (hun)", () => {
		const samples = [
			"Példabeszédek 1:1",
			"Prov 1:1",
			"Péld 1:1",
			"A példabeszédek könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (hun)", () => {
		assert.equal(p.parse("Prédikátor 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Préd 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("A prédikátor könyve 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (hun)", () => {
		const samples = [
			"Prédikátor 1:1",
			"Eccl 1:1",
			"Préd 1:1",
			"A prédikátor könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (hun)", () => {
		assert.equal(p.parse("Három fiatalember éneke 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (hun)", () => {
		const samples = [
			"Három fiatalember éneke 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (hun)", () => {
		assert.equal(p.parse("Salamon éneke 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Énekek éneke 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Én 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Énekek 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (hun)", () => {
		const samples = [
			"Salamon éneke 1:1",
			"Énekek éneke 1:1",
			"Song 1:1",
			"Én 1:1",
			"Énekek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (hun)", () => {
		assert.equal(p.parse("Jeremiás 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremiás próféta könyve 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (hun)", () => {
		const samples = [
			"Jeremiás 1:1",
			"Jer 1:1",
			"Jeremiás próféta könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (hun)", () => {
		assert.equal(p.parse("Ezékiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezékiel próféta könyve 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (hun)", () => {
		const samples = [
			"Ezékiel 1:1",
			"Ezek 1:1",
			"Ez 1:1",
			"Ezékiel próféta könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (hun)", () => {
		assert.equal(p.parse("Dániel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dán 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dániel próféta könyve 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (hun)", () => {
		const samples = [
			"Dániel 1:1",
			"Dan 1:1",
			"Dán 1:1",
			"Dániel próféta könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (hun)", () => {
		assert.equal(p.parse("Hóseás 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ozeás 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hós 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Oz 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hóseás próféta könyve 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (hun)", () => {
		const samples = [
			"Hóseás 1:1",
			"Ozeás 1:1",
			"Hos 1:1",
			"Hós 1:1",
			"Oz 1:1",
			"Hóseás próféta könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (hun)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jóel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jóél 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jo 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jóel próféta könyve 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (hun)", () => {
		const samples = [
			"Joel 1:1",
			"Jóel 1:1",
			"Jóél 1:1",
			"Jo 1:1",
			"Jóel próféta könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (hun)", () => {
		assert.equal(p.parse("Ámosz 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ámos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ámós 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ám 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ámósz próféta könyve 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ámósz 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (hun)", () => {
		const samples = [
			"Ámosz 1:1",
			"Amos 1:1",
			"Ámos 1:1",
			"Ámós 1:1",
			"Ám 1:1",
			"Ámósz próféta könyve 1:1",
			"Ámósz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (hun)", () => {
		assert.equal(p.parse("Abdiás 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abdiás próféta könyve 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (hun)", () => {
		const samples = [
			"Abdiás 1:1",
			"Obad 1:1",
			"Abd 1:1",
			"Abdiás próféta könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (hun)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jónás 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jón 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jónás próféta könyve 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (hun)", () => {
		const samples = [
			"Jonah 1:1",
			"Jónás 1:1",
			"Jón 1:1",
			"Jónás próféta könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (hun)", () => {
		assert.equal(p.parse("Mikeás 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mik 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mikeás próféta könyve 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (hun)", () => {
		const samples = [
			"Mikeás 1:1",
			"Mic 1:1",
			"Mik 1:1",
			"Mikeás próféta könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (hun)", () => {
		assert.equal(p.parse("Náhum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Náh 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Náhum próféta könyve 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (hun)", () => {
		const samples = [
			"Náhum 1:1",
			"Nah 1:1",
			"Náh 1:1",
			"Náhum próféta könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (hun)", () => {
		assert.equal(p.parse("Habakkuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakuk próféta könyve 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (hun)", () => {
		const samples = [
			"Habakkuk 1:1",
			"Habakuk 1:1",
			"Hab 1:1",
			"Habakuk próféta könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (hun)", () => {
		assert.equal(p.parse("Szefaniás 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Szofoniás 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofoniás 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zofóniás 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Szof 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofóniás 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zofóniás próféta könyve 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (hun)", () => {
		const samples = [
			"Szefaniás 1:1",
			"Szofoniás 1:1",
			"Sofoniás 1:1",
			"Zofóniás 1:1",
			"Szof 1:1",
			"Zeph 1:1",
			"Sofóniás 1:1",
			"Zofóniás próféta könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (hun)", () => {
		assert.equal(p.parse("Haggeus 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Aggeus 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haggai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haggeus próféta könyve 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (hun)", () => {
		const samples = [
			"Haggeus 1:1",
			"Aggeus 1:1",
			"Haggai 1:1",
			"Hag 1:1",
			"Ag 1:1",
			"Haggeus próféta könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (hun)", () => {
		assert.equal(p.parse("Zakariás 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zakariás próféta könyve 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (hun)", () => {
		const samples = [
			"Zakariás 1:1",
			"Zech 1:1",
			"Zak 1:1",
			"Zakariás próféta könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (hun)", () => {
		assert.equal(p.parse("Malakiás 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malakiás próféta könyve 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (hun)", () => {
		const samples = [
			"Malakiás 1:1",
			"Mal 1:1",
			"Malakiás próféta könyve 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (hun)", () => {
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Máté 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Máté evangéliuma 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Az Öröhír Máté szerint 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (hun)", () => {
		const samples = [
			"Matt 1:1",
			"Máté 1:1",
			"Mt 1:1",
			"Máté evangéliuma 1:1",
			"Az Öröhír Máté szerint 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (hun)", () => {
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Márk 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Márk evangéliuma 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Az Öröhír Márk szerint 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (hun)", () => {
		const samples = [
			"Mark 1:1",
			"Márk 1:1",
			"Mk 1:1",
			"Márk evangéliuma 1:1",
			"Az Öröhír Márk szerint 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (hun)", () => {
		assert.equal(p.parse("Lukács 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lukács evangéliuma 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Az örömhír Lukács szerint 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (hun)", () => {
		const samples = [
			"Lukács 1:1",
			"Luke 1:1",
			"Lk 1:1",
			"Lukács evangéliuma 1:1",
			"Az örömhír Lukács szerint 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (hun)", () => {
		assert.equal(p.parse("János I 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 János 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Első János 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Első Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Első. János 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Első. Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. János 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I János 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. János 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("János első levele 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (hun)", () => {
		const samples = [
			"János I 1:1",
			"1 János 1:1",
			"1John 1:1",
			"1 Jn 1:1",
			"Első János 1:1",
			"Első Jn 1:1",
			"Első. János 1:1",
			"Első. Jn 1:1",
			"1. János 1:1",
			"1. Jn 1:1",
			"I János 1:1",
			"I Jn 1:1",
			"I. János 1:1",
			"I. Jn 1:1",
			"János első levele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (hun)", () => {
		assert.equal(p.parse("János II 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 János 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Második János 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Második Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Második. János 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Második. Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. János 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II János 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. János 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("János második levele 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (hun)", () => {
		const samples = [
			"János II 1:1",
			"2 János 1:1",
			"2John 1:1",
			"2 Jn 1:1",
			"Második János 1:1",
			"Második Jn 1:1",
			"Második. János 1:1",
			"Második. Jn 1:1",
			"2. János 1:1",
			"2. Jn 1:1",
			"II János 1:1",
			"II Jn 1:1",
			"II. János 1:1",
			"II. Jn 1:1",
			"János második levele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (hun)", () => {
		assert.equal(p.parse("János III 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 János 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Harmadik János 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Harmadik Jn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Harmadik. János 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Harmadik. Jn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. János 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III János 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Jn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. János 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Jn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("János harmadik levele 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (hun)", () => {
		const samples = [
			"János III 1:1",
			"3 János 1:1",
			"3John 1:1",
			"3 Jn 1:1",
			"Harmadik János 1:1",
			"Harmadik Jn 1:1",
			"Harmadik. János 1:1",
			"Harmadik. Jn 1:1",
			"3. János 1:1",
			"3. Jn 1:1",
			"III János 1:1",
			"III Jn 1:1",
			"III. János 1:1",
			"III. Jn 1:1",
			"János harmadik levele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (hun)", () => {
		assert.equal(p.parse("János 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "John.1.1");
		assert.equal(p.parse("János evangéliuma 1:1").osis(), "John.1.1");
		assert.equal(p.parse("AZ ÖRÖMHÍR JÁNOS SZERINT 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (hun)", () => {
		const samples = [
			"János 1:1",
			"Jn 1:1",
			"János evangéliuma 1:1",
			"AZ ÖRÖMHÍR JÁNOS SZERINT 1:1",
			"John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (hun)", () => {
		assert.equal(p.parse("Az apostolok cselekedetei 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Apostolok cselekedetei 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Cselekedetek 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Apostolok 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Az ApCsel 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ap. Csel 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ap Csel 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ApCsel 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (hun)", () => {
		const samples = [
			"Az apostolok cselekedetei 1:1",
			"Apostolok cselekedetei 1:1",
			"Cselekedetek 1:1",
			"Apostolok 1:1",
			"Az ApCsel 1:1",
			"Ap. Csel 1:1",
			"Ap Csel 1:1",
			"ApCsel 1:1",
			"Acts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (hun)", () => {
		assert.equal(p.parse("Rómaiakhoz 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Róma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Róm 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Pál levele a rómaiakhoz 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (hun)", () => {
		const samples = [
			"Rómaiakhoz 1:1",
			"Róma 1:1",
			"Rom 1:1",
			"Róm 1:1",
			"Pál levele a rómaiakhoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (hun)", () => {
		assert.equal(p.parse("Első Korinthusiakhoz 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Első Korinthus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Első Korintusi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Első Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Első. Korinthusiakhoz 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Első. Korinthus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Első. Korintusi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Első. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinthusiakhoz 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinthus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintusi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinthusiakhoz 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinthus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintusi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korinthusiakhoz 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korinthus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korintusi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korinthusiakhoz 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korinthus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korintusi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Pál első levele a korinthusiakhoz 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Pál első levele a Korintusiakhoz 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (hun)", () => {
		const samples = [
			"Első Korinthusiakhoz 1:1",
			"Első Korinthus 1:1",
			"Első Korintusi 1:1",
			"Első Kor 1:1",
			"Első. Korinthusiakhoz 1:1",
			"Első. Korinthus 1:1",
			"Első. Korintusi 1:1",
			"Első. Kor 1:1",
			"1 Korinthusiakhoz 1:1",
			"1 Korinthus 1:1",
			"1 Korintusi 1:1",
			"1 Kor 1:1",
			"1. Korinthusiakhoz 1:1",
			"1. Korinthus 1:1",
			"1. Korintusi 1:1",
			"1. Kor 1:1",
			"I Korinthusiakhoz 1:1",
			"I Korinthus 1:1",
			"I Korintusi 1:1",
			"I Kor 1:1",
			"I. Korinthusiakhoz 1:1",
			"I. Korinthus 1:1",
			"I. Korintusi 1:1",
			"I. Kor 1:1",
			"1Cor 1:1",
			"Pál első levele a korinthusiakhoz 1:1",
			"Pál első levele a Korintusiakhoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (hun)", () => {
		assert.equal(p.parse("Második Korinthusiakhoz 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Második Korinthus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Második Korintusi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Második Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Második. Korinthusiakhoz 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Második. Korinthus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Második. Korintusi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Második. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinthusiakhoz 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinthus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintusi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinthusiakhoz 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinthus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintusi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korinthusiakhoz 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korinthus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korintusi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korinthusiakhoz 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korinthus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korintusi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Pál második levele a korinthusiakhoz 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Pál második levele a Korintusiakhoz 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (hun)", () => {
		const samples = [
			"Második Korinthusiakhoz 1:1",
			"Második Korinthus 1:1",
			"Második Korintusi 1:1",
			"Második Kor 1:1",
			"Második. Korinthusiakhoz 1:1",
			"Második. Korinthus 1:1",
			"Második. Korintusi 1:1",
			"Második. Kor 1:1",
			"2 Korinthusiakhoz 1:1",
			"2 Korinthus 1:1",
			"2 Korintusi 1:1",
			"2 Kor 1:1",
			"2. Korinthusiakhoz 1:1",
			"2. Korinthus 1:1",
			"2. Korintusi 1:1",
			"2. Kor 1:1",
			"II Korinthusiakhoz 1:1",
			"II Korinthus 1:1",
			"II Korintusi 1:1",
			"II Kor 1:1",
			"II. Korinthusiakhoz 1:1",
			"II. Korinthus 1:1",
			"II. Korintusi 1:1",
			"II. Kor 1:1",
			"2Cor 1:1",
			"Pál második levele a korinthusiakhoz 1:1",
			"Pál második levele a Korintusiakhoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (hun)", () => {
		assert.equal(p.parse("Galatákhoz 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galata 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galátzia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Pál levele a galatákhoz 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (hun)", () => {
		const samples = [
			"Galatákhoz 1:1",
			"Galata 1:1",
			"Gal 1:1",
			"Galátzia 1:1",
			"Pál levele a galatákhoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (hun)", () => {
		assert.equal(p.parse("Epheszosziakhoz 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efezusiakhoz 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efézusiakhoz 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efezus 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efézus 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Pál levele az efezusiakhoz 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Pál Leve levele az Efézusiakhoz 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (hun)", () => {
		const samples = [
			"Epheszosziakhoz 1:1",
			"Efezusiakhoz 1:1",
			"Efézusiakhoz 1:1",
			"Efezus 1:1",
			"Eph 1:1",
			"Ef 1:1",
			"Efézus 1:1",
			"Pál levele az efezusiakhoz 1:1",
			"Pál Leve levele az Efézusiakhoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (hun)", () => {
		assert.equal(p.parse("Philippibeliekhez 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filippiekhez 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flippiekhez 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filippi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pál levele a filippiekhez 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (hun)", () => {
		const samples = [
			"Philippibeliekhez 1:1",
			"Filippiekhez 1:1",
			"Flippiekhez 1:1",
			"Filippi 1:1",
			"Phil 1:1",
			"Fil 1:1",
			"Pál levele a filippiekhez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (hun)", () => {
		assert.equal(p.parse("Kolosszébeliekhez 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosszeieknek 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosséiakhoz 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolossé 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Pál levele a kolosséiakhoz 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Pál levele a Kolosszéiakhoz 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (hun)", () => {
		const samples = [
			"Kolosszébeliekhez 1:1",
			"Kolosszeieknek 1:1",
			"Kolosséiakhoz 1:1",
			"Kolossé 1:1",
			"Col 1:1",
			"Kol 1:1",
			"Pál levele a kolosséiakhoz 1:1",
			"Pál levele a Kolosszéiakhoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (hun)", () => {
		assert.equal(p.parse("Első Thesszalonikaiakhoz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Első Tesszalonikaiakhoz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Első Thesszalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Első Tesszalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Első Thessz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Első Tessz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Első. Thesszalonikaiakhoz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Első. Tesszalonikaiakhoz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Első. Thesszalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Első. Tesszalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Első. Thessz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Első. Tessz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thesszalonikaiakhoz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesszalonikaiakhoz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thesszalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesszalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thessz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tessz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thesszalonikaiakhoz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesszalonikaiakhoz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thesszalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesszalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tessz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thesszalonikaiakhoz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tesszalonikaiakhoz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thesszalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tesszalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thessz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tessz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thesszalonikaiakhoz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tesszalonikaiakhoz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thesszalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tesszalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thessz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tessz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thessalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Pál első levele a thesszalonikaiakhoz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Pál első levele a Tesszalonikaiakhoz 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (hun)", () => {
		const samples = [
			"Első Thesszalonikaiakhoz 1:1",
			"Első Tesszalonikaiakhoz 1:1",
			"Első Thesszalonika 1:1",
			"Első Tesszalonika 1:1",
			"Első Thessz 1:1",
			"Első Tessz 1:1",
			"Első. Thesszalonikaiakhoz 1:1",
			"Első. Tesszalonikaiakhoz 1:1",
			"Első. Thesszalonika 1:1",
			"Első. Tesszalonika 1:1",
			"Első. Thessz 1:1",
			"Első. Tessz 1:1",
			"1 Thesszalonikaiakhoz 1:1",
			"1 Tesszalonikaiakhoz 1:1",
			"1 Thesszalonika 1:1",
			"1 Tesszalonika 1:1",
			"1 Thessz 1:1",
			"1 Tessz 1:1",
			"1. Thesszalonikaiakhoz 1:1",
			"1. Tesszalonikaiakhoz 1:1",
			"1. Thesszalonika 1:1",
			"1. Tesszalonika 1:1",
			"1. Thessz 1:1",
			"1. Tessz 1:1",
			"I Thesszalonikaiakhoz 1:1",
			"I Tesszalonikaiakhoz 1:1",
			"I Thesszalonika 1:1",
			"I Tesszalonika 1:1",
			"I Thessz 1:1",
			"I Tessz 1:1",
			"I. Thesszalonikaiakhoz 1:1",
			"I. Tesszalonikaiakhoz 1:1",
			"I. Thesszalonika 1:1",
			"I. Tesszalonika 1:1",
			"I. Thessz 1:1",
			"I. Tessz 1:1",
			"1Thess 1:1",
			"1 Thessalonika 1:1",
			"Pál első levele a thesszalonikaiakhoz 1:1",
			"Pál első levele a Tesszalonikaiakhoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (hun)", () => {
		assert.equal(p.parse("Második Thesszalonikaiakhoz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Második Tesszalonikaiakhoz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Második Thesszalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Második Tesszalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Második Thessz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Második Tessz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Második. Thesszalonikaiakhoz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Második. Tesszalonikaiakhoz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Második. Thesszalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Második. Tesszalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Második. Thessz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Második. Tessz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thesszalonikaiakhoz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesszalonikaiakhoz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thesszalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesszalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thessz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tessz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thesszalonikaiakhoz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesszalonikaiakhoz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thesszalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesszalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tessz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thesszalonikaiakhoz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tesszalonikaiakhoz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thesszalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tesszalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thessz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tessz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thesszalonikaiakhoz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tesszalonikaiakhoz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thesszalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tesszalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thessz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tessz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thessalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Pál második levele a thesszalonikaiakhoz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Pál második levele a Tesszalonikaiakhoz 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (hun)", () => {
		const samples = [
			"Második Thesszalonikaiakhoz 1:1",
			"Második Tesszalonikaiakhoz 1:1",
			"Második Thesszalonika 1:1",
			"Második Tesszalonika 1:1",
			"Második Thessz 1:1",
			"Második Tessz 1:1",
			"Második. Thesszalonikaiakhoz 1:1",
			"Második. Tesszalonikaiakhoz 1:1",
			"Második. Thesszalonika 1:1",
			"Második. Tesszalonika 1:1",
			"Második. Thessz 1:1",
			"Második. Tessz 1:1",
			"2 Thesszalonikaiakhoz 1:1",
			"2 Tesszalonikaiakhoz 1:1",
			"2 Thesszalonika 1:1",
			"2 Tesszalonika 1:1",
			"2 Thessz 1:1",
			"2 Tessz 1:1",
			"2. Thesszalonikaiakhoz 1:1",
			"2. Tesszalonikaiakhoz 1:1",
			"2. Thesszalonika 1:1",
			"2. Tesszalonika 1:1",
			"2. Thessz 1:1",
			"2. Tessz 1:1",
			"II Thesszalonikaiakhoz 1:1",
			"II Tesszalonikaiakhoz 1:1",
			"II Thesszalonika 1:1",
			"II Tesszalonika 1:1",
			"II Thessz 1:1",
			"II Tessz 1:1",
			"II. Thesszalonikaiakhoz 1:1",
			"II. Tesszalonikaiakhoz 1:1",
			"II. Thesszalonika 1:1",
			"II. Tesszalonika 1:1",
			"II. Thessz 1:1",
			"II. Tessz 1:1",
			"2Thess 1:1",
			"2 Thessalonika 1:1",
			"Pál második levele a thesszalonikaiakhoz 1:1",
			"Pál második levele a Tesszalonikaiakhoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (hun)", () => {
		assert.equal(p.parse("Első Timóteushoz 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Első Timóteusnak 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Első Timótheosz 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Első Timóteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Első Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Első. Timóteushoz 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Első. Timóteusnak 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Első. Timótheosz 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Első. Timóteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Első. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timóteushoz 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timóteusnak 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timótheosz 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timóteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timóteushoz 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timóteusnak 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timótheosz 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timóteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timóteushoz 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timóteusnak 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timótheosz 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timóteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timóteushoz 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timóteusnak 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timótheosz 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timóteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timótheus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Pál első levele Timóteushoz 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (hun)", () => {
		const samples = [
			"Első Timóteushoz 1:1",
			"Első Timóteusnak 1:1",
			"Első Timótheosz 1:1",
			"Első Timóteus 1:1",
			"Első Tim 1:1",
			"Első. Timóteushoz 1:1",
			"Első. Timóteusnak 1:1",
			"Első. Timótheosz 1:1",
			"Első. Timóteus 1:1",
			"Első. Tim 1:1",
			"1 Timóteushoz 1:1",
			"1 Timóteusnak 1:1",
			"1 Timótheosz 1:1",
			"1 Timóteus 1:1",
			"1 Tim 1:1",
			"1. Timóteushoz 1:1",
			"1. Timóteusnak 1:1",
			"1. Timótheosz 1:1",
			"1. Timóteus 1:1",
			"1. Tim 1:1",
			"I Timóteushoz 1:1",
			"I Timóteusnak 1:1",
			"I Timótheosz 1:1",
			"I Timóteus 1:1",
			"I Tim 1:1",
			"I. Timóteushoz 1:1",
			"I. Timóteusnak 1:1",
			"I. Timótheosz 1:1",
			"I. Timóteus 1:1",
			"I. Tim 1:1",
			"1Tim 1:1",
			"1 Timótheus 1:1",
			"Pál első levele Timóteushoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (hun)", () => {
		assert.equal(p.parse("Második Timóteushoz 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Második Timóteusnak 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Második Timótheosz 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Második Timóteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Második Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Második. Timóteushoz 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Második. Timóteusnak 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Második. Timótheosz 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Második. Timóteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Második. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timóteushoz 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timóteusnak 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timótheosz 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timóteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timóteushoz 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timóteusnak 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timótheosz 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timóteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timóteushoz 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timóteusnak 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timótheosz 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timóteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timóteushoz 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timóteusnak 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timótheosz 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timóteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timótheus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Pál második levele Timóteushoz 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (hun)", () => {
		const samples = [
			"Második Timóteushoz 1:1",
			"Második Timóteusnak 1:1",
			"Második Timótheosz 1:1",
			"Második Timóteus 1:1",
			"Második Tim 1:1",
			"Második. Timóteushoz 1:1",
			"Második. Timóteusnak 1:1",
			"Második. Timótheosz 1:1",
			"Második. Timóteus 1:1",
			"Második. Tim 1:1",
			"2 Timóteushoz 1:1",
			"2 Timóteusnak 1:1",
			"2 Timótheosz 1:1",
			"2 Timóteus 1:1",
			"2 Tim 1:1",
			"2. Timóteushoz 1:1",
			"2. Timóteusnak 1:1",
			"2. Timótheosz 1:1",
			"2. Timóteus 1:1",
			"2. Tim 1:1",
			"II Timóteushoz 1:1",
			"II Timóteusnak 1:1",
			"II Timótheosz 1:1",
			"II Timóteus 1:1",
			"II Tim 1:1",
			"II. Timóteushoz 1:1",
			"II. Timóteusnak 1:1",
			"II. Timótheosz 1:1",
			"II. Timóteus 1:1",
			"II. Tim 1:1",
			"2Tim 1:1",
			"2 Timótheus 1:1",
			"Pál második levele Timóteushoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (hun)", () => {
		assert.equal(p.parse("Tituszhoz 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titushoz 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titusz 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Pál levele Tituszhoz 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (hun)", () => {
		const samples = [
			"Tituszhoz 1:1",
			"Titushoz 1:1",
			"Titusz 1:1",
			"Titus 1:1",
			"Tit 1:1",
			"Pál levele Tituszhoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (hun)", () => {
		assert.equal(p.parse("Philemonhoz 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemonhoz 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pál levele Filemonhoz 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (hun)", () => {
		const samples = [
			"Philemonhoz 1:1",
			"Filemonhoz 1:1",
			"Filemon 1:1",
			"Filem 1:1",
			"Phlm 1:1",
			"Pál levele Filemonhoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (hun)", () => {
		assert.equal(p.parse("Zsidókhoz írt levél 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Héber levél 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Zsidókhoz 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Zsidók 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Zsid 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("A zsidókhoz írt levél 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Levél a Héberekhez 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (hun)", () => {
		const samples = [
			"Zsidókhoz írt levél 1:1",
			"Héber levél 1:1",
			"Zsidókhoz 1:1",
			"Zsidók 1:1",
			"Zsid 1:1",
			"Heb 1:1",
			"A zsidókhoz írt levél 1:1",
			"Levél a Héberekhez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (hun)", () => {
		assert.equal(p.parse("Jakab 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakab levele 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (hun)", () => {
		const samples = [
			"Jakab 1:1",
			"Jak 1:1",
			"Jas 1:1",
			"Jakab levele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (hun)", () => {
		assert.equal(p.parse("Első Péter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Első Pét 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Első. Péter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Első. Pét 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Péter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pét 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Péter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pét 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Péter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pét 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Péter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pét 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Péter első levele 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (hun)", () => {
		const samples = [
			"Első Péter 1:1",
			"Első Pét 1:1",
			"Első. Péter 1:1",
			"Első. Pét 1:1",
			"1 Péter 1:1",
			"1 Pét 1:1",
			"1. Péter 1:1",
			"1. Pét 1:1",
			"I Péter 1:1",
			"I Pét 1:1",
			"I. Péter 1:1",
			"I. Pét 1:1",
			"1Pet 1:1",
			"Péter első levele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (hun)", () => {
		assert.equal(p.parse("Második Péter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Második Pét 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Második. Péter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Második. Pét 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Péter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pét 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Péter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pét 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Péter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pét 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Péter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pét 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Péter második levele 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (hun)", () => {
		const samples = [
			"Második Péter 1:1",
			"Második Pét 1:1",
			"Második. Péter 1:1",
			"Második. Pét 1:1",
			"2 Péter 1:1",
			"2 Pét 1:1",
			"2. Péter 1:1",
			"2. Pét 1:1",
			"II Péter 1:1",
			"II Pét 1:1",
			"II. Péter 1:1",
			"II. Pét 1:1",
			"2Pet 1:1",
			"Péter második levele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (hun)", () => {
		assert.equal(p.parse("Júdás 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Júd 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Júdás levele 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (hun)", () => {
		const samples = [
			"Júdás 1:1",
			"Jude 1:1",
			"Júd 1:1",
			"Júdás levele 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (hun)", () => {
		assert.equal(p.parse("Tóbiás 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tób 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (hun)", () => {
		const samples = [
			"Tóbiás 1:1",
			"Tob 1:1",
			"Tób 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (hun)", () => {
		assert.equal(p.parse("Judit 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (hun)", () => {
		const samples = [
			"Judit 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (hun)", () => {
		assert.equal(p.parse("Báruk 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bár 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (hun)", () => {
		const samples = [
			"Báruk 1:1",
			"Bar 1:1",
			"Bár 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (hun)", () => {
		assert.equal(p.parse("Zsuzsanna és a vének 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Zsuzsanna 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Zsuzs 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Zsuz 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (hun)", () => {
		const samples = [
			"Zsuzsanna és a vének 1:1",
			"Zsuzsanna 1:1",
			"Zsuzs 1:1",
			"Zsuz 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (hun)", () => {
		assert.equal(p.parse("Első Makkabeusok 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Első Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Első. Makkabeusok 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Első. Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Makkabeusok 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makkabeusok 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Makkabeusok 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Makkabeusok 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("I. Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Makkabeusok I 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (hun)", () => {
		const samples = [
			"Első Makkabeusok 1:1",
			"Első Mak 1:1",
			"Első. Makkabeusok 1:1",
			"Első. Mak 1:1",
			"1 Makkabeusok 1:1",
			"1 Mak 1:1",
			"1. Makkabeusok 1:1",
			"1. Mak 1:1",
			"I Makkabeusok 1:1",
			"I Mak 1:1",
			"I. Makkabeusok 1:1",
			"I. Mak 1:1",
			"Makkabeusok I 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (hun)", () => {
		assert.equal(p.parse("Második Makkabeusok 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Második Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Második. Makkabeusok 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Második. Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Makkabeusok 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makkabeusok 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Makkabeusok 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Makkabeusok 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("II. Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Makkabeusok II 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (hun)", () => {
		const samples = [
			"Második Makkabeusok 1:1",
			"Második Mak 1:1",
			"Második. Makkabeusok 1:1",
			"Második. Mak 1:1",
			"2 Makkabeusok 1:1",
			"2 Mak 1:1",
			"2. Makkabeusok 1:1",
			"2. Mak 1:1",
			"II Makkabeusok 1:1",
			"II Mak 1:1",
			"II. Makkabeusok 1:1",
			"II. Mak 1:1",
			"Makkabeusok II 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (hun)", () => {
		assert.equal(p.parse("Harmadik Makkabeusok 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Harmadik Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Harmadik. Makkabeusok 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Harmadik. Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Makkabeusok 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Makkabeusok 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3. Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Makkabeusok 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Makkabeusok 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("III. Mak 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Makkabeusok III 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (hun)", () => {
		const samples = [
			"Harmadik Makkabeusok 1:1",
			"Harmadik Mak 1:1",
			"Harmadik. Makkabeusok 1:1",
			"Harmadik. Mak 1:1",
			"3 Makkabeusok 1:1",
			"3 Mak 1:1",
			"3. Makkabeusok 1:1",
			"3. Mak 1:1",
			"III Makkabeusok 1:1",
			"III Mak 1:1",
			"III. Makkabeusok 1:1",
			"III. Mak 1:1",
			"Makkabeusok III 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (hun)", () => {
		assert.equal(p.parse("4 Makkabeusok 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Makkabeusok 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4. Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Makkabeusok 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Makkabeusok 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("IV. Mak 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Makkabeusok IV 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (hun)", () => {
		const samples = [
			"4 Makkabeusok 1:1",
			"4 Mak 1:1",
			"4. Makkabeusok 1:1",
			"4. Mak 1:1",
			"IV Makkabeusok 1:1",
			"IV Mak 1:1",
			"IV. Makkabeusok 1:1",
			"IV. Mak 1:1",
			"Makkabeusok IV 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (hun)", () => {
		assert.equal(p.parse("Titus 1:1 köv 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1köv2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 köv 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (hun)", () => {
		assert.equal(p.parse("Titus 1:1, fejezetében 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 fejezetében 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, fejezet 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 fejezet 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, fej. 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 fej. 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, fej 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 fej 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (hun)", () => {
		assert.equal(p.parse("Exod 1:1 versekre 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm versekre 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 versek 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm versek 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 vers. 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm vers. 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 vers 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm vers 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (hun)", () => {
		assert.equal(p.parse("Exod 1:1 és 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 és 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 vö 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 vö 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 vagy 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 vagy 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (hun)", () => {
		assert.equal(p.parse("Ps 3 cím, 4:2, 5:cím").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (hun)", () => {
		assert.equal(p.parse("Rev 3kk, 4:2kk").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (hun)", () => {
		assert.deepEqual(p.parse("Lev 1 (KAR)").osis_and_translations(), [["Lev.1","KAR"]]);
		assert.deepEqual(p.parse("Lev 1 (ERV)").osis_and_translations(), [["Lev.1","ERV"]]);
	});
});
describe("Parser helper should handle book ranges (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (hun)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("János I köv János III").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (hun)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
describe("Custom tests (hun)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should not read a verse number as the start of the next book's name", () => {
		assert.equal(p.parse("Mózes I 1:1 Mózes I 2:2").osis(), "Gen.1.1,Gen.2.2");
	});
});
