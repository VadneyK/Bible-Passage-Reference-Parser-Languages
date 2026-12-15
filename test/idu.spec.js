import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/idu.js";

describe("Localized book Gen (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (idu)", () => {
		assert.equal(p.parse("Ohútu 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ohút 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (idu)", () => {
		const samples = [
			"Ohútu 1:1",
			"Ohút 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (idu)", () => {
		assert.equal(p.parse("Oōyɛbɛ̄cɛ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Oyɛb 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (idu)", () => {
		const samples = [
			"Oōyɛbɛ̄cɛ 1:1",
			"Oyɛb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (idu)", () => {
		assert.equal(p.parse("Ulīfayi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Ulīf 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (idu)", () => {
		const samples = [
			"Ulīfayi 1:1",
			"Ulīf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (idu)", () => {
		assert.equal(p.parse("Áluka 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Áluk 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (idu)", () => {
		const samples = [
			"Áluka 1:1",
			"Áluk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (idu)", () => {
		assert.equal(p.parse("Ikwūayidɔ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Ikwū 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (idu)", () => {
		const samples = [
			"Ikwūayidɔ 1:1",
			"Ikwū 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (idu)", () => {
		assert.equal(p.parse("Ɔdā Nēé Mafú Lɛ Ujɔ́ɔni 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Mafú 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (idu)", () => {
		const samples = [
			"Ɔdā Nēé Mafú Lɛ Ujɔ́ɔni 1:1",
			"Mafú 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (idu)", () => {
		assert.equal(p.parse("Oblatūkíne 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Obla 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (idu)", () => {
		const samples = [
			"Oblatūkíne 1:1",
			"Obla 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (idu)", () => {
		assert.equal(p.parse("Ujóssuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ujós 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (idu)", () => {
		const samples = [
			"Ujóssuwa 1:1",
			"Ujós 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (idu)", () => {
		assert.equal(p.parse("Ācohɛ́pɔ̄ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Āco 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (idu)", () => {
		const samples = [
			"Ācohɛ́pɔ̄ 1:1",
			"Āco 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (idu)", () => {
		assert.equal(p.parse("Urútu 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Urút 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (idu)", () => {
		const samples = [
			"Urútu 1:1",
			"Urút 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (idu)", () => {
		assert.equal(p.parse("Ayisáya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ayis 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (idu)", () => {
		const samples = [
			"Ayisáya 1:1",
			"Ayis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (idu)", () => {
		assert.equal(p.parse("1 Usámuwɛ̄lu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Usám 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Usámuwɛ̄lu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Usám 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (idu)", () => {
		const samples = [
			"1 Usámuwɛ̄lu 1:1",
			"1 Usám 1:1",
			"1. Usámuwɛ̄lu 1:1",
			"1. Usám 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (idu)", () => {
		assert.equal(p.parse("2 Usámuwɛ̄lu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Usám 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Usámuwɛ̄lu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Usám 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (idu)", () => {
		const samples = [
			"2 Usámuwɛ̄lu 1:1",
			"2 Usám 1:1",
			"2. Usámuwɛ̄lu 1:1",
			"2. Usám 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (idu)", () => {
		assert.equal(p.parse("Ɛ́sira 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ɛ́sra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (idu)", () => {
		const samples = [
			"Ɛ́sira 1:1",
			"Ɛ́sra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (idu)", () => {
		assert.equal(p.parse("Unehemíya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Uneh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (idu)", () => {
		const samples = [
			"Unehemíya 1:1",
			"Uneh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (idu)", () => {
		assert.equal(p.parse("Ɛ́sta 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (idu)", () => {
		const samples = [
			"Ɛ́sta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (idu)", () => {
		assert.equal(p.parse("Ujóbu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ujób 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (idu)", () => {
		const samples = [
			"Ujóbu 1:1",
			"Ujób 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (idu)", () => {
		assert.equal(p.parse("Aíjē Kú Ɛ̄gbā 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Aíjē 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (idu)", () => {
		const samples = [
			"Aíjē Kú Ɛ̄gbā 1:1",
			"Aíjē 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (idu)", () => {
		assert.equal(p.parse("Aíita 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Aíit 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (idu)", () => {
		const samples = [
			"Aíita 1:1",
			"Aíit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (idu)", () => {
		assert.equal(p.parse("Ɔ̄cokóītá 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ɔ̄cok 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (idu)", () => {
		const samples = [
			"Ɔ̄cokóītá 1:1",
			"Ɔ̄cok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (idu)", () => {
		assert.equal(p.parse("Ijē Kú Usólōmɔn 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Usól 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (idu)", () => {
		const samples = [
			"Ijē Kú Usólōmɔn 1:1",
			"Usól 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (idu)", () => {
		assert.equal(p.parse("Ujɛrɛmíya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ujer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (idu)", () => {
		const samples = [
			"Ujɛrɛmíya 1:1",
			"Ujer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (idu)", () => {
		assert.equal(p.parse("Isíkɛ̄lu 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Isík 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (idu)", () => {
		const samples = [
			"Isíkɛ̄lu 1:1",
			"Isík 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (idu)", () => {
		assert.equal(p.parse("Udánīyɛ̄lu 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Udan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (idu)", () => {
		const samples = [
			"Udánīyɛ̄lu 1:1",
			"Udan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (idu)", () => {
		assert.equal(p.parse("Uhosíi 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Uhos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (idu)", () => {
		const samples = [
			"Uhosíi 1:1",
			"Uhos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (idu)", () => {
		assert.equal(p.parse("Ujówɛ̄lu 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Ujów 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (idu)", () => {
		const samples = [
			"Ujówɛ̄lu 1:1",
			"Ujów 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (idu)", () => {
		assert.equal(p.parse("Émɔ̄si 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Émɔs 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (idu)", () => {
		const samples = [
			"Émɔ̄si 1:1",
			"Émɔs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (idu)", () => {
		assert.equal(p.parse("Obadíya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (idu)", () => {
		const samples = [
			"Obadíya 1:1",
			"Obad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (idu)", () => {
		assert.equal(p.parse("Ujóna 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Ujón 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (idu)", () => {
		const samples = [
			"Ujóna 1:1",
			"Ujón 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (idu)", () => {
		assert.equal(p.parse("Umáyíka 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Umáy 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (idu)", () => {
		const samples = [
			"Umáyíka 1:1",
			"Umáy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (idu)", () => {
		assert.equal(p.parse("Unáhum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Unáh 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (idu)", () => {
		const samples = [
			"Unáhum 1:1",
			"Unáh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (idu)", () => {
		assert.equal(p.parse("Uhábakūku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Uháb 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (idu)", () => {
		const samples = [
			"Uhábakūku 1:1",
			"Uháb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (idu)", () => {
		assert.equal(p.parse("Usɛfaníya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Usɛf 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (idu)", () => {
		const samples = [
			"Usɛfaníya 1:1",
			"Usɛf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (idu)", () => {
		assert.equal(p.parse("Uhágāyi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Uhág 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (idu)", () => {
		const samples = [
			"Uhágāyi 1:1",
			"Uhág 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (idu)", () => {
		assert.equal(p.parse("Usakaríya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Usak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (idu)", () => {
		const samples = [
			"Usakaríya 1:1",
			"Usak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (idu)", () => {
		assert.equal(p.parse("Umálakāyi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Umál 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (idu)", () => {
		const samples = [
			"Umálakāyi 1:1",
			"Umál 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (idu)", () => {
		assert.equal(p.parse("Umátiyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Umát 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (idu)", () => {
		const samples = [
			"Umátiyu 1:1",
			"Umát 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (idu)", () => {
		assert.equal(p.parse("Umáki 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Umák 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (idu)", () => {
		const samples = [
			"Umáki 1:1",
			"Umák 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (idu)", () => {
		assert.equal(p.parse("Ulúku 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Ulúk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (idu)", () => {
		const samples = [
			"Ulúku 1:1",
			"Ulúk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (idu)", () => {
		assert.equal(p.parse("1 Ujɔ́ɔni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ujɔ́n 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ujɔ́ɔni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ujɔ́n 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (idu)", () => {
		const samples = [
			"1 Ujɔ́ɔni 1:1",
			"1 Ujɔ́n 1:1",
			"1. Ujɔ́ɔni 1:1",
			"1. Ujɔ́n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (idu)", () => {
		assert.equal(p.parse("2 Ujɔ́ɔni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ujɔ́n 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ujɔ́ɔni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ujɔ́n 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (idu)", () => {
		const samples = [
			"2 Ujɔ́ɔni 1:1",
			"2 Ujɔ́n 1:1",
			"2. Ujɔ́ɔni 1:1",
			"2. Ujɔ́n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (idu)", () => {
		assert.equal(p.parse("3 Ujɔ́ɔni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ujɔ́n 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ujɔ́ɔni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ujɔ́n 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (idu)", () => {
		const samples = [
			"3 Ujɔ́ɔni 1:1",
			"3 Ujɔ́n 1:1",
			"3. Ujɔ́ɔni 1:1",
			"3. Ujɔ́n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (idu)", () => {
		assert.equal(p.parse("Ujɔ́ni 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ujɔ́n 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (idu)", () => {
		const samples = [
			"Ujɔ́ni 1:1",
			"Ujɔ́n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (idu)", () => {
		assert.equal(p.parse("Úklɔ́ Kú Ācotɛ̄hɔ̄ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ācot 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (idu)", () => {
		const samples = [
			"Úklɔ́ Kú Ācotɛ̄hɔ̄ 1:1",
			"Ācot 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (idu)", () => {
		assert.equal(p.parse("1 Úklɔ́ Kú Aɔ́cɛ́ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Úklɔ́ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Úklɔ́ Kú Aɔ́cɛ́ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Úklɔ́ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (idu)", () => {
		const samples = [
			"1 Úklɔ́ Kú Aɔ́cɛ́ 1:1",
			"1 Úklɔ́ 1:1",
			"1. Úklɔ́ Kú Aɔ́cɛ́ 1:1",
			"1. Úklɔ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (idu)", () => {
		assert.equal(p.parse("2 Úklɔ́ Kú Aɔ́cɛ́ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Úklɔ́ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Úklɔ́ Kú Aɔ́cɛ́ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Úklɔ́ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (idu)", () => {
		const samples = [
			"2 Úklɔ́ Kú Aɔ́cɛ́ 1:1",
			"2 Úklɔ́ 1:1",
			"2. Úklɔ́ Kú Aɔ́cɛ́ 1:1",
			"2. Úklɔ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (idu)", () => {
		assert.equal(p.parse("1 Aɔ́cɛ́ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Aɔ́cɛ́ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (idu)", () => {
		const samples = [
			"1 Aɔ́cɛ́ 1:1",
			"1. Aɔ́cɛ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (idu)", () => {
		assert.equal(p.parse("2 Aɔ́cɛ́ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Aɔ́cɛ́ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (idu)", () => {
		const samples = [
			"2 Aɔ́cɛ́ 1:1",
			"2. Aɔ́cɛ́ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (idu)", () => {
		assert.equal(p.parse("Ācɛ Uróm 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Uróm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (idu)", () => {
		const samples = [
			"Ācɛ Uróm 1:1",
			"Uróm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (idu)", () => {
		assert.equal(p.parse("1 Ācɛ Ukɔ́rīnti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ukɔ́r 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ācɛ Ukɔ́rīnti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ukɔ́r 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (idu)", () => {
		const samples = [
			"1 Ācɛ Ukɔ́rīnti 1:1",
			"1 Ukɔ́r 1:1",
			"1. Ācɛ Ukɔ́rīnti 1:1",
			"1. Ukɔ́r 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (idu)", () => {
		assert.equal(p.parse("2 Ācɛ Ukɔ́rīnti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ukɔ́r 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ācɛ Ukɔ́rīnti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ukɔ́r 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (idu)", () => {
		const samples = [
			"2 Ācɛ Ukɔ́rīnti 1:1",
			"2 Ukɔ́r 1:1",
			"2. Ācɛ Ukɔ́rīnti 1:1",
			"2. Ukɔ́r 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (idu)", () => {
		assert.equal(p.parse("Ācɛ Ukólōsi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Ukól 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (idu)", () => {
		const samples = [
			"Ācɛ Ukólōsi 1:1",
			"Ukól 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (idu)", () => {
		assert.equal(p.parse("Ācɛ Ugalésīya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ugal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (idu)", () => {
		const samples = [
			"Ācɛ Ugalésīya 1:1",
			"Ugal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (idu)", () => {
		assert.equal(p.parse("Ācɛ Ɛ́fēsɔsi 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛfɛs 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (idu)", () => {
		const samples = [
			"Ācɛ Ɛ́fēsɔsi 1:1",
			"Ɛfɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (idu)", () => {
		assert.equal(p.parse("Ācɛ Ufílipāyi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Ufíl 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (idu)", () => {
		const samples = [
			"Ācɛ Ufílipāyi 1:1",
			"Ufíl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (idu)", () => {
		assert.equal(p.parse("1 Ācɛ Utesaloníka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Utɛs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ācɛ Utesaloníka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Utɛs 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (idu)", () => {
		const samples = [
			"1 Ācɛ Utesaloníka 1:1",
			"1 Utɛs 1:1",
			"1. Ācɛ Utesaloníka 1:1",
			"1. Utɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (idu)", () => {
		assert.equal(p.parse("2 Ācɛ Utesaloníka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Utɛs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ācɛ Utesaloníka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Utɛs 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (idu)", () => {
		const samples = [
			"2 Ācɛ Utesaloníka 1:1",
			"2 Utɛs 1:1",
			"2. Ācɛ Utesaloníka 1:1",
			"2. Utɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (idu)", () => {
		assert.equal(p.parse("1 Utímōti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Utím 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Utímōti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Utím 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (idu)", () => {
		const samples = [
			"1 Utímōti 1:1",
			"1 Utím 1:1",
			"1. Utímōti 1:1",
			"1. Utím 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (idu)", () => {
		assert.equal(p.parse("2 Utímōti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Utím 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Utímōti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Utím 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (idu)", () => {
		const samples = [
			"2 Utímōti 1:1",
			"2 Utím 1:1",
			"2. Utímōti 1:1",
			"2. Utím 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (idu)", () => {
		assert.equal(p.parse("Utáyítɔ̄si 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Utáy 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (idu)", () => {
		const samples = [
			"Utáyítɔ̄si 1:1",
			"Utáy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (idu)", () => {
		assert.equal(p.parse("Ufílīmɔn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Ufím 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (idu)", () => {
		const samples = [
			"Ufílīmɔn 1:1",
			"Ufím 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (idu)", () => {
		assert.equal(p.parse("Ācɛ Uhíbru 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Uhíb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (idu)", () => {
		const samples = [
			"Ācɛ Uhíbru 1:1",
			"Uhíb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (idu)", () => {
		assert.equal(p.parse("Ujɛ́mīsi 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ujém 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (idu)", () => {
		const samples = [
			"Ujɛ́mīsi 1:1",
			"Ujém 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (idu)", () => {
		assert.equal(p.parse("1 Upíta 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Upít 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Upíta 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Upít 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (idu)", () => {
		const samples = [
			"1 Upíta 1:1",
			"1 Upít 1:1",
			"1. Upíta 1:1",
			"1. Upít 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (idu)", () => {
		assert.equal(p.parse("2 Upíta 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Upít 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Upíta 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Upít 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (idu)", () => {
		const samples = [
			"2 Upíta 1:1",
			"2 Upít 1:1",
			"2. Upíta 1:1",
			"2. Upít 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (idu)", () => {
		assert.equal(p.parse("Ujúudu 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Ujúd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (idu)", () => {
		const samples = [
			"Ujúudu 1:1",
			"Ujúd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (idu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (idu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ujɔ́ɔni - 3 Ujɔ́ɔni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ujɔ́ɔni – 3 Ujɔ́ɔni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ujɔ́ɔni — 3 Ujɔ́ɔni").osis(), "1John.1-3John.1");
	});
});
