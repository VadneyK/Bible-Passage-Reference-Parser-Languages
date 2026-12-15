import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mzi.js";

describe("Localized book Gen (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (mzi)", () => {
		assert.equal(p.parse("Jenesii̱s 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Jen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (mzi)", () => {
		const samples = [
			"Jenesii̱s 1:1",
			"Jen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (mzi)", () => {
		assert.equal(p.parse("Éksondo̱ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Eks 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (mzi)", () => {
		const samples = [
			"Éksondo̱ 1:1",
			"Eks 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (mzi)", () => {
		assert.equal(p.parse("Lebitiko̱ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Leb 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (mzi)", () => {
		const samples = [
			"Lebitiko̱ 1:1",
			"Leb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (mzi)", () => {
		assert.equal(p.parse("Xki̱ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (mzi)", () => {
		const samples = [
			"Xki̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (mzi)", () => {
		assert.equal(p.parse("Kjo̱a̱chaꞌaá 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kjo 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (mzi)", () => {
		const samples = [
			"Kjo̱a̱chaꞌaá 1:1",
			"Kjo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mzi)", () => {
		assert.equal(p.parse("Ni xi akakoo̱ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Nxa 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mzi)", () => {
		const samples = [
			"Ni xi akakoo̱ 1:1",
			"Nxa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (mzi)", () => {
		assert.equal(p.parse("Ndeuteronomio̱ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Nde 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (mzi)", () => {
		const samples = [
			"Ndeuteronomio̱ 1:1",
			"Nde 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (mzi)", () => {
		assert.equal(p.parse("Na̱ Ruu̱t 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Nar 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (mzi)", () => {
		const samples = [
			"Na̱ Ruu̱t 1:1",
			"Nar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (mzi)", () => {
		assert.equal(p.parse("Na̱ Estee̱r (Ebreo̱) 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Na̱ Estee̱r 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Nae 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (mzi)", () => {
		const samples = [
			"Na̱ Estee̱r (Ebreo̱) 1:1",
			"Na̱ Estee̱r 1:1",
			"Nae 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (mzi)", () => {
		assert.equal(p.parse("Joo̱b 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Joo 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (mzi)", () => {
		const samples = [
			"Joo̱b 1:1",
			"Joo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (mzi)", () => {
		assert.equal(p.parse("Xo̱jo̱n Salmoo̱ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Xsl 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (mzi)", () => {
		const samples = [
			"Xo̱jo̱n Salmoo̱ 1:1",
			"Xsl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (mzi)", () => {
		assert.equal(p.parse("Énkjínkón 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Enk 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (mzi)", () => {
		const samples = [
			"Énkjínkón 1:1",
			"Enk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (mzi)", () => {
		assert.equal(p.parse("Eklesiastee̱ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ekl 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (mzi)", () => {
		const samples = [
			"Eklesiastee̱ 1:1",
			"Ekl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (mzi)", () => {
		assert.equal(p.parse("Én xí nda xi ꞌniú tsjatsó ngasee̱ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Exn 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (mzi)", () => {
		const samples = [
			"Én xí nda xi ꞌniú tsjatsó ngasee̱ 1:1",
			"Exn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (mzi)", () => {
		assert.equal(p.parse("Jonaa̱ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (mzi)", () => {
		const samples = [
			"Jonaa̱ 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mzi)", () => {
		assert.equal(p.parse("Matioo̱ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mzi)", () => {
		const samples = [
			"Matioo̱ 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mzi)", () => {
		assert.equal(p.parse("Markoo̱ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mzi)", () => {
		const samples = [
			"Markoo̱ 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mzi)", () => {
		assert.equal(p.parse("Rkaa̱ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Rka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mzi)", () => {
		const samples = [
			"Rkaa̱ 1:1",
			"Rka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mzi)", () => {
		assert.equal(p.parse("1xj 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Xo̱jo̱o̱n Juaa̱ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Xo̱jo̱o̱n Juaa̱ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mzi)", () => {
		const samples = [
			"1xj 1:1",
			"1 Xo̱jo̱o̱n Juaa̱ 1:1",
			"1. Xo̱jo̱o̱n Juaa̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mzi)", () => {
		assert.equal(p.parse("2xj 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Xo̱jo̱o̱n Juaa̱ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Xo̱jo̱o̱n Juaa̱ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mzi)", () => {
		const samples = [
			"2xj 1:1",
			"2 Xo̱jo̱o̱n Juaa̱ 1:1",
			"2. Xo̱jo̱o̱n Juaa̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mzi)", () => {
		assert.equal(p.parse("3 Xo̱jo̱o̱n Juaa̱ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3xj 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mzi)", () => {
		const samples = [
			"3 Xo̱jo̱o̱n Juaa̱ 1:1",
			"3xj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mzi)", () => {
		assert.equal(p.parse("Juaa̱ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jua 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mzi)", () => {
		const samples = [
			"Juaa̱ 1:1",
			"Jua 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mzi)", () => {
		assert.equal(p.parse("Ni xi kamá 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Nxk 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mzi)", () => {
		const samples = [
			"Ni xi kamá 1:1",
			"Nxk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mzi)", () => {
		assert.equal(p.parse("Xota̱ Roma̱ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Xro 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mzi)", () => {
		const samples = [
			"Xota̱ Roma̱ 1:1",
			"Xro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mzi)", () => {
		assert.equal(p.parse("1 Xota̱ Korinto̱ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Xota̱ Korinto̱ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1xk 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mzi)", () => {
		const samples = [
			"1 Xota̱ Korinto̱ 1:1",
			"1. Xota̱ Korinto̱ 1:1",
			"1xk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mzi)", () => {
		assert.equal(p.parse("2 Xota̱ Korinto̱ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Xota̱ Korinto̱ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2xk 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mzi)", () => {
		const samples = [
			"2 Xota̱ Korinto̱ 1:1",
			"2. Xota̱ Korinto̱ 1:1",
			"2xk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mzi)", () => {
		assert.equal(p.parse("Xota̱ Kolosa̱ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Xko 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mzi)", () => {
		const samples = [
			"Xota̱ Kolosa̱ 1:1",
			"Xko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mzi)", () => {
		assert.equal(p.parse("Xota̱ Ngalasia̱ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Xga 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mzi)", () => {
		const samples = [
			"Xota̱ Ngalasia̱ 1:1",
			"Xga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mzi)", () => {
		assert.equal(p.parse("Xota̱ Éfeso̱ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Xef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mzi)", () => {
		const samples = [
			"Xota̱ Éfeso̱ 1:1",
			"Xef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mzi)", () => {
		assert.equal(p.parse("Xota̱ Filipo̱ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Xfi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mzi)", () => {
		const samples = [
			"Xota̱ Filipo̱ 1:1",
			"Xfi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mzi)", () => {
		assert.equal(p.parse("1 Xota̱ Tesalónika̱ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Xota̱ Tesalónika̱ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1xt 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mzi)", () => {
		const samples = [
			"1 Xota̱ Tesalónika̱ 1:1",
			"1. Xota̱ Tesalónika̱ 1:1",
			"1xt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mzi)", () => {
		assert.equal(p.parse("2 Xota̱ Tesalónika̱ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Xota̱ Tesalónika̱ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2xt 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mzi)", () => {
		const samples = [
			"2 Xota̱ Tesalónika̱ 1:1",
			"2. Xota̱ Tesalónika̱ 1:1",
			"2xt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mzi)", () => {
		assert.equal(p.parse("1 Timoo̱ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoo̱ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mzi)", () => {
		const samples = [
			"1 Timoo̱ 1:1",
			"1. Timoo̱ 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mzi)", () => {
		assert.equal(p.parse("2 Timoo̱ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoo̱ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mzi)", () => {
		const samples = [
			"2 Timoo̱ 1:1",
			"2. Timoo̱ 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mzi)", () => {
		assert.equal(p.parse("Titoo̱ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mzi)", () => {
		const samples = [
			"Titoo̱ 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mzi)", () => {
		assert.equal(p.parse("Filemoo̱ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mzi)", () => {
		const samples = [
			"Filemoo̱ 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mzi)", () => {
		assert.equal(p.parse("Xota̱ Ebreo̱ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Xeb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mzi)", () => {
		const samples = [
			"Xota̱ Ebreo̱ 1:1",
			"Xeb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mzi)", () => {
		assert.equal(p.parse("Xo̱jo̱o̱n Sandiyaá 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Xsa 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mzi)", () => {
		const samples = [
			"Xo̱jo̱o̱n Sandiyaá 1:1",
			"Xsa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mzi)", () => {
		assert.equal(p.parse("1 Xo̱jo̱o̱n Peé 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Xo̱jo̱o̱n Peé 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1xp 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mzi)", () => {
		const samples = [
			"1 Xo̱jo̱o̱n Peé 1:1",
			"1. Xo̱jo̱o̱n Peé 1:1",
			"1xp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mzi)", () => {
		assert.equal(p.parse("2 Xo̱jo̱o̱n Peé 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Xo̱jo̱o̱n Peé 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2xp 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mzi)", () => {
		const samples = [
			"2 Xo̱jo̱o̱n Peé 1:1",
			"2. Xo̱jo̱o̱n Peé 1:1",
			"2xp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mzi)", () => {
		assert.equal(p.parse("Xo̱jo̱o̱n Jundaa̱ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Xju 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mzi)", () => {
		const samples = [
			"Xo̱jo̱o̱n Jundaa̱ 1:1",
			"Xju 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mzi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mzi)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1xj - 3 Xo̱jo̱o̱n Juaa̱").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1xj – 3 Xo̱jo̱o̱n Juaa̱").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1xj — 3 Xo̱jo̱o̱n Juaa̱").osis(), "1John.1-3John.1");
	});
});
