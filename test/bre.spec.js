import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bre.js";

describe("Localized book Gen (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (bre)", () => {
		assert.equal(p.parse("Geneliezh 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (bre)", () => {
		const samples = [
			"Geneliezh 1:1",
			"Gen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (bre)", () => {
		assert.equal(p.parse("Ermaeziadeg 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ermaeziaeg 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (bre)", () => {
		const samples = [
			"Ermaeziadeg 1:1",
			"Ermaeziaeg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (bre)", () => {
		assert.equal(p.parse("Leviegezh 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (bre)", () => {
		const samples = [
			"Leviegezh 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (bre)", () => {
		assert.equal(p.parse("Niveroù 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Niv 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (bre)", () => {
		const samples = [
			"Niveroù 1:1",
			"Niv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (bre)", () => {
		assert.equal(p.parse("Klemmganoù 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (bre)", () => {
		const samples = [
			"Klemmganoù 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bre)", () => {
		assert.equal(p.parse("Diskuliadur 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Diskuladur 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apocalyps 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apoc. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bre)", () => {
		const samples = [
			"Diskuliadur 1:1",
			"Diskuladur 1:1",
			"Apocalyps 1:1",
			"Apoc. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (bre)", () => {
		assert.equal(p.parse("Adlezenn 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (bre)", () => {
		const samples = [
			"Adlezenn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (bre)", () => {
		assert.equal(p.parse("Jozue 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (bre)", () => {
		const samples = [
			"Jozue 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (bre)", () => {
		assert.equal(p.parse("Ar Varnerien 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Varnerien 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (bre)", () => {
		const samples = [
			"Ar Varnerien 1:1",
			"Varnerien 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (bre)", () => {
		assert.equal(p.parse("Rud 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (bre)", () => {
		const samples = [
			"Rud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (bre)", () => {
		assert.equal(p.parse("Izaia 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (bre)", () => {
		const samples = [
			"Izaia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (bre)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuel 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (bre)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1. Samuel 1:1",
			"I Samuel 1:1",
			"I. Samuel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (bre)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuel 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (bre)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2. Samuel 1:1",
			"II Samuel 1:1",
			"II. Samuel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (bre)", () => {
		assert.equal(p.parse("1 Rouaned 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Rouaned 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Rouaned 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Rouaned 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (bre)", () => {
		const samples = [
			"1 Rouaned 1:1",
			"1. Rouaned 1:1",
			"I Rouaned 1:1",
			"I. Rouaned 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (bre)", () => {
		assert.equal(p.parse("2 Rouned 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Rouned 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Rouned 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Rouned 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (bre)", () => {
		const samples = [
			"2 Rouned 1:1",
			"2. Rouned 1:1",
			"II Rouned 1:1",
			"II. Rouned 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (bre)", () => {
		assert.equal(p.parse("1 Danevelloù 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Danevelloù 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Danevelloù 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Danevelloù 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (bre)", () => {
		const samples = [
			"1 Danevelloù 1:1",
			"1. Danevelloù 1:1",
			"I Danevelloù 1:1",
			"I. Danevelloù 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (bre)", () => {
		assert.equal(p.parse("2 Danevelloù 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Danevelloù 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Danevelloù 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Danevelloù 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (bre)", () => {
		const samples = [
			"2 Danevelloù 1:1",
			"2. Danevelloù 1:1",
			"II Danevelloù 1:1",
			"II. Danevelloù 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (bre)", () => {
		assert.equal(p.parse("Ezdra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (bre)", () => {
		const samples = [
			"Ezdra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (bre)", () => {
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (bre)", () => {
		const samples = [
			"Nehemia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (bre)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (bre)", () => {
		const samples = [
			"Ester 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (bre)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (bre)", () => {
		const samples = [
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (bre)", () => {
		assert.equal(p.parse("Psalmou 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salmoù 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalm 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salm 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (bre)", () => {
		const samples = [
			"Psalmou 1:1",
			"Salmoù 1:1",
			"Psalm 1:1",
			"Salm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (bre)", () => {
		assert.equal(p.parse("Krennlavarioù 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (bre)", () => {
		const samples = [
			"Krennlavarioù 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (bre)", () => {
		assert.equal(p.parse("Ar Prezeger 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Prezeger 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (bre)", () => {
		const samples = [
			"Ar Prezeger 1:1",
			"Prezeger 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (bre)", () => {
		assert.equal(p.parse("Kanenn ar C’hanennoù 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (bre)", () => {
		const samples = [
			"Kanenn ar C’hanennoù 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (bre)", () => {
		assert.equal(p.parse("Jeremiaz 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (bre)", () => {
		const samples = [
			"Jeremiaz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (bre)", () => {
		assert.equal(p.parse("Ezekiel 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (bre)", () => {
		const samples = [
			"Ezekiel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (bre)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (bre)", () => {
		const samples = [
			"Daniel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (bre)", () => {
		assert.equal(p.parse("Ozea 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (bre)", () => {
		const samples = [
			"Ozea 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (bre)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (bre)", () => {
		const samples = [
			"Joel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (bre)", () => {
		assert.equal(p.parse("Amoz 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (bre)", () => {
		const samples = [
			"Amoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (bre)", () => {
		assert.equal(p.parse("Abdia 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (bre)", () => {
		const samples = [
			"Abdia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (bre)", () => {
		assert.equal(p.parse("Jonaz 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (bre)", () => {
		const samples = [
			"Jonaz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (bre)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (bre)", () => {
		const samples = [
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (bre)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (bre)", () => {
		const samples = [
			"Nahum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (bre)", () => {
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (bre)", () => {
		const samples = [
			"Habakuk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (bre)", () => {
		assert.equal(p.parse("Sofonia 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (bre)", () => {
		const samples = [
			"Sofonia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (bre)", () => {
		assert.equal(p.parse("Agge 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (bre)", () => {
		const samples = [
			"Agge 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (bre)", () => {
		assert.equal(p.parse("Zakaria 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (bre)", () => {
		const samples = [
			"Zakaria 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (bre)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (bre)", () => {
		const samples = [
			"Malaki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bre)", () => {
		assert.equal(p.parse("Sant Vaze 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("St. Maheu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mazhev 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Maheu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Vaze 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bre)", () => {
		const samples = [
			"Sant Vaze 1:1",
			"St. Maheu 1:1",
			"Mazhev 1:1",
			"Maheu 1:1",
			"Vaze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bre)", () => {
		assert.equal(p.parse("Sant Marc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marc 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bre)", () => {
		const samples = [
			"Sant Marc 1:1",
			"Marc 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bre)", () => {
		assert.equal(p.parse("Sant Lucas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lucas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lukaz 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bre)", () => {
		const samples = [
			"Sant Lucas 1:1",
			"Lucas 1:1",
			"Lukaz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bre)", () => {
		assert.equal(p.parse("III S. Ian 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yann 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ian 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bre)", () => {
		const samples = [
			"III S. Ian 1:1",
			"3 Yann 1:1",
			"3 Ian 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bre)", () => {
		assert.equal(p.parse("1 S. Ian 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yann 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ian 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. S. Ian 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yann 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ian 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I S. Ian 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Yann 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Ian 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. S. Ian 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Yann 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Ian 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bre)", () => {
		const samples = [
			"1 S. Ian 1:1",
			"1 Yann 1:1",
			"1 Ian 1:1",
			"1. S. Ian 1:1",
			"1. Yann 1:1",
			"1. Ian 1:1",
			"I S. Ian 1:1",
			"I Yann 1:1",
			"I Ian 1:1",
			"I. S. Ian 1:1",
			"I. Yann 1:1",
			"I. Ian 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bre)", () => {
		assert.equal(p.parse("2 S. Ian 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yann 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ian 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. S. Ian 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yann 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ian 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II S. Ian 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Yann 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Ian 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. S. Ian 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Yann 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Ian 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bre)", () => {
		const samples = [
			"2 S. Ian 1:1",
			"2 Yann 1:1",
			"2 Ian 1:1",
			"2. S. Ian 1:1",
			"2. Yann 1:1",
			"2. Ian 1:1",
			"II S. Ian 1:1",
			"II Yann 1:1",
			"II Ian 1:1",
			"II. S. Ian 1:1",
			"II. Yann 1:1",
			"II. Ian 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bre)", () => {
		assert.equal(p.parse("Sant Ian 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yann 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ian 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bre)", () => {
		const samples = [
			"Sant Ian 1:1",
			"Yann 1:1",
			"Ian 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bre)", () => {
		assert.equal(p.parse("Oberoù an Ebestel 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Actou an Ebestel 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Actou 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bre)", () => {
		const samples = [
			"Oberoù an Ebestel 1:1",
			"Actou an Ebestel 1:1",
			"Actou 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bre)", () => {
		assert.equal(p.parse("Romaned 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bre)", () => {
		const samples = [
			"Romaned 1:1",
			"Rom. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bre)", () => {
		assert.equal(p.parse("1 Corintied 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintiz 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Cor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corintied 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintiz 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Cor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Corintied 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korintiz 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Cor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Corintied 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korintiz 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Cor. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bre)", () => {
		const samples = [
			"1 Corintied 1:1",
			"1 Korintiz 1:1",
			"1 Cor. 1:1",
			"1. Corintied 1:1",
			"1. Korintiz 1:1",
			"1. Cor. 1:1",
			"I Corintied 1:1",
			"I Korintiz 1:1",
			"I Cor. 1:1",
			"I. Corintied 1:1",
			"I. Korintiz 1:1",
			"I. Cor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bre)", () => {
		assert.equal(p.parse("2 Corintied 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintiz 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Cor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corintied 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintiz 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Cor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Corintied 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korintiz 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Cor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Corintied 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korintiz 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Cor. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bre)", () => {
		const samples = [
			"2 Corintied 1:1",
			"2 Korintiz 1:1",
			"2 Cor. 1:1",
			"2. Corintied 1:1",
			"2. Korintiz 1:1",
			"2. Cor. 1:1",
			"II Corintied 1:1",
			"II Korintiz 1:1",
			"II Cor. 1:1",
			"II. Corintied 1:1",
			"II. Korintiz 1:1",
			"II. Cor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bre)", () => {
		assert.equal(p.parse("Colossied 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Koloseiz 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bre)", () => {
		const samples = [
			"Colossied 1:1",
			"Koloseiz 1:1",
			"Col. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bre)", () => {
		assert.equal(p.parse("Galated 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bre)", () => {
		const samples = [
			"Galated 1:1",
			"Gal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bre)", () => {
		assert.equal(p.parse("Ephezied 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efeziz 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bre)", () => {
		const samples = [
			"Ephezied 1:1",
			"Efeziz 1:1",
			"Eph. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bre)", () => {
		assert.equal(p.parse("Philippied 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipiz 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Philip. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bre)", () => {
		const samples = [
			"Philippied 1:1",
			"Filipiz 1:1",
			"Philip. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bre)", () => {
		assert.equal(p.parse("1 Thessalonied 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonikiz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thess. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessalonied 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonikiz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thess. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thessalonied 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tesalonikiz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thess. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thessalonied 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tesalonikiz 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thess. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bre)", () => {
		const samples = [
			"1 Thessalonied 1:1",
			"1 Tesalonikiz 1:1",
			"1 Thess. 1:1",
			"1. Thessalonied 1:1",
			"1. Tesalonikiz 1:1",
			"1. Thess. 1:1",
			"I Thessalonied 1:1",
			"I Tesalonikiz 1:1",
			"I Thess. 1:1",
			"I. Thessalonied 1:1",
			"I. Tesalonikiz 1:1",
			"I. Thess. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bre)", () => {
		assert.equal(p.parse("2 Thessalonied 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonikiz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thess. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessalonied 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonikiz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thess. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thessalonied 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tesalonikiz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thess. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thessalonied 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tesalonikiz 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thess. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bre)", () => {
		const samples = [
			"2 Thessalonied 1:1",
			"2 Tesalonikiz 1:1",
			"2 Thess. 1:1",
			"2. Thessalonied 1:1",
			"2. Tesalonikiz 1:1",
			"2. Thess. 1:1",
			"II Thessalonied 1:1",
			"II Tesalonikiz 1:1",
			"II Thess. 1:1",
			"II. Thessalonied 1:1",
			"II. Tesalonikiz 1:1",
			"II. Thess. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bre)", () => {
		assert.equal(p.parse("1 Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bre)", () => {
		const samples = [
			"1 Timoteus 1:1",
			"1 Timote 1:1",
			"1 Tim. 1:1",
			"1. Timoteus 1:1",
			"1. Timote 1:1",
			"1. Tim. 1:1",
			"I Timoteus 1:1",
			"I Timote 1:1",
			"I Tim. 1:1",
			"I. Timoteus 1:1",
			"I. Timote 1:1",
			"I. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bre)", () => {
		assert.equal(p.parse("2 Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bre)", () => {
		const samples = [
			"2 Timoteus 1:1",
			"2 Timote 1:1",
			"2 Tim. 1:1",
			"2. Timoteus 1:1",
			"2. Timote 1:1",
			"2. Tim. 1:1",
			"II Timoteus 1:1",
			"II Timote 1:1",
			"II Tim. 1:1",
			"II. Timoteus 1:1",
			"II. Timote 1:1",
			"II. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bre)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bre)", () => {
		const samples = [
			"Titus 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bre)", () => {
		assert.equal(p.parse("Philemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Philem. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bre)", () => {
		const samples = [
			"Philemon 1:1",
			"Filemon 1:1",
			"Philem. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bre)", () => {
		assert.equal(p.parse("Hebreed 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bre)", () => {
		const samples = [
			"Hebreed 1:1",
			"Heb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bre)", () => {
		assert.equal(p.parse("S. Jakes 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakes 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakez 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bre)", () => {
		const samples = [
			"S. Jakes 1:1",
			"Jakes 1:1",
			"Jakez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bre)", () => {
		assert.equal(p.parse("1 Pêr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pêr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pêr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pêr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. S. Per 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Per 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bre)", () => {
		const samples = [
			"1 Pêr 1:1",
			"1. Pêr 1:1",
			"I Pêr 1:1",
			"I. Pêr 1:1",
			"I. S. Per 1:1",
			"1Per 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bre)", () => {
		assert.equal(p.parse("2 S. Per 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Per 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pêr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. S. Per 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Per 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pêr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II S. Per 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Per 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pêr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. S. Per 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Per 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pêr 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bre)", () => {
		const samples = [
			"2 S. Per 1:1",
			"2 Per 1:1",
			"2 Pêr 1:1",
			"2. S. Per 1:1",
			"2. Per 1:1",
			"2. Pêr 1:1",
			"II S. Per 1:1",
			"II Per 1:1",
			"II Pêr 1:1",
			"II. S. Per 1:1",
			"II. Per 1:1",
			"II. Pêr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bre)", () => {
		assert.equal(p.parse("S. Jud 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bre)", () => {
		const samples = [
			"S. Jud 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (bre)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (bre)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle translations (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (bre)", () => {
		assert.deepEqual(p.parse("Lev 1 (MAT1858)").osis_and_translations(), [["Lev.1","MAT1858"]]);
		assert.deepEqual(p.parse("Lev 1 (KOAD21)").osis_and_translations(), [["Lev.1","KOAD21"]]);
		assert.deepEqual(p.parse("Lev 1 (PS1873)").osis_and_translations(), [["Lev.1","PS1873"]]);
		assert.deepEqual(p.parse("Lev 1 (JEN1897)").osis_and_translations(), [["Lev.1","JEN1897"]]);
	});
});
describe("Parser helper should handle book ranges (bre)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bre)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 S. Ian - III S. Ian").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 S. Ian – III S. Ian").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 S. Ian — III S. Ian").osis(), "1John.1-3John.1");
	});
});
