import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lmp.js";

describe("Localized book Rev (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Kuu Buu Ce Vi Be Keè Koni 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lmp)", () => {
		const samples = [
			"Ñwaè' Kuu Buu Ce Vi Be Keè Koni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Matïìyoè 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lmp)", () => {
		const samples = [
			"Ñwaè' Matïìyoè 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Maêk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lmp)", () => {
		const samples = [
			"Ñwaè' Maêk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Luêk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lmp)", () => {
		const samples = [
			"Ñwaè' Luêk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Joân Ce Entombïì 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lmp)", () => {
		const samples = [
			"Ñwaè' Joân Ce Entombïì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Joân Ce Embenjïì 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lmp)", () => {
		const samples = [
			"Ñwaè' Joân Ce Embenjïì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Joân Ce Elúèsimbuèu 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lmp)", () => {
		const samples = [
			"Ñwaè' Joân Ce Elúèsimbuèu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Joân 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lmp)", () => {
		const samples = [
			"Ñwaè' Joân 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Mfaè' Ñgaâa Ntuu Jisoès 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lmp)", () => {
		const samples = [
			"Ñwaè' Mfaè' Ñgaâa Ntuu Jisoès 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Ruêm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lmp)", () => {
		const samples = [
			"Ñwaè' Ruêm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Beâe Koreèn Ce Entombïì 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lmp)", () => {
		const samples = [
			"Ñwaè' Beâe Koreèn Ce Entombïì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Beâe Koreèn Ce Embenjïì 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lmp)", () => {
		const samples = [
			"Ñwaè' Beâe Koreèn Ce Embenjïì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Koèlosïì 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lmp)", () => {
		const samples = [
			"Ñwaè' Koèlosïì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Gaèláshaè 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lmp)", () => {
		const samples = [
			"Ñwaè' Gaèláshaè 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Áfásoès 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lmp)", () => {
		const samples = [
			"Ñwaè' Áfásoès 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Fileèpaêi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lmp)", () => {
		const samples = [
			"Ñwaè' Fileèpaêi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Táèsaèlonikaè Ce Entombïì 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lmp)", () => {
		const samples = [
			"Ñwaè' Táèsaèlonikaè Ce Entombïì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Táèsaèlonikaè Ce Embenjïì 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lmp)", () => {
		const samples = [
			"Ñwaè' Táèsaèlonikaè Ce Embenjïì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Timotïì Ce Entombïì 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lmp)", () => {
		const samples = [
			"Ñwaè' Timotïì Ce Entombïì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Timotïì Ce Embenjïì 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lmp)", () => {
		const samples = [
			"Ñwaè' Timotïì Ce Embenjïì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Taitoès 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lmp)", () => {
		const samples = [
			"Ñwaè' Taitoès 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Fïìlemúèn 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lmp)", () => {
		const samples = [
			"Ñwaè' Fïìlemúèn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Hibruès 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lmp)", () => {
		const samples = [
			"Ñwaè' Hibruès 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Jáêms 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lmp)", () => {
		const samples = [
			"Ñwaè' Jáêms 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Pitaè Ce Entoèmbïì 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lmp)", () => {
		const samples = [
			"Ñwaè' Pitaè Ce Entoèmbïì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Pitaè Ce Embenjïì 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lmp)", () => {
		const samples = [
			"Ñwaè' Pitaè Ce Embenjïì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lmp)", () => {
		assert.equal(p.parse("Ñwaè' Juêd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lmp)", () => {
		const samples = [
			"Ñwaè' Juêd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (lmp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lmp)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Ñwaè' Joân Ce Entombïì - Ñwaè' Joân Ce Elúèsimbuèu").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Ñwaè' Joân Ce Entombïì – Ñwaè' Joân Ce Elúèsimbuèu").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Ñwaè' Joân Ce Entombïì — Ñwaè' Joân Ce Elúèsimbuèu").osis(), "1John.1-3John.1");
	});
});
