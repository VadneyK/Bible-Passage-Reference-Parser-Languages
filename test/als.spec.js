import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/als.js";

describe("Localized book Gen (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (als)", () => {
		assert.equal(p.parse("të bërëtë 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Zan 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (als)", () => {
		const samples = [
			"të bërëtë 1:1",
			"Zan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (als)", () => {
		assert.equal(p.parse("të dalëtë 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Dal 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (als)", () => {
		const samples = [
			"të dalëtë 1:1",
			"Dal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (als)", () => {
		assert.equal(p.parse("Apolalipsi 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (als)", () => {
		const samples = [
			"Apolalipsi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (als)", () => {
		assert.equal(p.parse("nom i dytë 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Lp 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (als)", () => {
		const samples = [
			"nom i dytë 1:1",
			"Lp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (als)", () => {
		assert.equal(p.parse("Isaia 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Is 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (als)", () => {
		const samples = [
			"Isaia 1:1",
			"Is 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (als)", () => {
		assert.equal(p.parse("Psalltiri 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (als)", () => {
		const samples = [
			"Psalltiri 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (als)", () => {
		assert.equal(p.parse("Fjalët e urta 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Fu 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (als)", () => {
		const samples = [
			"Fjalët e urta 1:1",
			"Fu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (als)", () => {
		assert.equal(p.parse("Mattheo 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (als)", () => {
		const samples = [
			"Mattheo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (als)", () => {
		assert.equal(p.parse("Marko 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (als)", () => {
		const samples = [
			"Marko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (als)", () => {
		assert.equal(p.parse("Lluka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (als)", () => {
		const samples = [
			"Lluka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (als)", () => {
		assert.equal(p.parse("1 Ioannit 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ioannit 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (als)", () => {
		const samples = [
			"1 Ioannit 1:1",
			"1. Ioannit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (als)", () => {
		assert.equal(p.parse("2 Ioannit 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ioannit 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (als)", () => {
		const samples = [
			"2 Ioannit 1:1",
			"2. Ioannit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (als)", () => {
		assert.equal(p.parse("3 Ioannit 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ioannit 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (als)", () => {
		const samples = [
			"3 Ioannit 1:1",
			"3. Ioannit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (als)", () => {
		assert.equal(p.parse("Ioanni 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (als)", () => {
		const samples = [
			"Ioanni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (als)", () => {
		assert.equal(p.parse("Bëratë 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (als)", () => {
		const samples = [
			"Bëratë 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (als)", () => {
		assert.equal(p.parse("Romanë 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (als)", () => {
		const samples = [
			"Romanë 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (als)", () => {
		assert.equal(p.parse("1 Korinthi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinthi 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (als)", () => {
		const samples = [
			"1 Korinthi 1:1",
			"1. Korinthi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (als)", () => {
		assert.equal(p.parse("2 Korinthi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinthi 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (als)", () => {
		const samples = [
			"2 Korinthi 1:1",
			"2. Korinthi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (als)", () => {
		assert.equal(p.parse("Kollosait 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (als)", () => {
		const samples = [
			"Kollosait 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (als)", () => {
		assert.equal(p.parse("Gallatë 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (als)", () => {
		const samples = [
			"Gallatë 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (als)", () => {
		assert.equal(p.parse("Efesio 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (als)", () => {
		const samples = [
			"Efesio 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (als)", () => {
		assert.equal(p.parse("Filippiot 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (als)", () => {
		const samples = [
			"Filippiot 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (als)", () => {
		assert.equal(p.parse("1 Seleniqiot 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Seleniqiot 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (als)", () => {
		const samples = [
			"1 Seleniqiot 1:1",
			"1. Seleniqiot 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (als)", () => {
		assert.equal(p.parse("2 Seleniqiot 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Seleniqiot 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (als)", () => {
		const samples = [
			"2 Seleniqiot 1:1",
			"2. Seleniqiot 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (als)", () => {
		assert.equal(p.parse("1 Timothe 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothe 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (als)", () => {
		const samples = [
			"1 Timothe 1:1",
			"1. Timothe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (als)", () => {
		assert.equal(p.parse("2 Timothe 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothe 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (als)", () => {
		const samples = [
			"2 Timothe 1:1",
			"2. Timothe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (als)", () => {
		assert.equal(p.parse("Titonë 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (als)", () => {
		const samples = [
			"Titonë 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (als)", () => {
		assert.equal(p.parse("Filimonë 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (als)", () => {
		const samples = [
			"Filimonë 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (als)", () => {
		assert.equal(p.parse("Çifut 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (als)", () => {
		const samples = [
			"Çifut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (als)", () => {
		assert.equal(p.parse("Iakovit 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (als)", () => {
		const samples = [
			"Iakovit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (als)", () => {
		assert.equal(p.parse("1 Petrosë 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petrosë 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (als)", () => {
		const samples = [
			"1 Petrosë 1:1",
			"1. Petrosë 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (als)", () => {
		assert.equal(p.parse("2 Petrosë 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petrosë 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (als)", () => {
		const samples = [
			"2 Petrosë 1:1",
			"2. Petrosë 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (als)", () => {
		assert.equal(p.parse("Iudhësë 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (als)", () => {
		const samples = [
			"Iudhësë 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle titles (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (als)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle book ranges (als)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (als)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ioannit - 3 Ioannit").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ioannit – 3 Ioannit").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ioannit — 3 Ioannit").osis(), "1John.1-3John.1");
	});
});
