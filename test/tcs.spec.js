import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tcs.js";

describe("Localized book Gen (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (tcs)", () => {
		assert.equal(p.parse("Zenasis - Stat blo ebriting 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Zenasis 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (tcs)", () => {
		const samples = [
			"Zenasis - Stat blo ebriting 1:1",
			"Zenasis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tcs)", () => {
		assert.equal(p.parse("Rebaleisan - end blo ebriting 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tcs)", () => {
		const samples = [
			"Rebaleisan - end blo ebriting 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (tcs)", () => {
		assert.equal(p.parse("Buk baut Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (tcs)", () => {
		const samples = [
			"Buk baut Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (tcs)", () => {
		assert.equal(p.parse("Spesilmesizman Zona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Zona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (tcs)", () => {
		const samples = [
			"Spesilmesizman Zona 1:1",
			"Zona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tcs)", () => {
		assert.equal(p.parse("Matiu tokbaut Zizas 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matiu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tcs)", () => {
		const samples = [
			"Matiu tokbaut Zizas 1:1",
			"Matiu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tcs)", () => {
		assert.equal(p.parse("Mak tokbaut Zizas 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tcs)", () => {
		const samples = [
			"Mak tokbaut Zizas 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tcs)", () => {
		assert.equal(p.parse("Luk tokbaut Zizas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tcs)", () => {
		const samples = [
			"Luk tokbaut Zizas 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tcs)", () => {
		assert.equal(p.parse("Namba 1 leta prom Zon 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tcs)", () => {
		const samples = [
			"Namba 1 leta prom Zon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tcs)", () => {
		assert.equal(p.parse("Namba 2 leta prom Zon 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tcs)", () => {
		const samples = [
			"Namba 2 leta prom Zon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tcs)", () => {
		assert.equal(p.parse("Namba 3 leta prom Zon 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tcs)", () => {
		const samples = [
			"Namba 3 leta prom Zon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tcs)", () => {
		assert.equal(p.parse("Zon tokbaut Zizas 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Zon 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tcs)", () => {
		const samples = [
			"Zon tokbaut Zizas 1:1",
			"Zon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tcs)", () => {
		assert.equal(p.parse("Pas misnare wok 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Pas Misnare 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tcs)", () => {
		const samples = [
			"Pas misnare wok 1:1",
			"Pas Misnare 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tcs)", () => {
		assert.equal(p.parse("Leta po Sos blo Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tcs)", () => {
		const samples = [
			"Leta po Sos blo Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tcs)", () => {
		assert.equal(p.parse("Namba 1 leta po Sos blo Korint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Leta 1 po Korint 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tcs)", () => {
		const samples = [
			"Namba 1 leta po Sos blo Korint 1:1",
			"Leta 1 po Korint 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tcs)", () => {
		assert.equal(p.parse("Namba 2 leta po Sos blo Korint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Leta 2 po Korint 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tcs)", () => {
		const samples = [
			"Namba 2 leta po Sos blo Korint 1:1",
			"Leta 2 po Korint 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tcs)", () => {
		assert.equal(p.parse("Leta po Sos blo Kolosi 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tcs)", () => {
		const samples = [
			"Leta po Sos blo Kolosi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tcs)", () => {
		assert.equal(p.parse("Leta po Sos blo Galasia 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tcs)", () => {
		const samples = [
			"Leta po Sos blo Galasia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tcs)", () => {
		assert.equal(p.parse("Leta po Sos blo Episis 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Leta 1 po Episis 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tcs)", () => {
		const samples = [
			"Leta po Sos blo Episis 1:1",
			"Leta 1 po Episis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tcs)", () => {
		assert.equal(p.parse("Leta po Sos blo Pilipi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tcs)", () => {
		const samples = [
			"Leta po Sos blo Pilipi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tcs)", () => {
		assert.equal(p.parse("Namba 1 leta po Sos blo Tesalonika 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tcs)", () => {
		const samples = [
			"Namba 1 leta po Sos blo Tesalonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tcs)", () => {
		assert.equal(p.parse("Namba 2 leta po Sos blo Tesalonika 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tcs)", () => {
		const samples = [
			"Namba 2 leta po Sos blo Tesalonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tcs)", () => {
		assert.equal(p.parse("Namba 1 leta po Timoti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tcs)", () => {
		const samples = [
			"Namba 1 leta po Timoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tcs)", () => {
		assert.equal(p.parse("Namba 2 leta po Timoti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tcs)", () => {
		const samples = [
			"Namba 2 leta po Timoti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tcs)", () => {
		assert.equal(p.parse("Leta po Taitas 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tcs)", () => {
		const samples = [
			"Leta po Taitas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tcs)", () => {
		assert.equal(p.parse("Leta po Pilemon 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tcs)", () => {
		const samples = [
			"Leta po Pilemon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tcs)", () => {
		assert.equal(p.parse("Leta po Ibrupipol 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tcs)", () => {
		const samples = [
			"Leta po Ibrupipol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tcs)", () => {
		assert.equal(p.parse("Leta prom Zemes 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tcs)", () => {
		const samples = [
			"Leta prom Zemes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tcs)", () => {
		assert.equal(p.parse("Namba 1 leta prom Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Leta 1 prom Pita 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tcs)", () => {
		const samples = [
			"Namba 1 leta prom Pita 1:1",
			"Leta 1 prom Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tcs)", () => {
		assert.equal(p.parse("Namba 2 leta prom Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Leta 2 prom Pita 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tcs)", () => {
		const samples = [
			"Namba 2 leta prom Pita 1:1",
			"Leta 2 prom Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tcs)", () => {
		assert.equal(p.parse("Leta prom Zud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tcs)", () => {
		const samples = [
			"Leta prom Zud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tcs)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tcs)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Namba 1 leta prom Zon - Namba 3 leta prom Zon").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Namba 1 leta prom Zon – Namba 3 leta prom Zon").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Namba 1 leta prom Zon — Namba 3 leta prom Zon").osis(), "1John.1-3John.1");
	});
});
