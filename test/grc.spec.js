import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/grc.js";

describe("Localized book Rev (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (grc)", () => {
		assert.equal(p.parse("Αποκάλυψις 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Αποκάλυψις Ιωάννου 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Αποκαλύψεις 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Αποκάλυψη 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Αποκ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("᾿Απ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Απ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Αποκαλυψη Ιωαννου 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (grc)", () => {
		const samples = [
			"Αποκάλυψις 1:1",
			"Αποκάλυψις Ιωάννου 1:1",
			"Αποκαλύψεις 1:1",
			"Αποκάλυψη 1:1",
			"Αποκ 1:1",
			"Rev 1:1",
			"᾿Απ 1:1",
			"Απ 1:1",
			"Αποκαλυψη Ιωαννου 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gen (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (grc)", () => {
		assert.equal(p.parse("Γένεσις 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Γένεση 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Γέν 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Γε 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (grc)", () => {
		const samples = [
			"Γένεσις 1:1",
			"Γένεση 1:1",
			"Gen 1:1",
			"Γέν 1:1",
			"Γε 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (grc)", () => {
		assert.equal(p.parse("Έξοδος 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Εξ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ἔξ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (grc)", () => {
		const samples = [
			"Έξοδος 1:1",
			"Exod 1:1",
			"Εξ 1:1",
			"Ἔξ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (grc)", () => {
		assert.equal(p.parse("Βηλ και Δράκων 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Βηλ 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Βὴλ 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (grc)", () => {
		const samples = [
			"Βηλ και Δράκων 1:1",
			"Bel 1:1",
			"Βηλ 1:1",
			"Βὴλ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (grc)", () => {
		assert.equal(p.parse("Λευϊτικόν 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Λευϊτικό 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Λευϊτ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Λευ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Λε 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (grc)", () => {
		const samples = [
			"Λευϊτικόν 1:1",
			"Λευϊτικό 1:1",
			"Λευϊτ 1:1",
			"Lev 1:1",
			"Λευ 1:1",
			"Λε 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (grc)", () => {
		assert.equal(p.parse("Αριθμοί 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Αριθ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Ἀρ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (grc)", () => {
		const samples = [
			"Αριθμοί 1:1",
			"Αριθ 1:1",
			"Num 1:1",
			"Ἀρ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (grc)", () => {
		assert.equal(p.parse("Σοφία Σειράχ 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Σοφία Σιραχ 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Σειράχ 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (grc)", () => {
		const samples = [
			"Σοφία Σειράχ 1:1",
			"Σοφία Σιραχ 1:1",
			"Σειράχ 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (grc)", () => {
		assert.equal(p.parse("Σοφία Σαλωμώντος 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Σοφία Σολομώντος 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Σοφία Σολ 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Σοφία 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Σοφ 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (grc)", () => {
		const samples = [
			"Σοφία Σαλωμώντος 1:1",
			"Σοφία Σολομώντος 1:1",
			"Σοφία Σολ 1:1",
			"Σοφία 1:1",
			"Wis 1:1",
			"Σοφ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (grc)", () => {
		assert.equal(p.parse("Θρήνοι Ιερεμίου 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Θρήνοι 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Θρ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (grc)", () => {
		const samples = [
			"Θρήνοι Ιερεμίου 1:1",
			"Θρήνοι 1:1",
			"Lam 1:1",
			"Θρ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (grc)", () => {
		assert.equal(p.parse("Επιστολή Ιερεμίου 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Επιστολὴ ᾿Ιερ 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (grc)", () => {
		const samples = [
			"Επιστολή Ιερεμίου 1:1",
			"Επιστολὴ ᾿Ιερ 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (grc)", () => {
		assert.equal(p.parse("Προσευχή Μανασσή 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("Πρ Μαν 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (grc)", () => {
		const samples = [
			"Προσευχή Μανασσή 1:1",
			"Πρ Μαν 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (grc)", () => {
		assert.equal(p.parse("Δευτερονόμιον 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Δευτερονόμιο 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Δευτερ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Δευτ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Δε 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (grc)", () => {
		const samples = [
			"Δευτερονόμιον 1:1",
			"Δευτερονόμιο 1:1",
			"Δευτερ 1:1",
			"Deut 1:1",
			"Δευτ 1:1",
			"Δε 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (grc)", () => {
		assert.equal(p.parse("Ιησούς του Ναυή 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ιησ Ναυή 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ιησ Ναυ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ἰη 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ιησους 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (grc)", () => {
		const samples = [
			"Ιησούς του Ναυή 1:1",
			"Ιησ Ναυή 1:1",
			"Ιησ Ναυ 1:1",
			"Josh 1:1",
			"Ἰη 1:1",
			"Ιησους 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (grc)", () => {
		assert.equal(p.parse("Κριτές 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Κριταί 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Κριτ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Κρ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (grc)", () => {
		const samples = [
			"Κριτές 1:1",
			"Κριταί 1:1",
			"Judg 1:1",
			"Κριτ 1:1",
			"Κρ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (grc)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ρουθ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("῾Ρθ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (grc)", () => {
		const samples = [
			"Ruth 1:1",
			"Ρουθ 1:1",
			"῾Ρθ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (grc)", () => {
		assert.equal(p.parse("Αʹ Έσδρ 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Αʹ Έσδ 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Αʹ. Έσδρ 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Αʹ. Έσδ 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Έσδρας Αʹ 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Αʹ Έσδρας 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Αʹ. Έσδρας 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Εσδρας. Αʹ 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (grc)", () => {
		const samples = [
			"Αʹ Έσδρ 1:1",
			"Αʹ Έσδ 1:1",
			"Αʹ. Έσδρ 1:1",
			"Αʹ. Έσδ 1:1",
			"Έσδρας Αʹ 1:1",
			"1Esd 1:1",
			"Αʹ Έσδρας 1:1",
			"Αʹ. Έσδρας 1:1",
			"Εσδρας. Αʹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (grc)", () => {
		assert.equal(p.parse("Βʹ Έσδρ 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Βʹ Έσδ 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Βʹ. Έσδρ 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Βʹ. Έσδ 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Έσδρας Βʹ 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Βʹ Έσδρας 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("Βʹ. Έσδρας 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (grc)", () => {
		const samples = [
			"Βʹ Έσδρ 1:1",
			"Βʹ Έσδ 1:1",
			"Βʹ. Έσδρ 1:1",
			"Βʹ. Έσδ 1:1",
			"Έσδρας Βʹ 1:1",
			"2Esd 1:1",
			"Βʹ Έσδρας 1:1",
			"Βʹ. Έσδρας 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (grc)", () => {
		assert.equal(p.parse("Έσδρας 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ἔσ 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (grc)", () => {
		const samples = [
			"Έσδρας 1:1",
			"Ezra 1:1",
			"Ἔσ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (grc)", () => {
		assert.equal(p.parse("ΗΣΑΪ́ΑΣ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ΗΣΑΊΑΣ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ησαΐας 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ησ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ἠσ 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (grc)", () => {
		const samples = [
			"ΗΣΑΪ́ΑΣ 1:1",
			"ΗΣΑΊΑΣ 1:1",
			"Ησαΐας 1:1",
			"Isa 1:1",
			"Ησ 1:1",
			"Ἠσ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (grc)", () => {
		assert.equal(p.parse("Αʹ Σαμουήλ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Αʹ Σαμ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Αʹ. Σαμουήλ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Αʹ. Σαμ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("δυτικός Σαμουήλ Αʹ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Βασιλειών Αʹ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Βασιλειων Α 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (grc)", () => {
		const samples = [
			"Αʹ Σαμουήλ 1:1",
			"Αʹ Σαμ 1:1",
			"Αʹ. Σαμουήλ 1:1",
			"Αʹ. Σαμ 1:1",
			"δυτικός Σαμουήλ Αʹ 1:1",
			"Βασιλειών Αʹ 1:1",
			"1Sam 1:1",
			"Βασιλειων Α 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (grc)", () => {
		assert.equal(p.parse("Βʹ Σαμουήλ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Βʹ Σαμ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Βʹ. Σαμουήλ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Βʹ. Σαμ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("δυτικός Σαμουήλ Βʹ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Βασιλειών Βʹ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Βασιλειων Β 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (grc)", () => {
		const samples = [
			"Βʹ Σαμουήλ 1:1",
			"Βʹ Σαμ 1:1",
			"Βʹ. Σαμουήλ 1:1",
			"Βʹ. Σαμ 1:1",
			"δυτικός Σαμουήλ Βʹ 1:1",
			"Βασιλειών Βʹ 1:1",
			"2Sam 1:1",
			"Βασιλειων Β 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (grc)", () => {
		assert.equal(p.parse("Αʹ Βασιλέων 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Αʹ Βασ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Αʹ Βα 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Αʹ. Βασιλέων 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Αʹ. Βασ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Αʹ. Βα 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("δυτικός Βασιλέων Αʹ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Βασιλειών Γʹ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Βασιλειων Γ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (grc)", () => {
		const samples = [
			"Αʹ Βασιλέων 1:1",
			"Αʹ Βασ 1:1",
			"Αʹ Βα 1:1",
			"Αʹ. Βασιλέων 1:1",
			"Αʹ. Βασ 1:1",
			"Αʹ. Βα 1:1",
			"δυτικός Βασιλέων Αʹ 1:1",
			"Βασιλειών Γʹ 1:1",
			"1Kgs 1:1",
			"Βασιλειων Γ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (grc)", () => {
		assert.equal(p.parse("Βʹ Βασιλέων 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Βʹ Βασ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Βʹ Βα 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Βʹ. Βασιλέων 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Βʹ. Βασ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Βʹ. Βα 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("δυτικός Βασιλέων Βʹ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Βασιλειών Δʹ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Βασιλειων Δ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (grc)", () => {
		const samples = [
			"Βʹ Βασιλέων 1:1",
			"Βʹ Βασ 1:1",
			"Βʹ Βα 1:1",
			"Βʹ. Βασιλέων 1:1",
			"Βʹ. Βασ 1:1",
			"Βʹ. Βα 1:1",
			"δυτικός Βασιλέων Βʹ 1:1",
			"Βασιλειών Δʹ 1:1",
			"2Kgs 1:1",
			"Βασιλειων Δ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (grc)", () => {
		assert.equal(p.parse("Αʹ Χρονικών 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Αʹ Χρον 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Αʹ Παρ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Αʹ Πα 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Αʹ Χρ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Αʹ. Χρονικών 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Αʹ. Χρον 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Αʹ. Παρ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Αʹ. Πα 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Αʹ. Χρ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("δυτικός Χρονικών Αʹ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Παραλειπομένων Αʹ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Χρονικών Αʹ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Παραλειπομενων Α 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (grc)", () => {
		const samples = [
			"Αʹ Χρονικών 1:1",
			"Αʹ Χρον 1:1",
			"Αʹ Παρ 1:1",
			"Αʹ Πα 1:1",
			"Αʹ Χρ 1:1",
			"Αʹ. Χρονικών 1:1",
			"Αʹ. Χρον 1:1",
			"Αʹ. Παρ 1:1",
			"Αʹ. Πα 1:1",
			"Αʹ. Χρ 1:1",
			"δυτικός Χρονικών Αʹ 1:1",
			"Παραλειπομένων Αʹ 1:1",
			"Χρονικών Αʹ 1:1",
			"1Chr 1:1",
			"Παραλειπομενων Α 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (grc)", () => {
		assert.equal(p.parse("Βʹ Χρονικών 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Βʹ Χρον 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Βʹ Παρ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Βʹ Πα 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Βʹ Χρ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Βʹ. Χρονικών 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Βʹ. Χρον 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Βʹ. Παρ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Βʹ. Πα 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Βʹ. Χρ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("δυτικός Χρονικών Βʹ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Παραλειπομένων Βʹ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Χρονικών Βʹ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Παραλειπομενων Β 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (grc)", () => {
		const samples = [
			"Βʹ Χρονικών 1:1",
			"Βʹ Χρον 1:1",
			"Βʹ Παρ 1:1",
			"Βʹ Πα 1:1",
			"Βʹ Χρ 1:1",
			"Βʹ. Χρονικών 1:1",
			"Βʹ. Χρον 1:1",
			"Βʹ. Παρ 1:1",
			"Βʹ. Πα 1:1",
			"Βʹ. Χρ 1:1",
			"δυτικός Χρονικών Βʹ 1:1",
			"Παραλειπομένων Βʹ 1:1",
			"Χρονικών Βʹ 1:1",
			"2Chr 1:1",
			"Παραλειπομενων Β 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (grc)", () => {
		assert.equal(p.parse("Νεεμίας 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Νε 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (grc)", () => {
		const samples = [
			"Νεεμίας 1:1",
			"Neh 1:1",
			"Νε 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (grc)", () => {
		assert.equal(p.parse("Εσθήρ στα ελληνικά 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (grc)", () => {
		const samples = [
			"Εσθήρ στα ελληνικά 1:1",
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (grc)", () => {
		assert.equal(p.parse("Εσθήρ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Εσθ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (grc)", () => {
		const samples = [
			"Εσθήρ 1:1",
			"Esth 1:1",
			"Εσθ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (grc)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ιώβ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ἰβ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (grc)", () => {
		const samples = [
			"Job 1:1",
			"Ιώβ 1:1",
			"Ἰβ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (grc)", () => {
		assert.equal(p.parse("Ψαλμοί του Δαυίδ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ψαλμοί 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ψαλμός 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ψα 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (grc)", () => {
		const samples = [
			"Ψαλμοί του Δαυίδ 1:1",
			"Ψαλμοί 1:1",
			"Ψαλμός 1:1",
			"Ps 1:1",
			"Ψα 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (grc)", () => {
		assert.equal(p.parse("Προσευχή Αζαρίου 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Πρ Αζαρ 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (grc)", () => {
		const samples = [
			"Προσευχή Αζαρίου 1:1",
			"Πρ Αζαρ 1:1",
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (grc)", () => {
		assert.equal(p.parse("Παροιμίαι 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Παροιμίες 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Πρμ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (grc)", () => {
		const samples = [
			"Παροιμίαι 1:1",
			"Παροιμίες 1:1",
			"Prov 1:1",
			"Πρμ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (grc)", () => {
		assert.equal(p.parse("Εκκλησιαστής 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ἐκ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (grc)", () => {
		const samples = [
			"Εκκλησιαστής 1:1",
			"Eccl 1:1",
			"Ἐκ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (grc)", () => {
		assert.equal(p.parse("Ύμνος των Τριών Παίδων 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (grc)", () => {
		const samples = [
			"Ύμνος των Τριών Παίδων 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (grc)", () => {
		assert.equal(p.parse("ΜΙΧΑΪ́ΑΣ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ΜΙΧΑΊΑΣ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Μιχαΐας 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Μιχαίας 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Μχ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Μιχαιας. Γʹ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (grc)", () => {
		const samples = [
			"ΜΙΧΑΪ́ΑΣ 1:1",
			"ΜΙΧΑΊΑΣ 1:1",
			"Μιχαΐας 1:1",
			"Μιχαίας 1:1",
			"Mic 1:1",
			"Μχ 1:1",
			"Μιχαιας. Γʹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (grc)", () => {
		assert.equal(p.parse("Άσμα Ασμάτων 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ἆσ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ασμα 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (grc)", () => {
		const samples = [
			"Άσμα Ασμάτων 1:1",
			"Song 1:1",
			"Ἆσ 1:1",
			"Ασμα 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (grc)", () => {
		assert.equal(p.parse("Ιερεμίας 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ἰε 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (grc)", () => {
		const samples = [
			"Ιερεμίας 1:1",
			"Jer 1:1",
			"Ἰε 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (grc)", () => {
		assert.equal(p.parse("Ιεζεκιήλ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ιεζεκ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ιεζκ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ιεζ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("᾿Ιζ 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (grc)", () => {
		const samples = [
			"Ιεζεκιήλ 1:1",
			"Ιεζεκ 1:1",
			"Ezek 1:1",
			"Ιεζκ 1:1",
			"Ιεζ 1:1",
			"᾿Ιζ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (grc)", () => {
		assert.equal(p.parse("Δανιήλ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Δανιηλ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Δαν 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Δα 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Δν 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (grc)", () => {
		const samples = [
			"Δανιήλ 1:1",
			"Δανιηλ 1:1",
			"Dan 1:1",
			"Δαν 1:1",
			"Δα 1:1",
			"Δν 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (grc)", () => {
		assert.equal(p.parse("Ωσηέ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ὠσ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ωσηε. Αʹ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (grc)", () => {
		const samples = [
			"Ωσηέ 1:1",
			"Hos 1:1",
			"Ὠσ 1:1",
			"Ωσηε. Αʹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (grc)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Ιωήλ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Ἰλ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Ιωηλ. Δʹ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (grc)", () => {
		const samples = [
			"Joel 1:1",
			"Ιωήλ 1:1",
			"Ἰλ 1:1",
			"Ιωηλ. Δʹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (grc)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Αμώς 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ἀμ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Αμως. Βʹ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (grc)", () => {
		const samples = [
			"Amos 1:1",
			"Αμώς 1:1",
			"Ἀμ 1:1",
			"Αμως. Βʹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (grc)", () => {
		assert.equal(p.parse("Αβδιού 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Οβδίας 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ἀβδ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Οβδειου. Εʹ 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (grc)", () => {
		const samples = [
			"Αβδιού 1:1",
			"Οβδίας 1:1",
			"Obad 1:1",
			"Ἀβδ 1:1",
			"Οβδειου. Εʹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (grc)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Ιωνάς 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Ἰν 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Ιωνας. ϛʹ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (grc)", () => {
		const samples = [
			"Jonah 1:1",
			"Ιωνάς 1:1",
			"Ἰν 1:1",
			"Ιωνας. ϛʹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (grc)", () => {
		assert.equal(p.parse("Ναούμ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Να 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Ναουμ. Ζʹ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (grc)", () => {
		const samples = [
			"Ναούμ 1:1",
			"Nah 1:1",
			"Να 1:1",
			"Ναουμ. Ζʹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (grc)", () => {
		assert.equal(p.parse("Αββακούμ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Αμβακούμ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Ἀβ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Αμβακουμ. Ηʹ 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (grc)", () => {
		const samples = [
			"Αββακούμ 1:1",
			"Αμβακούμ 1:1",
			"Hab 1:1",
			"Ἀβ 1:1",
			"Αμβακουμ. Ηʹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (grc)", () => {
		assert.equal(p.parse("Σοφονίας 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Σφν 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Σοφονιας. Θʹ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (grc)", () => {
		const samples = [
			"Σοφονίας 1:1",
			"Zeph 1:1",
			"Σφν 1:1",
			"Σοφονιας. Θʹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (grc)", () => {
		assert.equal(p.parse("Αγγαίος 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ἀγ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Αγγαιος. Ιʹ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (grc)", () => {
		const samples = [
			"Αγγαίος 1:1",
			"Hag 1:1",
			"Ἀγ 1:1",
			"Αγγαιος. Ιʹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (grc)", () => {
		assert.equal(p.parse("Ζαχαρίας 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Ζαχ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Ζα 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Ζχ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Ζαχαριας. Ιαʹ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (grc)", () => {
		const samples = [
			"Ζαχαρίας 1:1",
			"Zech 1:1",
			"Ζαχ 1:1",
			"Ζα 1:1",
			"Ζχ 1:1",
			"Ζαχαριας. Ιαʹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (grc)", () => {
		assert.equal(p.parse("Μαλαχίας 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Μαλ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Μα 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Μαλαχιας. Ιβʹ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (grc)", () => {
		const samples = [
			"Μαλαχίας 1:1",
			"Mal 1:1",
			"Μαλ 1:1",
			"Μα 1:1",
			"Μαλαχιας. Ιβʹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (grc)", () => {
		assert.equal(p.parse("Ευαγγελιον Κατα Μαθθαιον 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Κατά Ματθαίον 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Κατά Μαθθαίον 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Ματθαίος 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Μαθθαίος 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Ματθ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Μθ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (grc)", () => {
		const samples = [
			"Ευαγγελιον Κατα Μαθθαιον 1:1",
			"Κατά Ματθαίον 1:1",
			"Κατά Μαθθαίον 1:1",
			"Ματθαίος 1:1",
			"Μαθθαίος 1:1",
			"Matt 1:1",
			"Ματθ 1:1",
			"Μθ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (grc)", () => {
		assert.equal(p.parse("Κατά Μάρκον 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Μάρκος 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Μάρκ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Μρ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Ευαγγελιον Κατα Μαρκον 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (grc)", () => {
		const samples = [
			"Κατά Μάρκον 1:1",
			"Μάρκος 1:1",
			"Mark 1:1",
			"Μάρκ 1:1",
			"Μρ 1:1",
			"Ευαγγελιον Κατα Μαρκον 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (grc)", () => {
		assert.equal(p.parse("Κατά Λουκάν 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Λουκάς 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Λουκ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Λκ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Ευαγγελιον Κατα Λουκαν 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (grc)", () => {
		const samples = [
			"Κατά Λουκάν 1:1",
			"Λουκάς 1:1",
			"Luke 1:1",
			"Λουκ 1:1",
			"Λκ 1:1",
			"Ευαγγελιον Κατα Λουκαν 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (grc)", () => {
		assert.equal(p.parse("Αʹ Ιωάννη 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Αʹ ᾿Ιω 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Αʹ Ιω 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Αʹ. Ιωάννη 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Αʹ. ᾿Ιω 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Αʹ. Ιω 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ιωαννου Επιστολη Α 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ιωάννου Αʹ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ιωαννου Α 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Α΄ Ιωαννου 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (grc)", () => {
		const samples = [
			"Αʹ Ιωάννη 1:1",
			"Αʹ ᾿Ιω 1:1",
			"Αʹ Ιω 1:1",
			"Αʹ. Ιωάννη 1:1",
			"Αʹ. ᾿Ιω 1:1",
			"Αʹ. Ιω 1:1",
			"Ιωαννου Επιστολη Α 1:1",
			"Ιωάννου Αʹ 1:1",
			"Ιωαννου Α 1:1",
			"1John 1:1",
			"Α΄ Ιωαννου 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (grc)", () => {
		assert.equal(p.parse("Βʹ Ιωάννη 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Βʹ ᾿Ιω 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Βʹ Ιω 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Βʹ. Ιωάννη 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Βʹ. ᾿Ιω 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Βʹ. Ιω 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Ιωαννου Επιστολη Β 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Ιωάννου Βʹ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Ιωαννου Β 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Β΄ Ιωαννου 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (grc)", () => {
		const samples = [
			"Βʹ Ιωάννη 1:1",
			"Βʹ ᾿Ιω 1:1",
			"Βʹ Ιω 1:1",
			"Βʹ. Ιωάννη 1:1",
			"Βʹ. ᾿Ιω 1:1",
			"Βʹ. Ιω 1:1",
			"Ιωαννου Επιστολη Β 1:1",
			"Ιωάννου Βʹ 1:1",
			"Ιωαννου Β 1:1",
			"2John 1:1",
			"Β΄ Ιωαννου 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (grc)", () => {
		assert.equal(p.parse("Γʹ Ιωάννη 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Γʹ ᾿Ιω 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Γʹ Ιω 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Γʹ. Ιωάννη 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Γʹ. ᾿Ιω 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Γʹ. Ιω 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Ιωαννου Επιστολη Γ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Ιωάννου Γʹ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Ιωαννου Γ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Γ΄ Ιωαννου 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (grc)", () => {
		const samples = [
			"Γʹ Ιωάννη 1:1",
			"Γʹ ᾿Ιω 1:1",
			"Γʹ Ιω 1:1",
			"Γʹ. Ιωάννη 1:1",
			"Γʹ. ᾿Ιω 1:1",
			"Γʹ. Ιω 1:1",
			"Ιωαννου Επιστολη Γ 1:1",
			"Ιωάννου Γʹ 1:1",
			"Ιωαννου Γ 1:1",
			"3John 1:1",
			"Γ΄ Ιωαννου 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (grc)", () => {
		assert.equal(p.parse("ΕΥΑΓΓΕΛΙΟΝ ΚΑΤΑ ΙΩΑΝΝΗΝ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Κατά Ιωάννην 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ιωάννης 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ιωάν 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ἰω 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (grc)", () => {
		const samples = [
			"ΕΥΑΓΓΕΛΙΟΝ ΚΑΤΑ ΙΩΑΝΝΗΝ 1:1",
			"Κατά Ιωάννην 1:1",
			"Ιωάννης 1:1",
			"John 1:1",
			"Ιωάν 1:1",
			"Ἰω 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (grc)", () => {
		assert.equal(p.parse("Πράξεις των Αποστόλων 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Πραξεις Αποστολων 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Πράξεις 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Πράξ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Πρξ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (grc)", () => {
		const samples = [
			"Πράξεις των Αποστόλων 1:1",
			"Πραξεις Αποστολων 1:1",
			"Πράξεις 1:1",
			"Acts 1:1",
			"Πράξ 1:1",
			"Πρξ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (grc)", () => {
		assert.equal(p.parse("Προς Ρωμαίους 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ρωμαίους 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ρωμ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("῾Ρω 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (grc)", () => {
		const samples = [
			"Προς Ρωμαίους 1:1",
			"Ρωμαίους 1:1",
			"Rom 1:1",
			"Ρωμ 1:1",
			"῾Ρω 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (grc)", () => {
		assert.equal(p.parse("Αʹ Κορινθίους 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Αʹ Κορ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Αʹ Κο 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Αʹ. Κορινθίους 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Αʹ. Κορ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Αʹ. Κο 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Προς Κορινθίους Αʹ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Προς Κορινθιους Α 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (grc)", () => {
		const samples = [
			"Αʹ Κορινθίους 1:1",
			"Αʹ Κορ 1:1",
			"Αʹ Κο 1:1",
			"Αʹ. Κορινθίους 1:1",
			"Αʹ. Κορ 1:1",
			"Αʹ. Κο 1:1",
			"Προς Κορινθίους Αʹ 1:1",
			"Προς Κορινθιους Α 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (grc)", () => {
		assert.equal(p.parse("Βʹ Κορινθίους 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Βʹ Κορ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Βʹ Κο 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Βʹ. Κορινθίους 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Βʹ. Κορ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Βʹ. Κο 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Προς Κορινθίους Βʹ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Προς Κορινθιους Β 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (grc)", () => {
		const samples = [
			"Βʹ Κορινθίους 1:1",
			"Βʹ Κορ 1:1",
			"Βʹ Κο 1:1",
			"Βʹ. Κορινθίους 1:1",
			"Βʹ. Κορ 1:1",
			"Βʹ. Κο 1:1",
			"Προς Κορινθίους Βʹ 1:1",
			"Προς Κορινθιους Β 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (grc)", () => {
		assert.equal(p.parse("Προς Γαλάτας 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Γαλάτες 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Γαλ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Γα 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (grc)", () => {
		const samples = [
			"Προς Γαλάτας 1:1",
			"Γαλάτες 1:1",
			"Gal 1:1",
			"Γαλ 1:1",
			"Γα 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (grc)", () => {
		assert.equal(p.parse("Προς Εφεσίους 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Εφεσίους 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("᾿Εφ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Εφ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (grc)", () => {
		const samples = [
			"Προς Εφεσίους 1:1",
			"Εφεσίους 1:1",
			"Eph 1:1",
			"᾿Εφ 1:1",
			"Εφ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (grc)", () => {
		assert.equal(p.parse("Προς Φιλιππησίους 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Φιλιππησίους 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Φι 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (grc)", () => {
		const samples = [
			"Προς Φιλιππησίους 1:1",
			"Φιλιππησίους 1:1",
			"Phil 1:1",
			"Φι 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (grc)", () => {
		assert.equal(p.parse("Προς Κολασσαεις 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Προς Κολοσσαείς 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Κολοσσαείς 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Κολ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Κλ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (grc)", () => {
		const samples = [
			"Προς Κολασσαεις 1:1",
			"Προς Κολοσσαείς 1:1",
			"Κολοσσαείς 1:1",
			"Col 1:1",
			"Κολ 1:1",
			"Κλ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (grc)", () => {
		assert.equal(p.parse("Αʹ Θεσσαλονικείς 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Αʹ Θεσ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Αʹ Θε 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Αʹ. Θεσσαλονικείς 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Αʹ. Θεσ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Αʹ. Θε 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Προς Θεσσαλονικείς Αʹ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Προς Θεσσαλονικεις Α 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (grc)", () => {
		const samples = [
			"Αʹ Θεσσαλονικείς 1:1",
			"Αʹ Θεσ 1:1",
			"Αʹ Θε 1:1",
			"Αʹ. Θεσσαλονικείς 1:1",
			"Αʹ. Θεσ 1:1",
			"Αʹ. Θε 1:1",
			"Προς Θεσσαλονικείς Αʹ 1:1",
			"Προς Θεσσαλονικεις Α 1:1",
			"1Thess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (grc)", () => {
		assert.equal(p.parse("Βʹ Θεσσαλονικείς 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Βʹ Θεσ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Βʹ Θε 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Βʹ. Θεσσαλονικείς 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Βʹ. Θεσ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Βʹ. Θε 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Προς Θεσσαλονικείς Βʹ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Προς Θεσσαλονικεις Β 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (grc)", () => {
		const samples = [
			"Βʹ Θεσσαλονικείς 1:1",
			"Βʹ Θεσ 1:1",
			"Βʹ Θε 1:1",
			"Βʹ. Θεσσαλονικείς 1:1",
			"Βʹ. Θεσ 1:1",
			"Βʹ. Θε 1:1",
			"Προς Θεσσαλονικείς Βʹ 1:1",
			"Προς Θεσσαλονικεις Β 1:1",
			"2Thess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (grc)", () => {
		assert.equal(p.parse("Αʹ Τιμόθεο 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Αʹ Τιμ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Αʹ Τι 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Αʹ. Τιμόθεο 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Αʹ. Τιμ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Αʹ. Τι 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Προς Τιμόθεον Αʹ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Προς Τιμοθεον Α 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Α΄ Προς Τιμοθεον 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (grc)", () => {
		const samples = [
			"Αʹ Τιμόθεο 1:1",
			"Αʹ Τιμ 1:1",
			"Αʹ Τι 1:1",
			"Αʹ. Τιμόθεο 1:1",
			"Αʹ. Τιμ 1:1",
			"Αʹ. Τι 1:1",
			"Προς Τιμόθεον Αʹ 1:1",
			"Προς Τιμοθεον Α 1:1",
			"1Tim 1:1",
			"Α΄ Προς Τιμοθεον 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (grc)", () => {
		assert.equal(p.parse("Βʹ Τιμόθεο 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Βʹ Τιμ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Βʹ Τι 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Βʹ. Τιμόθεο 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Βʹ. Τιμ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Βʹ. Τι 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Προς Τιμόθεον Βʹ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Προς Τιμοθεον Β 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Β΄ Προς Τιμοθεον 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (grc)", () => {
		const samples = [
			"Βʹ Τιμόθεο 1:1",
			"Βʹ Τιμ 1:1",
			"Βʹ Τι 1:1",
			"Βʹ. Τιμόθεο 1:1",
			"Βʹ. Τιμ 1:1",
			"Βʹ. Τι 1:1",
			"Προς Τιμόθεον Βʹ 1:1",
			"Προς Τιμοθεον Β 1:1",
			"2Tim 1:1",
			"Β΄ Προς Τιμοθεον 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (grc)", () => {
		assert.equal(p.parse("Προς Τίτον 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Τίτο 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Τίτ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Ττ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (grc)", () => {
		const samples = [
			"Προς Τίτον 1:1",
			"Titus 1:1",
			"Τίτο 1:1",
			"Τίτ 1:1",
			"Ττ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (grc)", () => {
		assert.equal(p.parse("Προς Φιλήμονα 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Φιλήμονα 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Φλμ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (grc)", () => {
		const samples = [
			"Προς Φιλήμονα 1:1",
			"Φιλήμονα 1:1",
			"Phlm 1:1",
			"Φλμ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (grc)", () => {
		assert.equal(p.parse("Προς Εβραίους 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Εβραίους 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Εβρ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ἑβ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (grc)", () => {
		const samples = [
			"Προς Εβραίους 1:1",
			"Εβραίους 1:1",
			"Heb 1:1",
			"Εβρ 1:1",
			"Ἑβ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (grc)", () => {
		assert.equal(p.parse("Ιακωβου Επιστολη 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ιακώβου 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("᾿Ια 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (grc)", () => {
		const samples = [
			"Ιακωβου Επιστολη 1:1",
			"Ιακώβου 1:1",
			"Jas 1:1",
			"᾿Ια 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (grc)", () => {
		assert.equal(p.parse("Αʹ Πέτρου 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Αʹ Πέτρ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Αʹ Πέτ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Αʹ Πέ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Αʹ Πε 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Αʹ. Πέτρου 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Αʹ. Πέτρ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Αʹ. Πέτ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Αʹ. Πέ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Αʹ. Πε 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Πετρου Επιστολη Α 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Πέτρου Αʹ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Πετρου Α 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (grc)", () => {
		const samples = [
			"Αʹ Πέτρου 1:1",
			"Αʹ Πέτρ 1:1",
			"Αʹ Πέτ 1:1",
			"Αʹ Πέ 1:1",
			"Αʹ Πε 1:1",
			"Αʹ. Πέτρου 1:1",
			"Αʹ. Πέτρ 1:1",
			"Αʹ. Πέτ 1:1",
			"Αʹ. Πέ 1:1",
			"Αʹ. Πε 1:1",
			"Πετρου Επιστολη Α 1:1",
			"Πέτρου Αʹ 1:1",
			"Πετρου Α 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (grc)", () => {
		assert.equal(p.parse("Βʹ Πέτρου 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Βʹ Πέτρ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Βʹ Πέτ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Βʹ Πέ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Βʹ Πε 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Βʹ. Πέτρου 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Βʹ. Πέτρ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Βʹ. Πέτ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Βʹ. Πέ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Βʹ. Πε 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Πετρου Επιστολη Β 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Πέτρου Βʹ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Πετρου Β 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (grc)", () => {
		const samples = [
			"Βʹ Πέτρου 1:1",
			"Βʹ Πέτρ 1:1",
			"Βʹ Πέτ 1:1",
			"Βʹ Πέ 1:1",
			"Βʹ Πε 1:1",
			"Βʹ. Πέτρου 1:1",
			"Βʹ. Πέτρ 1:1",
			"Βʹ. Πέτ 1:1",
			"Βʹ. Πέ 1:1",
			"Βʹ. Πε 1:1",
			"Πετρου Επιστολη Β 1:1",
			"Πέτρου Βʹ 1:1",
			"Πετρου Β 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (grc)", () => {
		assert.equal(p.parse("Ιουδα Επιστολη 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Ιούδα 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("᾿Ιδ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (grc)", () => {
		const samples = [
			"Ιουδα Επιστολη 1:1",
			"Ιούδα 1:1",
			"Jude 1:1",
			"᾿Ιδ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (grc)", () => {
		assert.equal(p.parse("Τωβίτ 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Τωβ 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (grc)", () => {
		const samples = [
			"Τωβίτ 1:1",
			"Tob 1:1",
			"Τωβ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (grc)", () => {
		assert.equal(p.parse("Ιουδίθ 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Ιδθ 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (grc)", () => {
		const samples = [
			"Ιουδίθ 1:1",
			"Jdt 1:1",
			"Ιδθ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (grc)", () => {
		assert.equal(p.parse("Βαρούχ 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Βαρ 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Βρ 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (grc)", () => {
		const samples = [
			"Βαρούχ 1:1",
			"Bar 1:1",
			"Βαρ 1:1",
			"Βρ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (grc)", () => {
		assert.equal(p.parse("Σουσάννα 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Σωσάννα 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Σουσ 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (grc)", () => {
		const samples = [
			"Σουσάννα 1:1",
			"Σωσάννα 1:1",
			"Σουσ 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (grc)", () => {
		assert.equal(p.parse("Αʹ Μακκαβαίων 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Αʹ Μακκ 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Αʹ. Μακκαβαίων 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Αʹ. Μακκ 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Μακκαβαίων Αʹ 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (grc)", () => {
		const samples = [
			"Αʹ Μακκαβαίων 1:1",
			"Αʹ Μακκ 1:1",
			"Αʹ. Μακκαβαίων 1:1",
			"Αʹ. Μακκ 1:1",
			"Μακκαβαίων Αʹ 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (grc)", () => {
		assert.equal(p.parse("Βʹ Μακκαβαίων 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Βʹ Μακκ 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Βʹ. Μακκαβαίων 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Βʹ. Μακκ 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Μακκαβαίων Βʹ 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (grc)", () => {
		const samples = [
			"Βʹ Μακκαβαίων 1:1",
			"Βʹ Μακκ 1:1",
			"Βʹ. Μακκαβαίων 1:1",
			"Βʹ. Μακκ 1:1",
			"Μακκαβαίων Βʹ 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (grc)", () => {
		assert.equal(p.parse("Γʹ Μακκαβαίων 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Γʹ Μακκ 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Γʹ. Μακκαβαίων 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Γʹ. Μακκ 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Μακκαβαίων Γʹ 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (grc)", () => {
		const samples = [
			"Γʹ Μακκαβαίων 1:1",
			"Γʹ Μακκ 1:1",
			"Γʹ. Μακκαβαίων 1:1",
			"Γʹ. Μακκ 1:1",
			"Μακκαβαίων Γʹ 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (grc)", () => {
		assert.equal(p.parse("Δʹ Μακκαβαίων 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Δʹ Μακκ 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Δʹ. Μακκαβαίων 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Δʹ. Μακκ 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("Μακκαβαίων Δʹ 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (grc)", () => {
		const samples = [
			"Δʹ Μακκαβαίων 1:1",
			"Δʹ Μακκ 1:1",
			"Δʹ. Μακκαβαίων 1:1",
			"Δʹ. Μακκ 1:1",
			"Μακκαβαίων Δʹ 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (grc)", () => {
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
describe("Parser helper should handle chapters (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (grc)", () => {
		assert.equal(p.parse("Titus 1:1, κεφάλαια 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 κεφάλαια 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, κεφάλαιον 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 κεφάλαιον 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, κεφάλαιο 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 κεφάλαιο 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, κεφ. 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 κεφ. 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, κεφ 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 κεφ 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (grc)", () => {
		assert.equal(p.parse("Exod 1:1 στίχος 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm στίχος 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 στίχοι 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm στίχοι 6").osis(), "Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 στίχοσ 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm στίχοσ 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (grc)", () => {
		assert.equal(p.parse("Exod 1:1 και 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 και 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (grc)", () => {
		assert.equal(p.parse("Ps 3 ο τίτλος, 4:2, 5:ο τίτλος").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
		assert.equal(p.parse("Ps 3 ο τίτλοσ, 4:2, 5:ο τίτλοσ").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
		assert.equal(p.parse("Ps 3 τίτλος, 4:2, 5:τίτλος").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
		assert.equal(p.parse("Ps 3 τίτλοσ, 4:2, 5:τίτλοσ").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (grc)", () => {
		assert.equal(p.parse("Rev 3και μετά, 4:2και μετά").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (grc)", () => {
		assert.deepEqual(p.parse("Lev 1 (SEPTUAGINT)").osis_and_translations(), [["Lev.1","SEPTUAGINT"]]);
		assert.deepEqual(p.parse("Lev 1 (SEPT)").osis_and_translations(), [["Lev.1","SEPT"]]);
	});
});
describe("Parser helper should handle book ranges (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (grc)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Αʹ Ιωάννη - Γʹ Ιωάννη").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Αʹ Ιωάννη – Γʹ Ιωάννη").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Αʹ Ιωάννη — Γʹ Ιωάννη").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (grc)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
describe("Custom tests (grc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle Greek verse letters", () => {
		assert.equal(p.parse("Γε 1:1β, 2").osis(), "Gen.1.1-Gen.1.2");
		assert.equal(p.parse("Γε 1:1α").osis(), "Gen.1.1");
		assert.deepEqual(p.parse("Γε 1:1α").osis_and_indices().map((found) => found.indices), [[0,7]]);
	});
});
