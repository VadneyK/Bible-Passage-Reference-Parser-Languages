import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ell.js";

describe("Localized book Gen (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ell)", () => {
		assert.equal(p.parse("Γενεσις 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Γεν 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ell)", () => {
		const samples = [
			"Γενεσις 1:1",
			"Γεν 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ell)", () => {
		assert.equal(p.parse("Εξοδος 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Εξ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ell)", () => {
		const samples = [
			"Εξοδος 1:1",
			"Εξ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ell)", () => {
		assert.equal(p.parse("Λευιτικον 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Λευ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ell)", () => {
		const samples = [
			"Λευιτικον 1:1",
			"Λευ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ell)", () => {
		assert.equal(p.parse("Αριθμοι 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Αρ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ell)", () => {
		const samples = [
			"Αριθμοι 1:1",
			"Αρ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (ell)", () => {
		assert.equal(p.parse("Σοφια Σειραχ 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Σειρ 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (ell)", () => {
		const samples = [
			"Σοφια Σειραχ 1:1",
			"Σειρ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (ell)", () => {
		assert.equal(p.parse("Σοφια Σολομωντος 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Σολ 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (ell)", () => {
		const samples = [
			"Σοφια Σολομωντος 1:1",
			"Σολ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ell)", () => {
		assert.equal(p.parse("Θρηνοι 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Θρ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ell)", () => {
		const samples = [
			"Θρηνοι 1:1",
			"Θρ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (ell)", () => {
		assert.equal(p.parse("Επιστολη Ιερεμιου 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("ΕπΙ 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (ell)", () => {
		const samples = [
			"Επιστολη Ιερεμιου 1:1",
			"ΕπΙ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ell)", () => {
		assert.equal(p.parse("Αποκαλυψη Του Ιωαννου 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Αποκαλυψις Ιωαννου 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Αποκαλυψη Ιωαννου 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Απ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ell)", () => {
		const samples = [
			"Αποκαλυψη Του Ιωαννου 1:1",
			"Αποκαλυψις Ιωαννου 1:1",
			"Αποκαλυψη Ιωαννου 1:1",
			"Απ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ell)", () => {
		assert.equal(p.parse("Δευτερονομιον 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Δτ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ell)", () => {
		const samples = [
			"Δευτερονομιον 1:1",
			"Δτ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ell)", () => {
		assert.equal(p.parse("Ιησους Του Ναυη 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ιησ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ell)", () => {
		const samples = [
			"Ιησους Του Ναυη 1:1",
			"Ιησ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ell)", () => {
		assert.equal(p.parse("Κριται 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Κρ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ell)", () => {
		const samples = [
			"Κριται 1:1",
			"Κρ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ell)", () => {
		assert.equal(p.parse("Ρουθ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ell)", () => {
		const samples = [
			"Ρουθ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ell)", () => {
		assert.equal(p.parse("Ησαϊας 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ησ 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ell)", () => {
		const samples = [
			"Ησαϊας 1:1",
			"Ησ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ell)", () => {
		assert.equal(p.parse("Α΄ Σαμουηλ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Α΄ Σαμ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Α΄. Σαμουηλ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Α΄. Σαμ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Πρωτη Σαμουηλ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Πρωτη Σαμ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Πρωτη. Σαμουηλ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Πρωτη. Σαμ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Βασιλειων Α΄ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Α΄ Σαμουηλ (ή Βασιλειων Α΄) 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ell)", () => {
		const samples = [
			"Α΄ Σαμουηλ 1:1",
			"Α΄ Σαμ 1:1",
			"Α΄. Σαμουηλ 1:1",
			"Α΄. Σαμ 1:1",
			"Πρωτη Σαμουηλ 1:1",
			"Πρωτη Σαμ 1:1",
			"Πρωτη. Σαμουηλ 1:1",
			"Πρωτη. Σαμ 1:1",
			"Βασιλειων Α΄ 1:1",
			"Α΄ Σαμουηλ (ή Βασιλειων Α΄) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ell)", () => {
		assert.equal(p.parse("Α΄ Βασιλεων 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Α΄ Βασ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Α΄. Βασιλεων 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Α΄. Βασ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Πρωτη Βασιλεων 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Πρωτη Βασ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Πρωτη. Βασιλεων 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Πρωτη. Βασ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Ή Βασιλειων Γ΄ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Α΄ Βασιλεων (ή Βασιλειων Γ΄) 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ell)", () => {
		const samples = [
			"Α΄ Βασιλεων 1:1",
			"Α΄ Βασ 1:1",
			"Α΄. Βασιλεων 1:1",
			"Α΄. Βασ 1:1",
			"Πρωτη Βασιλεων 1:1",
			"Πρωτη Βασ 1:1",
			"Πρωτη. Βασιλεων 1:1",
			"Πρωτη. Βασ 1:1",
			"Ή Βασιλειων Γ΄ 1:1",
			"Α΄ Βασιλεων (ή Βασιλειων Γ΄) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ell)", () => {
		assert.equal(p.parse("Β΄ Βασιλεων 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Β΄ Βασ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Β΄ Δ΄ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Β΄. Βασιλεων 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Β΄. Βασ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Β΄. Δ΄ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Βασιλειων Βασιλεων 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Βασιλειων Βασ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Βασιλειων Δ΄ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Βασιλειων. Βασιλεων 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Βασιλειων. Βασ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Βασιλειων. Δ΄ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Δευτερη Βασιλεων 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Δευτερη Βασ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Δευτερη Δ΄ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Δευτερη. Βασιλεων 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Δευτερη. Βασ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Δευτερη. Δ΄ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Β΄ Βασιλεων (ή Βασιλειων Δ΄) 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ell)", () => {
		const samples = [
			"Β΄ Βασιλεων 1:1",
			"Β΄ Βασ 1:1",
			"Β΄ Δ΄ 1:1",
			"Β΄. Βασιλεων 1:1",
			"Β΄. Βασ 1:1",
			"Β΄. Δ΄ 1:1",
			"Βασιλειων Βασιλεων 1:1",
			"Βασιλειων Βασ 1:1",
			"Βασιλειων Δ΄ 1:1",
			"Βασιλειων. Βασιλεων 1:1",
			"Βασιλειων. Βασ 1:1",
			"Βασιλειων. Δ΄ 1:1",
			"Δευτερη Βασιλεων 1:1",
			"Δευτερη Βασ 1:1",
			"Δευτερη Δ΄ 1:1",
			"Δευτερη. Βασιλεων 1:1",
			"Δευτερη. Βασ 1:1",
			"Δευτερη. Δ΄ 1:1",
			"Β΄ Βασιλεων (ή Βασιλειων Δ΄) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ell)", () => {
		assert.equal(p.parse("Α΄ Χρονικων 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Α΄ Χρ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Α΄. Χρονικων 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Α΄. Χρ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Πρωτη Χρονικων 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Πρωτη Χρ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Πρωτη. Χρονικων 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Πρωτη. Χρ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Παραλειπομενων Α΄ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Α΄ Χρονικων (ή Παραλειπομενων Α΄) 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ell)", () => {
		const samples = [
			"Α΄ Χρονικων 1:1",
			"Α΄ Χρ 1:1",
			"Α΄. Χρονικων 1:1",
			"Α΄. Χρ 1:1",
			"Πρωτη Χρονικων 1:1",
			"Πρωτη Χρ 1:1",
			"Πρωτη. Χρονικων 1:1",
			"Πρωτη. Χρ 1:1",
			"Παραλειπομενων Α΄ 1:1",
			"Α΄ Χρονικων (ή Παραλειπομενων Α΄) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ell)", () => {
		assert.equal(p.parse("Β΄ Χρονικων 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Β΄ Χρ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Β΄. Χρονικων 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Β΄. Χρ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Βασιλειων Χρονικων 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Βασιλειων Χρ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Βασιλειων. Χρονικων 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Βασιλειων. Χρ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Δευτερη Χρονικων 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Δευτερη Χρ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Δευτερη. Χρονικων 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Δευτερη. Χρ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Παραλειπομενων Β΄ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Β΄ Χρονικων (ή Παραλειπομενων Β΄) 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ell)", () => {
		const samples = [
			"Β΄ Χρονικων 1:1",
			"Β΄ Χρ 1:1",
			"Β΄. Χρονικων 1:1",
			"Β΄. Χρ 1:1",
			"Βασιλειων Χρονικων 1:1",
			"Βασιλειων Χρ 1:1",
			"Βασιλειων. Χρονικων 1:1",
			"Βασιλειων. Χρ 1:1",
			"Δευτερη Χρονικων 1:1",
			"Δευτερη Χρ 1:1",
			"Δευτερη. Χρονικων 1:1",
			"Δευτερη. Χρ 1:1",
			"Παραλειπομενων Β΄ 1:1",
			"Β΄ Χρονικων (ή Παραλειπομενων Β΄) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ell)", () => {
		assert.equal(p.parse("Β΄ Εσδρας 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Εσδρας 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Εσδ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Εσδρας (ή Β΄ Εσδρας) 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ell)", () => {
		const samples = [
			"Β΄ Εσδρας 1:1",
			"Εσδρας 1:1",
			"Εσδ 1:1",
			"Εσδρας (ή Β΄ Εσδρας) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (ell)", () => {
		assert.equal(p.parse("Α΄ Εσδρας 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Α΄ Εσδ 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Α΄. Εσδρας 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Α΄. Εσδ 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Πρωτη Εσδρας 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Πρωτη Εσδ 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Πρωτη. Εσδρας 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Πρωτη. Εσδ 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (ell)", () => {
		const samples = [
			"Α΄ Εσδρας 1:1",
			"Α΄ Εσδ 1:1",
			"Α΄. Εσδρας 1:1",
			"Α΄. Εσδ 1:1",
			"Πρωτη Εσδρας 1:1",
			"Πρωτη Εσδ 1:1",
			"Πρωτη. Εσδρας 1:1",
			"Πρωτη. Εσδ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ell)", () => {
		assert.equal(p.parse("Νεεμιας 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Νε 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ell)", () => {
		const samples = [
			"Νεεμιας 1:1",
			"Νε 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ell)", () => {
		assert.equal(p.parse("Ιωβ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ell)", () => {
		const samples = [
			"Ιωβ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ell)", () => {
		assert.equal(p.parse("Ψαλμοι 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ψλ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ψαλμός 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ψαλμοί 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ell)", () => {
		const samples = [
			"Ψαλμοι 1:1",
			"Ψλ 1:1",
			"Ψαλμός 1:1",
			"Ψαλμοί 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ell)", () => {
		assert.equal(p.parse("Παροιμιαι 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Παρ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ell)", () => {
		const samples = [
			"Παροιμιαι 1:1",
			"Παρ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ell)", () => {
		assert.equal(p.parse("Εκκλησιαστης 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Εκ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ell)", () => {
		const samples = [
			"Εκκλησιαστης 1:1",
			"Εκ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ell)", () => {
		assert.equal(p.parse("Ασμα Ασματων 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ασμ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ell)", () => {
		const samples = [
			"Ασμα Ασματων 1:1",
			"Ασμ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ell)", () => {
		assert.equal(p.parse("Ιερεμιας 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ιερ 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ell)", () => {
		const samples = [
			"Ιερεμιας 1:1",
			"Ιερ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ell)", () => {
		assert.equal(p.parse("Ιεζεκιηλ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ιεζ 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ell)", () => {
		const samples = [
			"Ιεζεκιηλ 1:1",
			"Ιεζ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ell)", () => {
		assert.equal(p.parse("Ωσηε 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ωσ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ell)", () => {
		const samples = [
			"Ωσηε 1:1",
			"Ωσ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ell)", () => {
		assert.equal(p.parse("Ιωηλ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Ιλ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ell)", () => {
		const samples = [
			"Ιωηλ 1:1",
			"Ιλ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ell)", () => {
		assert.equal(p.parse("Αμως 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Αμ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ell)", () => {
		const samples = [
			"Αμως 1:1",
			"Αμ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ell)", () => {
		assert.equal(p.parse("Οβδιου 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Οβδ 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ell)", () => {
		const samples = [
			"Οβδιου 1:1",
			"Οβδ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ell)", () => {
		assert.equal(p.parse("Ιωνας 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Ιων 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ell)", () => {
		const samples = [
			"Ιωνας 1:1",
			"Ιων 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ell)", () => {
		assert.equal(p.parse("Μιχαιας 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Μιχ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ell)", () => {
		const samples = [
			"Μιχαιας 1:1",
			"Μιχ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ell)", () => {
		assert.equal(p.parse("Ναουμ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Νμ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ell)", () => {
		const samples = [
			"Ναουμ 1:1",
			"Νμ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ell)", () => {
		assert.equal(p.parse("Αββακουμ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Αβ 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ell)", () => {
		const samples = [
			"Αββακουμ 1:1",
			"Αβ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ell)", () => {
		assert.equal(p.parse("Σοφονιας 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Σφν 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ell)", () => {
		const samples = [
			"Σοφονιας 1:1",
			"Σφν 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ell)", () => {
		assert.equal(p.parse("Αγγαιος 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Αγγ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ell)", () => {
		const samples = [
			"Αγγαιος 1:1",
			"Αγγ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ell)", () => {
		assert.equal(p.parse("Ζαχαριας 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Ζαχ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ell)", () => {
		const samples = [
			"Ζαχαριας 1:1",
			"Ζαχ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ell)", () => {
		assert.equal(p.parse("Μαλαχιας 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Μαλ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ell)", () => {
		const samples = [
			"Μαλαχιας 1:1",
			"Μαλ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ell)", () => {
		assert.equal(p.parse("Το Κατα Ματθαιον Ευαγγελιο 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Κατα Ματθαιον 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Μτ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ell)", () => {
		const samples = [
			"Το Κατα Ματθαιον Ευαγγελιο 1:1",
			"Κατα Ματθαιον 1:1",
			"Μτ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ell)", () => {
		assert.equal(p.parse("Το Κατα Μαρκον Ευαγγελιο 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Κατα Μαρκον 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Μκ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ell)", () => {
		const samples = [
			"Το Κατα Μαρκον Ευαγγελιο 1:1",
			"Κατα Μαρκον 1:1",
			"Μκ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ell)", () => {
		assert.equal(p.parse("Το Κατα Λουκαν Ευαγγελιο 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Κατα Λουκαν 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lucan 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Λκ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ell)", () => {
		const samples = [
			"Το Κατα Λουκαν Ευαγγελιο 1:1",
			"Κατα Λουκαν 1:1",
			"Lucan 1:1",
			"Λκ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ell)", () => {
		assert.equal(p.parse("Τριτη Επιστολη Ιωαννου 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Γ΄ Ιωαννου 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Γ΄ Ιω 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Γ΄. Ιωαννου 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Γ΄. Ιω 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ell)", () => {
		const samples = [
			"Τριτη Επιστολη Ιωαννου 1:1",
			"Γ΄ Ιωαννου 1:1",
			"Γ΄ Ιω 1:1",
			"Γ΄. Ιωαννου 1:1",
			"Γ΄. Ιω 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ell)", () => {
		assert.equal(p.parse("Α΄ Επιστολη Ιωαννου 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Α΄ Ιωαννου 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Α΄ Ιω 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Α΄. Επιστολη Ιωαννου 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Α΄. Ιωαννου 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Α΄. Ιω 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Πρωτη Επιστολη Ιωαννου 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Πρωτη Ιωαννου 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Πρωτη Ιω 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Πρωτη. Επιστολη Ιωαννου 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Πρωτη. Ιωαννου 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Πρωτη. Ιω 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ell)", () => {
		const samples = [
			"Α΄ Επιστολη Ιωαννου 1:1",
			"Α΄ Ιωαννου 1:1",
			"Α΄ Ιω 1:1",
			"Α΄. Επιστολη Ιωαννου 1:1",
			"Α΄. Ιωαννου 1:1",
			"Α΄. Ιω 1:1",
			"Πρωτη Επιστολη Ιωαννου 1:1",
			"Πρωτη Ιωαννου 1:1",
			"Πρωτη Ιω 1:1",
			"Πρωτη. Επιστολη Ιωαννου 1:1",
			"Πρωτη. Ιωαννου 1:1",
			"Πρωτη. Ιω 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ell)", () => {
		assert.equal(p.parse("Β΄ Επιστολη Ιωαννου 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Β΄ Ιωαννου 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Β΄ Ιω 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Β΄. Επιστολη Ιωαννου 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Β΄. Ιωαννου 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Β΄. Ιω 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Βασιλειων Επιστολη Ιωαννου 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Βασιλειων Ιωαννου 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Βασιλειων Ιω 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Βασιλειων. Επιστολη Ιωαννου 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Βασιλειων. Ιωαννου 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Βασιλειων. Ιω 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Δευτερη Επιστολη Ιωαννου 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Δευτερη Ιωαννου 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Δευτερη Ιω 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Δευτερη. Επιστολη Ιωαννου 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Δευτερη. Ιωαννου 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Δευτερη. Ιω 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ell)", () => {
		const samples = [
			"Β΄ Επιστολη Ιωαννου 1:1",
			"Β΄ Ιωαννου 1:1",
			"Β΄ Ιω 1:1",
			"Β΄. Επιστολη Ιωαννου 1:1",
			"Β΄. Ιωαννου 1:1",
			"Β΄. Ιω 1:1",
			"Βασιλειων Επιστολη Ιωαννου 1:1",
			"Βασιλειων Ιωαννου 1:1",
			"Βασιλειων Ιω 1:1",
			"Βασιλειων. Επιστολη Ιωαννου 1:1",
			"Βασιλειων. Ιωαννου 1:1",
			"Βασιλειων. Ιω 1:1",
			"Δευτερη Επιστολη Ιωαννου 1:1",
			"Δευτερη Ιωαννου 1:1",
			"Δευτερη Ιω 1:1",
			"Δευτερη. Επιστολη Ιωαννου 1:1",
			"Δευτερη. Ιωαννου 1:1",
			"Δευτερη. Ιω 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ell)", () => {
		assert.equal(p.parse("Το Κατα Ιωαννην Ευαγγελιο 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Κατα Ιωαννην 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ιω 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ell)", () => {
		const samples = [
			"Το Κατα Ιωαννην Ευαγγελιο 1:1",
			"Κατα Ιωαννην 1:1",
			"Ιω 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ell)", () => {
		assert.equal(p.parse("Πραξεις Των Αποστολων 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Πραξεις Αποστολων 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Praxis 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Πραξ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ell)", () => {
		const samples = [
			"Πραξεις Των Αποστολων 1:1",
			"Πραξεις Αποστολων 1:1",
			"Praxis 1:1",
			"Πραξ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ell)", () => {
		assert.equal(p.parse("Επιστολη Προς Ρωμαιους 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Προς Ρωμαιους 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ρωμ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ell)", () => {
		const samples = [
			"Επιστολη Προς Ρωμαιους 1:1",
			"Προς Ρωμαιους 1:1",
			"Ρωμ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ell)", () => {
		assert.equal(p.parse("Α΄ Επιστολη Προς Κορινθιους 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Α΄ Κορ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Α΄. Επιστολη Προς Κορινθιους 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Α΄. Κορ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Πρωτη Επιστολη Προς Κορινθιους 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Πρωτη Κορ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Πρωτη. Επιστολη Προς Κορινθιους 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Πρωτη. Κορ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Προς Κορινθιους Α΄ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ell)", () => {
		const samples = [
			"Α΄ Επιστολη Προς Κορινθιους 1:1",
			"Α΄ Κορ 1:1",
			"Α΄. Επιστολη Προς Κορινθιους 1:1",
			"Α΄. Κορ 1:1",
			"Πρωτη Επιστολη Προς Κορινθιους 1:1",
			"Πρωτη Κορ 1:1",
			"Πρωτη. Επιστολη Προς Κορινθιους 1:1",
			"Πρωτη. Κορ 1:1",
			"Προς Κορινθιους Α΄ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ell)", () => {
		assert.equal(p.parse("Β΄ Επιστολη Προς Κορινθιους 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Β΄ Κορ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Β΄. Επιστολη Προς Κορινθιους 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Β΄. Κορ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Βασιλειων Επιστολη Προς Κορινθιους 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Βασιλειων Κορ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Βασιλειων. Επιστολη Προς Κορινθιους 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Βασιλειων. Κορ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Δευτερη Επιστολη Προς Κορινθιους 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Δευτερη Κορ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Δευτερη. Επιστολη Προς Κορινθιους 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Δευτερη. Κορ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Προς Κορινθιους Β΄ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ell)", () => {
		const samples = [
			"Β΄ Επιστολη Προς Κορινθιους 1:1",
			"Β΄ Κορ 1:1",
			"Β΄. Επιστολη Προς Κορινθιους 1:1",
			"Β΄. Κορ 1:1",
			"Βασιλειων Επιστολη Προς Κορινθιους 1:1",
			"Βασιλειων Κορ 1:1",
			"Βασιλειων. Επιστολη Προς Κορινθιους 1:1",
			"Βασιλειων. Κορ 1:1",
			"Δευτερη Επιστολη Προς Κορινθιους 1:1",
			"Δευτερη Κορ 1:1",
			"Δευτερη. Επιστολη Προς Κορινθιους 1:1",
			"Δευτερη. Κορ 1:1",
			"Προς Κορινθιους Β΄ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ell)", () => {
		assert.equal(p.parse("Επιστολη Προς Κολοσσαεις 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Προς Κολοσσαεις 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Κολ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ell)", () => {
		const samples = [
			"Επιστολη Προς Κολοσσαεις 1:1",
			"Προς Κολοσσαεις 1:1",
			"Κολ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ell)", () => {
		assert.equal(p.parse("Επιστολη Προς Γαλατας 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Προς Γαλατας 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Γαλ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ell)", () => {
		const samples = [
			"Επιστολη Προς Γαλατας 1:1",
			"Προς Γαλατας 1:1",
			"Γαλ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ell)", () => {
		assert.equal(p.parse("Επιστολη Προς Εφεσιους 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Προς Εφεσιους 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Εφ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ell)", () => {
		const samples = [
			"Επιστολη Προς Εφεσιους 1:1",
			"Προς Εφεσιους 1:1",
			"Εφ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ell)", () => {
		assert.equal(p.parse("Επιστολη Προς Φιλιππησιους 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Προς Φιλιππησιους 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Φιλ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ell)", () => {
		const samples = [
			"Επιστολη Προς Φιλιππησιους 1:1",
			"Προς Φιλιππησιους 1:1",
			"Φιλ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ell)", () => {
		assert.equal(p.parse("Α΄ Επιστολη Προς Θεσσαλονικεις 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Α΄ Θεσ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Α΄. Επιστολη Προς Θεσσαλονικεις 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Α΄. Θεσ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Πρωτη Επιστολη Προς Θεσσαλονικεις 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Πρωτη Θεσ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Πρωτη. Επιστολη Προς Θεσσαλονικεις 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Πρωτη. Θεσ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Προς Θεσσαλονικεις Α΄ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ell)", () => {
		const samples = [
			"Α΄ Επιστολη Προς Θεσσαλονικεις 1:1",
			"Α΄ Θεσ 1:1",
			"Α΄. Επιστολη Προς Θεσσαλονικεις 1:1",
			"Α΄. Θεσ 1:1",
			"Πρωτη Επιστολη Προς Θεσσαλονικεις 1:1",
			"Πρωτη Θεσ 1:1",
			"Πρωτη. Επιστολη Προς Θεσσαλονικεις 1:1",
			"Πρωτη. Θεσ 1:1",
			"Προς Θεσσαλονικεις Α΄ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ell)", () => {
		assert.equal(p.parse("Β΄ Επιστολη Προς Θεσσαλονικεις 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Β΄ Θεσ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Β΄. Επιστολη Προς Θεσσαλονικεις 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Β΄. Θεσ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Βασιλειων Επιστολη Προς Θεσσαλονικεις 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Βασιλειων Θεσ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Βασιλειων. Επιστολη Προς Θεσσαλονικεις 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Βασιλειων. Θεσ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Δευτερη Επιστολη Προς Θεσσαλονικεις 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Δευτερη Θεσ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Δευτερη. Επιστολη Προς Θεσσαλονικεις 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Δευτερη. Θεσ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Προς Θεσσαλονικεις Β΄ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ell)", () => {
		const samples = [
			"Β΄ Επιστολη Προς Θεσσαλονικεις 1:1",
			"Β΄ Θεσ 1:1",
			"Β΄. Επιστολη Προς Θεσσαλονικεις 1:1",
			"Β΄. Θεσ 1:1",
			"Βασιλειων Επιστολη Προς Θεσσαλονικεις 1:1",
			"Βασιλειων Θεσ 1:1",
			"Βασιλειων. Επιστολη Προς Θεσσαλονικεις 1:1",
			"Βασιλειων. Θεσ 1:1",
			"Δευτερη Επιστολη Προς Θεσσαλονικεις 1:1",
			"Δευτερη Θεσ 1:1",
			"Δευτερη. Επιστολη Προς Θεσσαλονικεις 1:1",
			"Δευτερη. Θεσ 1:1",
			"Προς Θεσσαλονικεις Β΄ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ell)", () => {
		assert.equal(p.parse("Β΄ Σαμουηλ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Β΄ Σαμ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Β΄ Β΄ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Β΄. Σαμουηλ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Β΄. Σαμ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Β΄. Β΄ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Βασιλειων Σαμουηλ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Βασιλειων Σαμ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Βασιλειων Β΄ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Βασιλειων. Σαμουηλ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Βασιλειων. Σαμ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Βασιλειων. Β΄ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Δευτερη Σαμουηλ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Δευτερη Σαμ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Δευτερη Β΄ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Δευτερη. Σαμουηλ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Δευτερη. Σαμ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Δευτερη. Β΄ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Β΄ Σαμουηλ (ή Βασιλειων Β΄) 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ell)", () => {
		const samples = [
			"Β΄ Σαμουηλ 1:1",
			"Β΄ Σαμ 1:1",
			"Β΄ Β΄ 1:1",
			"Β΄. Σαμουηλ 1:1",
			"Β΄. Σαμ 1:1",
			"Β΄. Β΄ 1:1",
			"Βασιλειων Σαμουηλ 1:1",
			"Βασιλειων Σαμ 1:1",
			"Βασιλειων Β΄ 1:1",
			"Βασιλειων. Σαμουηλ 1:1",
			"Βασιλειων. Σαμ 1:1",
			"Βασιλειων. Β΄ 1:1",
			"Δευτερη Σαμουηλ 1:1",
			"Δευτερη Σαμ 1:1",
			"Δευτερη Β΄ 1:1",
			"Δευτερη. Σαμουηλ 1:1",
			"Δευτερη. Σαμ 1:1",
			"Δευτερη. Β΄ 1:1",
			"Β΄ Σαμουηλ (ή Βασιλειων Β΄) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ell)", () => {
		assert.equal(p.parse("Α΄ Επιστολη Προς Τιμοθεον 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Α΄ Προς Τιμοθεον 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Α΄ Τιμ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Α΄. Επιστολη Προς Τιμοθεον 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Α΄. Προς Τιμοθεον 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Α΄. Τιμ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Πρωτη Επιστολη Προς Τιμοθεον 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Πρωτη Προς Τιμοθεον 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Πρωτη Τιμ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Πρωτη. Επιστολη Προς Τιμοθεον 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Πρωτη. Προς Τιμοθεον 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Πρωτη. Τιμ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ell)", () => {
		const samples = [
			"Α΄ Επιστολη Προς Τιμοθεον 1:1",
			"Α΄ Προς Τιμοθεον 1:1",
			"Α΄ Τιμ 1:1",
			"Α΄. Επιστολη Προς Τιμοθεον 1:1",
			"Α΄. Προς Τιμοθεον 1:1",
			"Α΄. Τιμ 1:1",
			"Πρωτη Επιστολη Προς Τιμοθεον 1:1",
			"Πρωτη Προς Τιμοθεον 1:1",
			"Πρωτη Τιμ 1:1",
			"Πρωτη. Επιστολη Προς Τιμοθεον 1:1",
			"Πρωτη. Προς Τιμοθεον 1:1",
			"Πρωτη. Τιμ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ell)", () => {
		assert.equal(p.parse("Β΄ Επιστολη Προς Τιμοθεον 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Β΄ Προς Τιμοθεον 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Β΄ Τιμ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Β΄. Επιστολη Προς Τιμοθεον 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Β΄. Προς Τιμοθεον 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Β΄. Τιμ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Βασιλειων Επιστολη Προς Τιμοθεον 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Βασιλειων Προς Τιμοθεον 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Βασιλειων Τιμ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Βασιλειων. Επιστολη Προς Τιμοθεον 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Βασιλειων. Προς Τιμοθεον 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Βασιλειων. Τιμ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Δευτερη Επιστολη Προς Τιμοθεον 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Δευτερη Προς Τιμοθεον 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Δευτερη Τιμ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Δευτερη. Επιστολη Προς Τιμοθεον 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Δευτερη. Προς Τιμοθεον 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Δευτερη. Τιμ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ell)", () => {
		const samples = [
			"Β΄ Επιστολη Προς Τιμοθεον 1:1",
			"Β΄ Προς Τιμοθεον 1:1",
			"Β΄ Τιμ 1:1",
			"Β΄. Επιστολη Προς Τιμοθεον 1:1",
			"Β΄. Προς Τιμοθεον 1:1",
			"Β΄. Τιμ 1:1",
			"Βασιλειων Επιστολη Προς Τιμοθεον 1:1",
			"Βασιλειων Προς Τιμοθεον 1:1",
			"Βασιλειων Τιμ 1:1",
			"Βασιλειων. Επιστολη Προς Τιμοθεον 1:1",
			"Βασιλειων. Προς Τιμοθεον 1:1",
			"Βασιλειων. Τιμ 1:1",
			"Δευτερη Επιστολη Προς Τιμοθεον 1:1",
			"Δευτερη Προς Τιμοθεον 1:1",
			"Δευτερη Τιμ 1:1",
			"Δευτερη. Επιστολη Προς Τιμοθεον 1:1",
			"Δευτερη. Προς Τιμοθεον 1:1",
			"Δευτερη. Τιμ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ell)", () => {
		assert.equal(p.parse("Επιστολη Προς Τιτον 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Προς Τιτον 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Τιτ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ell)", () => {
		const samples = [
			"Επιστολη Προς Τιτον 1:1",
			"Προς Τιτον 1:1",
			"Τιτ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ell)", () => {
		assert.equal(p.parse("Επιστολη Προς Φιλημονα 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Προς Φιλημονα 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Φλμ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ell)", () => {
		const samples = [
			"Επιστολη Προς Φιλημονα 1:1",
			"Προς Φιλημονα 1:1",
			"Φλμ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ell)", () => {
		assert.equal(p.parse("Επιστολη Προς Εβραιους 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Προς Εβραιους 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Εβρ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ell)", () => {
		const samples = [
			"Επιστολη Προς Εβραιους 1:1",
			"Προς Εβραιους 1:1",
			"Εβρ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ell)", () => {
		assert.equal(p.parse("Επιστολη Ιακωβου 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ιακωβου 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ιακ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ell)", () => {
		const samples = [
			"Επιστολη Ιακωβου 1:1",
			"Ιακωβου 1:1",
			"Ιακ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ell)", () => {
		assert.equal(p.parse("Α΄ Επιστολη Πετρου 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Α΄ Πετρου 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Α΄ Πε 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Α΄. Επιστολη Πετρου 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Α΄. Πετρου 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Α΄. Πε 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Πρωτη Επιστολη Πετρου 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Πρωτη Πετρου 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Πρωτη Πε 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Πρωτη. Επιστολη Πετρου 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Πρωτη. Πετρου 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Πρωτη. Πε 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ell)", () => {
		const samples = [
			"Α΄ Επιστολη Πετρου 1:1",
			"Α΄ Πετρου 1:1",
			"Α΄ Πε 1:1",
			"Α΄. Επιστολη Πετρου 1:1",
			"Α΄. Πετρου 1:1",
			"Α΄. Πε 1:1",
			"Πρωτη Επιστολη Πετρου 1:1",
			"Πρωτη Πετρου 1:1",
			"Πρωτη Πε 1:1",
			"Πρωτη. Επιστολη Πετρου 1:1",
			"Πρωτη. Πετρου 1:1",
			"Πρωτη. Πε 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ell)", () => {
		assert.equal(p.parse("Β΄ Επιστολη Πετρου 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Β΄ Πετρου 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Β΄ Πε 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Β΄. Επιστολη Πετρου 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Β΄. Πετρου 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Β΄. Πε 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Βασιλειων Επιστολη Πετρου 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Βασιλειων Πετρου 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Βασιλειων Πε 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Βασιλειων. Επιστολη Πετρου 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Βασιλειων. Πετρου 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Βασιλειων. Πε 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Δευτερη Επιστολη Πετρου 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Δευτερη Πετρου 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Δευτερη Πε 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Δευτερη. Επιστολη Πετρου 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Δευτερη. Πετρου 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Δευτερη. Πε 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ell)", () => {
		const samples = [
			"Β΄ Επιστολη Πετρου 1:1",
			"Β΄ Πετρου 1:1",
			"Β΄ Πε 1:1",
			"Β΄. Επιστολη Πετρου 1:1",
			"Β΄. Πετρου 1:1",
			"Β΄. Πε 1:1",
			"Βασιλειων Επιστολη Πετρου 1:1",
			"Βασιλειων Πετρου 1:1",
			"Βασιλειων Πε 1:1",
			"Βασιλειων. Επιστολη Πετρου 1:1",
			"Βασιλειων. Πετρου 1:1",
			"Βασιλειων. Πε 1:1",
			"Δευτερη Επιστολη Πετρου 1:1",
			"Δευτερη Πετρου 1:1",
			"Δευτερη Πε 1:1",
			"Δευτερη. Επιστολη Πετρου 1:1",
			"Δευτερη. Πετρου 1:1",
			"Δευτερη. Πε 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ell)", () => {
		assert.equal(p.parse("Επιστολη Ιουδα 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Ιουδα 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ell)", () => {
		const samples = [
			"Επιστολη Ιουδα 1:1",
			"Ιουδα 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (ell)", () => {
		assert.equal(p.parse("Τωβιτ 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Τωβ 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (ell)", () => {
		const samples = [
			"Τωβιτ 1:1",
			"Τωβ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (ell)", () => {
		assert.equal(p.parse("Ιουδιθ 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Ιδθ 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (ell)", () => {
		const samples = [
			"Ιουδιθ 1:1",
			"Ιδθ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (ell)", () => {
		assert.equal(p.parse("Βαρουχ 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Βαρ 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (ell)", () => {
		const samples = [
			"Βαρουχ 1:1",
			"Βαρ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (ell)", () => {
		assert.equal(p.parse("Α΄ Μακκαβαιων 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Α΄ Μακ 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Α΄. Μακκαβαιων 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Α΄. Μακ 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Πρωτη Μακκαβαιων 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Πρωτη Μακ 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Πρωτη. Μακκαβαιων 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Πρωτη. Μακ 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (ell)", () => {
		const samples = [
			"Α΄ Μακκαβαιων 1:1",
			"Α΄ Μακ 1:1",
			"Α΄. Μακκαβαιων 1:1",
			"Α΄. Μακ 1:1",
			"Πρωτη Μακκαβαιων 1:1",
			"Πρωτη Μακ 1:1",
			"Πρωτη. Μακκαβαιων 1:1",
			"Πρωτη. Μακ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (ell)", () => {
		assert.equal(p.parse("Β΄ Μακκαβαιων 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Β΄ Μακ 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Β΄. Μακκαβαιων 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Β΄. Μακ 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Βασιλειων Μακκαβαιων 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Βασιλειων Μακ 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Βασιλειων. Μακκαβαιων 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Βασιλειων. Μακ 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Δευτερη Μακκαβαιων 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Δευτερη Μακ 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Δευτερη. Μακκαβαιων 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Δευτερη. Μακ 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (ell)", () => {
		const samples = [
			"Β΄ Μακκαβαιων 1:1",
			"Β΄ Μακ 1:1",
			"Β΄. Μακκαβαιων 1:1",
			"Β΄. Μακ 1:1",
			"Βασιλειων Μακκαβαιων 1:1",
			"Βασιλειων Μακ 1:1",
			"Βασιλειων. Μακκαβαιων 1:1",
			"Βασιλειων. Μακ 1:1",
			"Δευτερη Μακκαβαιων 1:1",
			"Δευτερη Μακ 1:1",
			"Δευτερη. Μακκαβαιων 1:1",
			"Δευτερη. Μακ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (ell)", () => {
		assert.equal(p.parse("Γ΄ Μακκαβαιων 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Γ΄ Μακ 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Γ΄. Μακκαβαιων 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Γ΄. Μακ 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (ell)", () => {
		const samples = [
			"Γ΄ Μακκαβαιων 1:1",
			"Γ΄ Μακ 1:1",
			"Γ΄. Μακκαβαιων 1:1",
			"Γ΄. Μακ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ell)", () => {
		assert.equal(p.parse("Δανιηλ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Δαν 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ell)", () => {
		const samples = [
			"Δανιηλ 1:1",
			"Δαν 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (ell)", () => {
		assert.equal(p.parse("Εσθηρ G 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Εσθρ 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (ell)", () => {
		const samples = [
			"Εσθηρ G 1:1",
			"Εσθρ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ell)", () => {
		assert.equal(p.parse("Εσθηρ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Εσθ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ell)", () => {
		const samples = [
			"Εσθηρ 1:1",
			"Εσθ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ell)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Α΄ Επιστολη Ιωαννου - Τριτη Επιστολη Ιωαννου").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Α΄ Επιστολη Ιωαννου – Τριτη Επιστολη Ιωαννου").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Α΄ Επιστολη Ιωαννου — Τριτη Επιστολη Ιωαννου").osis(), "1John.1-3John.1");
	});
});
describe("Custom tests (ell)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should read Greek capitals", () => {
		assert.equal(p.parse("ΑΠΟΚΑΛΥΨΗ ΤΟΥ ΙΩΑΝΝΟΥ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ΤΟ ΚΑΤΑ ΜΑΡΚΟΝ ΕΥΑΓΓΕΛΙΟ 1:1").osis(), "Mark.1.1");
	});
});
