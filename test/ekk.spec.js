import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ekk.js";

describe("Localized book Gen (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ekk)", () => {
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ekk)", () => {
		const samples = [
			"Genesis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ekk)", () => {
		assert.equal(p.parse("Johannese ilmutus 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ilmutus 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ilm 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ekk)", () => {
		const samples = [
			"Johannese ilmutus 1:1",
			"Ilmutus 1:1",
			"Ilm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ekk)", () => {
		assert.equal(p.parse("Matteuse evangeelium 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matteuse 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matteus 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ekk)", () => {
		const samples = [
			"Matteuse evangeelium 1:1",
			"Matteuse 1:1",
			"Matteus 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ekk)", () => {
		assert.equal(p.parse("Markuse evangeelium 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markuse 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ekk)", () => {
		const samples = [
			"Markuse evangeelium 1:1",
			"Markuse 1:1",
			"Markus 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ekk)", () => {
		assert.equal(p.parse("Luuka evangeelium 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luuka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ekk)", () => {
		const samples = [
			"Luuka evangeelium 1:1",
			"Luuka 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ekk)", () => {
		assert.equal(p.parse("1Jh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Johannese 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johannese 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ekk)", () => {
		const samples = [
			"1Jh 1:1",
			"1 Johannese 1:1",
			"1. Johannese 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ekk)", () => {
		assert.equal(p.parse("2Jh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Johannese 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johannese 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ekk)", () => {
		const samples = [
			"2Jh 1:1",
			"2 Johannese 1:1",
			"2. Johannese 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ekk)", () => {
		assert.equal(p.parse("3. Johannese 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Johannese 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ekk)", () => {
		const samples = [
			"3. Johannese 1:1",
			"3 Johannese 1:1",
			"3Jh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ekk)", () => {
		assert.equal(p.parse("Johannese evangeelium 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Johannese 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Johannes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ekk)", () => {
		const samples = [
			"Johannese evangeelium 1:1",
			"Johannese 1:1",
			"Johannes 1:1",
			"Jh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ekk)", () => {
		assert.equal(p.parse("Apostlite teod 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Apostlite 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ap 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ekk)", () => {
		const samples = [
			"Apostlite teod 1:1",
			"Apostlite 1:1",
			"Ap 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ekk)", () => {
		assert.equal(p.parse("Roomlastele 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roomlased 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ekk)", () => {
		const samples = [
			"Roomlastele 1:1",
			"Roomlased 1:1",
			"Rm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ekk)", () => {
		assert.equal(p.parse("1 Korintlastele 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintlastele 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kr 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ekk)", () => {
		const samples = [
			"1 Korintlastele 1:1",
			"1. Korintlastele 1:1",
			"1Kr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ekk)", () => {
		assert.equal(p.parse("2 Korintlastele 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintlastele 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kr 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ekk)", () => {
		const samples = [
			"2 Korintlastele 1:1",
			"2. Korintlastele 1:1",
			"2Kr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ekk)", () => {
		assert.equal(p.parse("Koloslastele 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ekk)", () => {
		const samples = [
			"Koloslastele 1:1",
			"Kl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ekk)", () => {
		assert.equal(p.parse("Galaatlastele 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gl 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ekk)", () => {
		const samples = [
			"Galaatlastele 1:1",
			"Gl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ekk)", () => {
		assert.equal(p.parse("Efeslastele 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ekk)", () => {
		const samples = [
			"Efeslastele 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ekk)", () => {
		assert.equal(p.parse("Filiplastele 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fl 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ekk)", () => {
		const samples = [
			"Filiplastele 1:1",
			"Fl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ekk)", () => {
		assert.equal(p.parse("1 Tessalooniklastele 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tessalooniklastele 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Ts 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ekk)", () => {
		const samples = [
			"1 Tessalooniklastele 1:1",
			"1. Tessalooniklastele 1:1",
			"1Ts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ekk)", () => {
		assert.equal(p.parse("2 Tessalooniklastele 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tessalooniklastele 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Ts 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ekk)", () => {
		const samples = [
			"2 Tessalooniklastele 1:1",
			"2. Tessalooniklastele 1:1",
			"2Ts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ekk)", () => {
		assert.equal(p.parse("1 Timoteosele 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteosele 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tm 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ekk)", () => {
		const samples = [
			"1 Timoteosele 1:1",
			"1. Timoteosele 1:1",
			"1Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ekk)", () => {
		assert.equal(p.parse("2 Timoteosele 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteosele 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tm 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ekk)", () => {
		const samples = [
			"2 Timoteosele 1:1",
			"2. Timoteosele 1:1",
			"2Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ekk)", () => {
		assert.equal(p.parse("Tiitusele 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tt 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ekk)", () => {
		const samples = [
			"Tiitusele 1:1",
			"Tt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ekk)", () => {
		assert.equal(p.parse("Fileemonile 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ekk)", () => {
		const samples = [
			"Fileemonile 1:1",
			"Fm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ekk)", () => {
		assert.equal(p.parse("Heebrealastele 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ekk)", () => {
		const samples = [
			"Heebrealastele 1:1",
			"Hb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ekk)", () => {
		assert.equal(p.parse("Jaakobuse 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakoobuse 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jk 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ekk)", () => {
		const samples = [
			"Jaakobuse 1:1",
			"Jakoobuse 1:1",
			"Jk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ekk)", () => {
		assert.equal(p.parse("1 Peetruse 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peetruse 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pt 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ekk)", () => {
		const samples = [
			"1 Peetruse 1:1",
			"1. Peetruse 1:1",
			"1Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ekk)", () => {
		assert.equal(p.parse("2 Peetruse 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peetruse 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pt 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ekk)", () => {
		const samples = [
			"2 Peetruse 1:1",
			"2. Peetruse 1:1",
			"2Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ekk)", () => {
		assert.equal(p.parse("Juuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ekk)", () => {
		const samples = [
			"Juuda 1:1",
			"Jd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ekk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ekk)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jh - 3. Johannese").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jh – 3. Johannese").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jh — 3. Johannese").osis(), "1John.1-3John.1");
	});
});
