import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/cme.js";

describe("Localized book Rev (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (cme)", () => {
		assert.equal(p.parse("Ãmpigãama 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Amp. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (cme)", () => {
		const samples = [
			"Ãmpigãama 1:1",
			"Amp. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (cme)", () => {
		assert.equal(p.parse("Matie 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (cme)", () => {
		const samples = [
			"Matie 1:1",
			"Mat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (cme)", () => {
		assert.equal(p.parse("Marke 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (cme)", () => {
		const samples = [
			"Marke 1:1",
			"Mar. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (cme)", () => {
		assert.equal(p.parse("Lik. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Like 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (cme)", () => {
		const samples = [
			"Lik. 1:1",
			"Like 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (cme)", () => {
		assert.equal(p.parse("Nsãa dĩɛ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Ns. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (cme)", () => {
		const samples = [
			"Nsãa dĩɛ. 1:1",
			"1Ns. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (cme)", () => {
		assert.equal(p.parse("Nsãa hãa. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Ns. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (cme)", () => {
		const samples = [
			"Nsãa hãa. 1:1",
			"2Ns. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (cme)", () => {
		assert.equal(p.parse("Nsãa siɛ. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Ns. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (cme)", () => {
		const samples = [
			"Nsãa siɛ. 1:1",
			"3Ns. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (cme)", () => {
		assert.equal(p.parse("Nsa. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Nsãa 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (cme)", () => {
		const samples = [
			"Nsa. 1:1",
			"Nsãa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (cme)", () => {
		assert.equal(p.parse("Pɔpuɔr. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Maa. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (cme)", () => {
		const samples = [
			"Pɔpuɔr. 1:1",
			"Maa. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (cme)", () => {
		assert.equal(p.parse("Ɔrɔmutaamba sɛbɛ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ɔrɔ. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (cme)", () => {
		const samples = [
			"Ɔrɔmutaamba sɛbɛ 1:1",
			"Ɔrɔ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (cme)", () => {
		assert.equal(p.parse("Korɛ̃ntitaamba sɛbɛdĩɛlãŋo. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (cme)", () => {
		const samples = [
			"Korɛ̃ntitaamba sɛbɛdĩɛlãŋo. 1:1",
			"1Ko. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (cme)", () => {
		assert.equal(p.parse("Korɛ̃ntitaamba sɛbɛhãalĩŋo 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (cme)", () => {
		const samples = [
			"Korɛ̃ntitaamba sɛbɛhãalĩŋo 1:1",
			"2Ko. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (cme)", () => {
		assert.equal(p.parse("Kolɔsitaamba. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (cme)", () => {
		const samples = [
			"Kolɔsitaamba. 1:1",
			"Kol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (cme)", () => {
		assert.equal(p.parse("Galasitaamba sɛbɛ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (cme)", () => {
		const samples = [
			"Galasitaamba sɛbɛ 1:1",
			"Gal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (cme)", () => {
		assert.equal(p.parse("Efɛsitaamba sɛbɛ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛ. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (cme)", () => {
		const samples = [
			"Efɛsitaamba sɛbɛ 1:1",
			"Efɛ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (cme)", () => {
		assert.equal(p.parse("Filiputaamba sɛbɛ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (cme)", () => {
		const samples = [
			"Filiputaamba sɛbɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (cme)", () => {
		assert.equal(p.parse("Tesaloniketaamba sɛbɛdĩɛlãŋo 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Te. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (cme)", () => {
		const samples = [
			"Tesaloniketaamba sɛbɛdĩɛlãŋo 1:1",
			"1Te. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (cme)", () => {
		assert.equal(p.parse("Tesaloniketaamba sɛbɛhãalĩŋo 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Te. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (cme)", () => {
		const samples = [
			"Tesaloniketaamba sɛbɛhãalĩŋo 1:1",
			"2Te. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (cme)", () => {
		assert.equal(p.parse("Timote sɛbɛdĩɛlãŋo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (cme)", () => {
		const samples = [
			"Timote sɛbɛdĩɛlãŋo 1:1",
			"1Ti. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (cme)", () => {
		assert.equal(p.parse("Timote sɛbɛhãalĩŋo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (cme)", () => {
		const samples = [
			"Timote sɛbɛhãalĩŋo 1:1",
			"2Ti. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (cme)", () => {
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tite 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (cme)", () => {
		const samples = [
			"Tit. 1:1",
			"Tite 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (cme)", () => {
		assert.equal(p.parse("Filemɔ sɛbɛ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (cme)", () => {
		const samples = [
			"Filemɔ sɛbɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (cme)", () => {
		assert.equal(p.parse("Ebire 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebi. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (cme)", () => {
		const samples = [
			"Ebire 1:1",
			"Ebi. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (cme)", () => {
		assert.equal(p.parse("Sak. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Sake 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (cme)", () => {
		const samples = [
			"Sak. 1:1",
			"Sake 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (cme)", () => {
		assert.equal(p.parse("Piɛr dĩɛ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pi. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (cme)", () => {
		const samples = [
			"Piɛr dĩɛ. 1:1",
			"1Pi. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (cme)", () => {
		assert.equal(p.parse("Piɛr hãa. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pi. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (cme)", () => {
		const samples = [
			"Piɛr hãa. 1:1",
			"2Pi. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (cme)", () => {
		assert.equal(p.parse("Yud. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (cme)", () => {
		const samples = [
			"Yud. 1:1",
			"Yuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil,Phlm (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil,Phlm (cme)", () => {
		assert.equal(p.parse("Fil. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil,Phlm (cme)", () => {
		const samples = [
			"Fil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (cme)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (cme)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Nsãa dĩɛ. - Nsãa siɛ.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Nsãa dĩɛ. – Nsãa siɛ.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Nsãa dĩɛ. — Nsãa siɛ.").osis(), "1John.1-3John.1");
	});
});
