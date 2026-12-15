import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/uig.js";

describe("Localized book Gen (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (uig)", () => {
		assert.equal(p.parse("ئالەمنىڭ يارىتىلىشى 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Аләмниң яритилиши 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (uig)", () => {
		const samples = [
			"ئالەمنىڭ يارىتىلىشى 1:1",
			"Аләмниң яритилиши 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (uig)", () => {
		assert.equal(p.parse("Мисирдин чиқиш 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("مىسىردىن چىقىش 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (uig)", () => {
		const samples = [
			"Мисирдин чиқиш 1:1",
			"مىسىردىن چىقىش 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (uig)", () => {
		assert.equal(p.parse("لاۋىيلار 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (uig)", () => {
		const samples = [
			"لاۋىيلار 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (uig)", () => {
		assert.equal(p.parse("چۆلدە 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (uig)", () => {
		const samples = [
			"چۆلدە 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (uig)", () => {
		assert.equal(p.parse("مەرسىيەلەر 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (uig)", () => {
		const samples = [
			"مەرسىيەلەر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (uig)", () => {
		assert.equal(p.parse("Вәһийләр 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ۋەھىيلەر 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (uig)", () => {
		const samples = [
			"Вәһийләр 1:1",
			"ۋەھىيلەر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (uig)", () => {
		assert.equal(p.parse("قانۇننىڭ تەكرارى 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (uig)", () => {
		const samples = [
			"قانۇننىڭ تەكرارى 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (uig)", () => {
		assert.equal(p.parse("يوشۇۋا 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (uig)", () => {
		const samples = [
			"يوشۇۋا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (uig)", () => {
		assert.equal(p.parse("سەردارلار 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (uig)", () => {
		const samples = [
			"سەردارلار 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (uig)", () => {
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("رۇت 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (uig)", () => {
		const samples = [
			"Рут 1:1",
			"رۇت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (uig)", () => {
		assert.equal(p.parse("يەشايا 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (uig)", () => {
		const samples = [
			"يەشايا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (uig)", () => {
		assert.equal(p.parse("سامۇئىل بىرىنچى قىسىم 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (uig)", () => {
		const samples = [
			"سامۇئىل بىرىنچى قىسىم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (uig)", () => {
		assert.equal(p.parse("سامۇئىل ئىككىنچى قىسىم 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (uig)", () => {
		const samples = [
			"سامۇئىل ئىككىنچى قىسىم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (uig)", () => {
		assert.equal(p.parse("پادىشاھلار بىرىنچى قىسىم 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (uig)", () => {
		const samples = [
			"پادىشاھلار بىرىنچى قىسىم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (uig)", () => {
		assert.equal(p.parse("پادىشاھلار ئىككىنچى قىسىم 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (uig)", () => {
		const samples = [
			"پادىشاھلار ئىككىنچى قىسىم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (uig)", () => {
		assert.equal(p.parse("بىرىنچى قىسىم 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (uig)", () => {
		const samples = [
			"بىرىنچى قىسىم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (uig)", () => {
		assert.equal(p.parse("ئىككىنچى قىسىم 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (uig)", () => {
		const samples = [
			"ئىككىنچى قىسىم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (uig)", () => {
		assert.equal(p.parse("ئەزرا 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (uig)", () => {
		const samples = [
			"ئەزرا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (uig)", () => {
		assert.equal(p.parse("نەخەمىيا 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (uig)", () => {
		const samples = [
			"نەخەمىيا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (uig)", () => {
		assert.equal(p.parse("ئەستىر 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Әстир 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Әст 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (uig)", () => {
		const samples = [
			"ئەستىر 1:1",
			"Әстир 1:1",
			"Әст 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (uig)", () => {
		assert.equal(p.parse("ئايۇپ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (uig)", () => {
		const samples = [
			"ئايۇپ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (uig)", () => {
		assert.equal(p.parse("زەبۇر 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (uig)", () => {
		const samples = [
			"زەبۇر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (uig)", () => {
		assert.equal(p.parse("پەند-نەسىھەتلەر 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (uig)", () => {
		const samples = [
			"پەند-نەسىھەتلەر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (uig)", () => {
		assert.equal(p.parse("ھېكمەتلەر 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (uig)", () => {
		const samples = [
			"ھېكمەتلەر 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (uig)", () => {
		assert.equal(p.parse("نەزمىلەر شاھى 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (uig)", () => {
		const samples = [
			"نەزمىلەر شاھى 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (uig)", () => {
		assert.equal(p.parse("يەرەمىيا 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (uig)", () => {
		const samples = [
			"يەرەمىيا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (uig)", () => {
		assert.equal(p.parse("ئەزەكىئەل 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (uig)", () => {
		const samples = [
			"ئەزەكىئەل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (uig)", () => {
		assert.equal(p.parse("دانىيال 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (uig)", () => {
		const samples = [
			"دانىيال 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (uig)", () => {
		assert.equal(p.parse("ھوشىيا 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (uig)", () => {
		const samples = [
			"ھوشىيا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (uig)", () => {
		assert.equal(p.parse("يوئېل 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (uig)", () => {
		const samples = [
			"يوئېل 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (uig)", () => {
		assert.equal(p.parse("ئاموس 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (uig)", () => {
		const samples = [
			"ئاموس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (uig)", () => {
		assert.equal(p.parse("ئوبادىيا 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (uig)", () => {
		const samples = [
			"ئوبادىيا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (uig)", () => {
		assert.equal(p.parse("يۇنۇس 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Юнус 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (uig)", () => {
		const samples = [
			"يۇنۇس 1:1",
			"Юнус 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (uig)", () => {
		assert.equal(p.parse("مىكاھ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (uig)", () => {
		const samples = [
			"مىكاھ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (uig)", () => {
		assert.equal(p.parse("ناھۇم 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (uig)", () => {
		const samples = [
			"ناھۇم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (uig)", () => {
		assert.equal(p.parse("خاباقۇق 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (uig)", () => {
		const samples = [
			"خاباقۇق 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (uig)", () => {
		assert.equal(p.parse("زىفانىيا 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (uig)", () => {
		const samples = [
			"زىفانىيا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (uig)", () => {
		assert.equal(p.parse("ھاگاي 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (uig)", () => {
		const samples = [
			"ھاگاي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (uig)", () => {
		assert.equal(p.parse("زىكىرىيا 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (uig)", () => {
		const samples = [
			"زىكىرىيا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (uig)", () => {
		assert.equal(p.parse("مالاكى 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (uig)", () => {
		const samples = [
			"مالاكى 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (uig)", () => {
		assert.equal(p.parse("مەتتا بايان قىلغان خۇش خەۋەر 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мәтта баян қилған Хуш Хәвәр 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (uig)", () => {
		const samples = [
			"مەتتا بايان قىلغان خۇش خەۋەر 1:1",
			"Мәтта баян қилған Хуш Хәвәр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (uig)", () => {
		assert.equal(p.parse("ماركۇس بايان قىلغان خۇش خەۋەر 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Маркус баян қилған Хуш Хәвәр 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (uig)", () => {
		const samples = [
			"ماركۇس بايان قىلغان خۇش خەۋەر 1:1",
			"Маркус баян қилған Хуш Хәвәр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (uig)", () => {
		assert.equal(p.parse("لۇقا بايان قىلغان خۇش خەۋەر 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Луқа баян қилған Хуш Хәвәр 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (uig)", () => {
		const samples = [
			"لۇقا بايان قىلغان خۇش خەۋەر 1:1",
			"Луқа баян қилған Хуш Хәвәр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (uig)", () => {
		assert.equal(p.parse("يۇھاننا يازغان بىرىنچى خەت 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Юһанна язған биринчи хәт 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (uig)", () => {
		const samples = [
			"يۇھاننا يازغان بىرىنچى خەت 1:1",
			"Юһанна язған биринчи хәт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (uig)", () => {
		assert.equal(p.parse("يۇھاننا يازغان ئىككىنچى خەت 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Юһанна язған иккинчи хәт 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (uig)", () => {
		const samples = [
			"يۇھاننا يازغان ئىككىنچى خەت 1:1",
			"Юһанна язған иккинчи хәт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (uig)", () => {
		assert.equal(p.parse("يۇھاننا يازغان ئۈچىنچى خەت 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Юһанна язған үчинчи хәт 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (uig)", () => {
		const samples = [
			"يۇھاننا يازغان ئۈچىنچى خەت 1:1",
			"Юһанна язған үчинчи хәт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (uig)", () => {
		assert.equal(p.parse("يۇھاننا بايان قىلغان خۇش خەۋەر 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Юһанна баян қилған Хуш Хәвәр 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (uig)", () => {
		const samples = [
			"يۇھاننا بايان قىلغان خۇش خەۋەر 1:1",
			"Юһанна баян қилған Хуш Хәвәр 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (uig)", () => {
		assert.equal(p.parse("Һәзрити Әйса әлчилириниң паалийәтлири 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ئەلچىلەرنىڭ پائالىيەتلىرى 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (uig)", () => {
		const samples = [
			"Һәзрити Әйса әлчилириниң паалийәтлири 1:1",
			"ئەلچىلەرنىڭ پائالىيەتلىرى 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (uig)", () => {
		assert.equal(p.parse("Римлиқларға йезилған хәт 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("رىملىقلارغا يېزىلغان خەت 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (uig)", () => {
		const samples = [
			"Римлиқларға йезилған хәт 1:1",
			"رىملىقلارغا يېزىلغان خەت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (uig)", () => {
		assert.equal(p.parse("Коринтлиқларға йезилған биринчи хәт 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("كورىنتلىقلارغا يېزىلغان بىرىنچى خەت 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (uig)", () => {
		const samples = [
			"Коринтлиқларға йезилған биринчи хәт 1:1",
			"كورىنتلىقلارغا يېزىلغان بىرىنچى خەت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (uig)", () => {
		assert.equal(p.parse("كورىنتلىقلارغا يېزىلغان ئىككىنچى خەت 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Коринтлиқларға йезилған иккинчи хәт 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (uig)", () => {
		const samples = [
			"كورىنتلىقلارغا يېزىلغان ئىككىنچى خەت 1:1",
			"Коринтлиқларға йезилған иккинчи хәт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (uig)", () => {
		assert.equal(p.parse("Колосилиқларға йезилған хәт 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("كولوسىلىقلارغا يېزىلغان خەت 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (uig)", () => {
		const samples = [
			"Колосилиқларға йезилған хәт 1:1",
			"كولوسىلىقلارغا يېزىلغان خەت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (uig)", () => {
		assert.equal(p.parse("گالاتىيالىقلارغا يېزىلغان خەت 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Галатиялиқларға йезилған хәт 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (uig)", () => {
		const samples = [
			"گالاتىيالىقلارغا يېزىلغان خەت 1:1",
			"Галатиялиқларға йезилған хәт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (uig)", () => {
		assert.equal(p.parse("ئەفەسلىكلەرگە يېزىلغان خەت 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Әфәсликләргә йезилған хәт 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (uig)", () => {
		const samples = [
			"ئەفەسلىكلەرگە يېزىلغان خەت 1:1",
			"Әфәсликләргә йезилған хәт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (uig)", () => {
		assert.equal(p.parse("Филипиликләргә йезилған хәт 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فىلىپىلىكلەرگە يېزىلغان خەت 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (uig)", () => {
		const samples = [
			"Филипиликләргә йезилған хәт 1:1",
			"فىلىپىلىكلەرگە يېزىلغان خەت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (uig)", () => {
		assert.equal(p.parse("Салоникилиқларға йезилған биринчи хәт 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("سالونىكالىقلارغا يېزىلغان بىرىنچى خەت 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (uig)", () => {
		const samples = [
			"Салоникилиқларға йезилған биринчи хәт 1:1",
			"سالونىكالىقلارغا يېزىلغان بىرىنچى خەت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (uig)", () => {
		assert.equal(p.parse("سالونىكالىقلارغا يېزىلغان ئىككىنچى خەت 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Салоникилиқларға йезилған иккинчи хәт 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (uig)", () => {
		const samples = [
			"سالونىكالىقلارغا يېزىلغان ئىككىنچى خەت 1:1",
			"Салоникилиқларға йезилған иккинчи хәт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (uig)", () => {
		assert.equal(p.parse("Тимотийға йезилған биринчи хәт 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("تىموتىيغا يېزىلغان بىرىنچى خەت 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (uig)", () => {
		const samples = [
			"Тимотийға йезилған биринчи хәт 1:1",
			"تىموتىيغا يېزىلغان بىرىنچى خەت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (uig)", () => {
		assert.equal(p.parse("تىموتىيغا يېزىلغان ئىككىنچى خەت 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Тимотийға йезилған иккинчи хәт 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (uig)", () => {
		const samples = [
			"تىموتىيغا يېزىلغان ئىككىنچى خەت 1:1",
			"Тимотийға йезилған иккинчи хәт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (uig)", () => {
		assert.equal(p.parse("Титусқа йезилған хәт 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تىتۇسقا يېزىلغان خەت 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (uig)", () => {
		const samples = [
			"Титусқа йезилған хәт 1:1",
			"تىتۇسقا يېزىلغان خەت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (uig)", () => {
		assert.equal(p.parse("Филимунға йезилған хәт 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فىلىمۇنغا يېزىلغان خەت 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (uig)", () => {
		const samples = [
			"Филимунға йезилған хәт 1:1",
			"فىلىمۇنغا يېزىلغان خەت 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (uig)", () => {
		assert.equal(p.parse("ئىبرانىيلارغا يېزىلغان خەت 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ибранийларға йезилған хәт 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (uig)", () => {
		const samples = [
			"ئىبرانىيلارغا يېزىلغان خەت 1:1",
			"Ибранийларға йезилған хәт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (uig)", () => {
		assert.equal(p.parse("ياقۇپ يازغان خەت 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Яқуп язған хәт 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (uig)", () => {
		const samples = [
			"ياقۇپ يازغان خەت 1:1",
			"Яқуп язған хәт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (uig)", () => {
		assert.equal(p.parse("پېترۇس يازغان بىرىنچى خەت 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Петрус язған биринчи хәт 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (uig)", () => {
		const samples = [
			"پېترۇس يازغان بىرىنچى خەت 1:1",
			"Петрус язған биринчи хәт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (uig)", () => {
		assert.equal(p.parse("پېترۇس يازغان ئىككىنچى خەت 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Петрус язған иккинчи хәт 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (uig)", () => {
		const samples = [
			"پېترۇس يازغان ئىككىنچى خەت 1:1",
			"Петрус язған иккинчи хәт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (uig)", () => {
		assert.equal(p.parse("يەھۇدا يازغان خەت 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Йәһуда язған хәт 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (uig)", () => {
		const samples = [
			"يەھۇدا يازغان خەت 1:1",
			"Йәһуда язған хәт 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (uig)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (uig)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("يۇھاننا يازغان بىرىنچى خەت - يۇھاننا يازغان ئۈچىنچى خەت").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("يۇھاننا يازغان بىرىنچى خەت – يۇھاننا يازغان ئۈچىنچى خەت").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("يۇھاننا يازغان بىرىنچى خەت — يۇھاننا يازغان ئۈچىنچى خەت").osis(), "1John.1-3John.1");
	});
});
