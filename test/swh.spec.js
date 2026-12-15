import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/swh.js";

describe("Localized book Gen (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (swh)", () => {
		assert.equal(p.parse("1 Mose 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mwanzo 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mwa 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (swh)", () => {
		const samples = [
			"1 Mose 1:1",
			"Mwanzo 1:1",
			"Mwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (swh)", () => {
		assert.equal(p.parse("2 Mose 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kutoka 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kut 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (swh)", () => {
		const samples = [
			"2 Mose 1:1",
			"Kutoka 1:1",
			"Kut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (swh)", () => {
		assert.equal(p.parse("Danieli na Makuhani wa Beli 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Danieli na Joka 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("DaJok 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bejo 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (swh)", () => {
		const samples = [
			"Danieli na Makuhani wa Beli 1:1",
			"Danieli na Joka 1:1",
			"DaJok 1:1",
			"Bejo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (swh)", () => {
		assert.equal(p.parse("Mambo ya Walawi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("3 Mose 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Walawi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lawi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Law 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (swh)", () => {
		const samples = [
			"Mambo ya Walawi 1:1",
			"3 Mose 1:1",
			"Walawi 1:1",
			"Lawi 1:1",
			"Law 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (swh)", () => {
		assert.equal(p.parse("4 Mose 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Hesabu 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Hes 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (swh)", () => {
		const samples = [
			"4 Mose 1:1",
			"Hesabu 1:1",
			"Hes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (swh)", () => {
		assert.equal(p.parse("Yoshua Mwana wa Sira 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sira 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (swh)", () => {
		const samples = [
			"Yoshua Mwana wa Sira 1:1",
			"Sira 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (swh)", () => {
		assert.equal(p.parse("Hekima ya Solomoni 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Hekima ya Sulemani 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Hekima ya 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Hek 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (swh)", () => {
		const samples = [
			"Hekima ya Solomoni 1:1",
			"Hekima ya Sulemani 1:1",
			"Hekima ya 1:1",
			"Hek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (swh)", () => {
		assert.equal(p.parse("Maombolezo 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Omb. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Mao 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Omb 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (swh)", () => {
		const samples = [
			"Maombolezo 1:1",
			"Omb. 1:1",
			"Mao 1:1",
			"Omb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (swh)", () => {
		assert.equal(p.parse("Barua ya Yeremia 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("BarYer 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("WaYer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (swh)", () => {
		const samples = [
			"Barua ya Yeremia 1:1",
			"BarYer 1:1",
			"WaYer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (swh)", () => {
		assert.equal(p.parse("Ufunuo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ufu. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ufu 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (swh)", () => {
		const samples = [
			"Ufunuo 1:1",
			"Ufu. 1:1",
			"Ufu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (swh)", () => {
		assert.equal(p.parse("Kumbukumbu la Sheria 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Kumbukumbu la Torati 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Kumbukumbu 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("5 Mose 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Kumb 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Kum 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (swh)", () => {
		const samples = [
			"Kumbukumbu la Sheria 1:1",
			"Kumbukumbu la Torati 1:1",
			"Kumbukumbu 1:1",
			"5 Mose 1:1",
			"Kumb 1:1",
			"Kum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (swh)", () => {
		assert.equal(p.parse("Yoshua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yosua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yos. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yosh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (swh)", () => {
		const samples = [
			"Yoshua 1:1",
			"Yosua 1:1",
			"Yos. 1:1",
			"Yosh 1:1",
			"Yos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (swh)", () => {
		assert.equal(p.parse("Waamuzi 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Amu. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Amu 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (swh)", () => {
		const samples = [
			"Waamuzi 1:1",
			"Amu. 1:1",
			"Amu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (swh)", () => {
		assert.equal(p.parse("Ruthu 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruti 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (swh)", () => {
		const samples = [
			"Ruthu 1:1",
			"Ruti 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (swh)", () => {
		assert.equal(p.parse("Yesaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yes. 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (swh)", () => {
		const samples = [
			"Yesaya 1:1",
			"Isaya 1:1",
			"Yes. 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (swh)", () => {
		assert.equal(p.parse("1 Samueli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samueli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Samweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (swh)", () => {
		const samples = [
			"1 Samueli 1:1",
			"1 Samweli 1:1",
			"1 Sam. 1:1",
			"1 Sam 1:1",
			"1. Samueli 1:1",
			"1. Samweli 1:1",
			"1. Sam. 1:1",
			"1. Sam 1:1",
			"1Samweli 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (swh)", () => {
		assert.equal(p.parse("2 Samueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Samweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (swh)", () => {
		const samples = [
			"2 Samueli 1:1",
			"2 Samweli 1:1",
			"2 Sam. 1:1",
			"2 Sam 1:1",
			"2. Samueli 1:1",
			"2. Samweli 1:1",
			"2. Sam. 1:1",
			"2. Sam 1:1",
			"2Samweli 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (swh)", () => {
		assert.equal(p.parse("1 Wafalme 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Fal. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Fal 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Wafalme 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Fal. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Fal 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Fal 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (swh)", () => {
		const samples = [
			"1 Wafalme 1:1",
			"1 Fal. 1:1",
			"1 Fal 1:1",
			"1. Wafalme 1:1",
			"1. Fal. 1:1",
			"1. Fal 1:1",
			"1Fal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (swh)", () => {
		assert.equal(p.parse("2 Wafalme 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Fal. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Fal 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Wafalme 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Fal. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Fal 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Fal 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (swh)", () => {
		const samples = [
			"2 Wafalme 1:1",
			"2 Fal. 1:1",
			"2 Fal 1:1",
			"2. Wafalme 1:1",
			"2. Fal. 1:1",
			"2. Fal 1:1",
			"2Fal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (swh)", () => {
		assert.equal(p.parse("1 Mambo ya Nyakati 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Nyakati 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Mambo 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Nya 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Mambo ya Nyakati 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Nyakati 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Mambo 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Nya 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Nya 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (swh)", () => {
		const samples = [
			"1 Mambo ya Nyakati 1:1",
			"1 Nyakati 1:1",
			"1 Mambo 1:1",
			"1 Nya 1:1",
			"1. Mambo ya Nyakati 1:1",
			"1. Nyakati 1:1",
			"1. Mambo 1:1",
			"1. Nya 1:1",
			"1Nya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (swh)", () => {
		assert.equal(p.parse("2 Mambo ya Nyakati 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Nyakati 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Mambo 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Nya 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Mambo ya Nyakati 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Nyakati 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Mambo 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Nya 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Nya 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (swh)", () => {
		const samples = [
			"2 Mambo ya Nyakati 1:1",
			"2 Nyakati 1:1",
			"2 Mambo 1:1",
			"2 Nya 1:1",
			"2. Mambo ya Nyakati 1:1",
			"2. Nyakati 1:1",
			"2. Mambo 1:1",
			"2. Nya 1:1",
			"2Nya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (swh)", () => {
		assert.equal(p.parse("Ezera 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (swh)", () => {
		const samples = [
			"Ezera 1:1",
			"Ezr. 1:1",
			"Ezra 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (swh)", () => {
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh. 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (swh)", () => {
		const samples = [
			"Nehemia 1:1",
			"Neh. 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (swh)", () => {
		assert.equal(p.parse("Ayubu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Iyobu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Yobu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ayu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Iy. 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ay 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (swh)", () => {
		const samples = [
			"Ayubu 1:1",
			"Iyobu 1:1",
			"Yobu 1:1",
			"Ayu 1:1",
			"Iy. 1:1",
			"Ay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (swh)", () => {
		assert.equal(p.parse("Mashangilio 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Zaburi 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sh. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Zab 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Za 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (swh)", () => {
		const samples = [
			"Mashangilio 1:1",
			"Zaburi 1:1",
			"Sh. 1:1",
			"Zab 1:1",
			"Za 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (swh)", () => {
		assert.equal(p.parse("Sala ya Azaria 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("SaAza 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (swh)", () => {
		const samples = [
			"Sala ya Azaria 1:1",
			"SaAza 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (swh)", () => {
		assert.equal(p.parse("Methali 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Mithali 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Mifano 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Fano. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Meth 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Mit 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (swh)", () => {
		const samples = [
			"Methali 1:1",
			"Mithali 1:1",
			"Mifano 1:1",
			"Fano. 1:1",
			"Meth 1:1",
			"Mit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (swh)", () => {
		assert.equal(p.parse("Mpiga mbiu 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mhubiri 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mbiu. 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mhu 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (swh)", () => {
		const samples = [
			"Mpiga mbiu 1:1",
			"Mhubiri 1:1",
			"Mbiu. 1:1",
			"Mhu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (swh)", () => {
		assert.equal(p.parse("Wimbo wa Vijana 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("WimVij 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (swh)", () => {
		const samples = [
			"Wimbo wa Vijana 1:1",
			"WimVij 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (swh)", () => {
		assert.equal(p.parse("Wimbo Ulio Bora 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Wimbo mkuu 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Imbo. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Wimbo 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Wim 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (swh)", () => {
		const samples = [
			"Wimbo Ulio Bora 1:1",
			"Wimbo mkuu 1:1",
			"Imbo. 1:1",
			"Wimbo 1:1",
			"Wim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (swh)", () => {
		assert.equal(p.parse("Yeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (swh)", () => {
		const samples = [
			"Yeremia 1:1",
			"Yer. 1:1",
			"Yer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (swh)", () => {
		assert.equal(p.parse("Ezekieli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eze 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (swh)", () => {
		const samples = [
			"Ezekieli 1:1",
			"Ez. 1:1",
			"Eze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (swh)", () => {
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (swh)", () => {
		const samples = [
			"Dan. 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (swh)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos. 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (swh)", () => {
		const samples = [
			"Hosea 1:1",
			"Hos. 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (swh)", () => {
		assert.equal(p.parse("Yoeli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yoe. 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yoe 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (swh)", () => {
		const samples = [
			"Yoeli 1:1",
			"Yoe. 1:1",
			"Yoe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (swh)", () => {
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo. 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (swh)", () => {
		const samples = [
			"Amosi 1:1",
			"Amo. 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (swh)", () => {
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (swh)", () => {
		const samples = [
			"Obadia 1:1",
			"Oba. 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (swh)", () => {
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (swh)", () => {
		const samples = [
			"Yona 1:1",
			"Yon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (swh)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (swh)", () => {
		const samples = [
			"Mika 1:1",
			"MiK 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (swh)", () => {
		assert.equal(p.parse("Nahumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (swh)", () => {
		const samples = [
			"Nahumu 1:1",
			"Nah. 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (swh)", () => {
		assert.equal(p.parse("Habakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (swh)", () => {
		const samples = [
			"Habakuki 1:1",
			"Hab. 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (swh)", () => {
		assert.equal(p.parse("Sefania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef. 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (swh)", () => {
		const samples = [
			"Sefania 1:1",
			"Sef. 1:1",
			"Sef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (swh)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag. 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (swh)", () => {
		const samples = [
			"Hagai 1:1",
			"Hag. 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (swh)", () => {
		assert.equal(p.parse("Zakaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zekaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak. 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zek 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (swh)", () => {
		const samples = [
			"Zakaria 1:1",
			"Zekaria 1:1",
			"Zak. 1:1",
			"Zek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (swh)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (swh)", () => {
		const samples = [
			"Malaki 1:1",
			"Mal. 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (swh)", () => {
		assert.equal(p.parse("Mattayo Mt. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mathayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (swh)", () => {
		const samples = [
			"Mattayo Mt. 1:1",
			"Mathayo 1:1",
			"Mateo 1:1",
			"Mat. 1:1",
			"Mat 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (swh)", () => {
		assert.equal(p.parse("Marko Mt. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (swh)", () => {
		const samples = [
			"Marko Mt. 1:1",
			"Marko 1:1",
			"Mar. 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (swh)", () => {
		assert.equal(p.parse("Luka Mt. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (swh)", () => {
		const samples = [
			"Luka Mt. 1:1",
			"Luk. 1:1",
			"Luka 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (swh)", () => {
		assert.equal(p.parse("1Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Yn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (swh)", () => {
		const samples = [
			"1Yohana 1:1",
			"1Yn 1:1",
			"1 Yohana 1:1",
			"1 Yohane 1:1",
			"1 Yoh. 1:1",
			"1 Yoh 1:1",
			"1. Yohana 1:1",
			"1. Yohane 1:1",
			"1. Yoh. 1:1",
			"1. Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (swh)", () => {
		assert.equal(p.parse("2Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Yn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (swh)", () => {
		const samples = [
			"2Yohana 1:1",
			"2Yn 1:1",
			"2 Yohana 1:1",
			"2 Yohane 1:1",
			"2 Yoh. 1:1",
			"2 Yoh 1:1",
			"2. Yohana 1:1",
			"2. Yohane 1:1",
			"2. Yoh. 1:1",
			"2. Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (swh)", () => {
		assert.equal(p.parse("3 Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yohane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoh. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (swh)", () => {
		const samples = [
			"3 Yohana 1:1",
			"3 Yohane 1:1",
			"3Yohana 1:1",
			"3 Yoh. 1:1",
			"3 Yoh 1:1",
			"3Yn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (swh)", () => {
		assert.equal(p.parse("Yohana Mt. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yohana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yohane 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yh 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (swh)", () => {
		const samples = [
			"Yohana Mt. 1:1",
			"Yohana 1:1",
			"Yohane 1:1",
			"Yoh. 1:1",
			"Yoh 1:1",
			"Yh 1:1",
			"Yn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (swh)", () => {
		assert.equal(p.parse("Matendo ya Mitume 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Matendo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tume. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mate 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mdo 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (swh)", () => {
		const samples = [
			"Matendo ya Mitume 1:1",
			"Matendo 1:1",
			"Tume. 1:1",
			"Mate 1:1",
			"Mdo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (swh)", () => {
		assert.equal(p.parse("waRoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Warumi 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rum 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (swh)", () => {
		const samples = [
			"waRoma 1:1",
			"Warumi 1:1",
			"Rom. 1:1",
			"Rom 1:1",
			"Rum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (swh)", () => {
		assert.equal(p.parse("1 Wakorintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Wakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Wakorintho 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Wakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (swh)", () => {
		const samples = [
			"1 Wakorintho 1:1",
			"1 Wakorinto 1:1",
			"1 Kor. 1:1",
			"1 Kor 1:1",
			"1. Wakorintho 1:1",
			"1. Wakorinto 1:1",
			"1. Kor. 1:1",
			"1. Kor 1:1",
			"1Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (swh)", () => {
		assert.equal(p.parse("2 Wakorintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Wakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Wakorintho 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Wakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (swh)", () => {
		const samples = [
			"2 Wakorintho 1:1",
			"2 Wakorinto 1:1",
			"2 Kor. 1:1",
			"2 Kor 1:1",
			"2. Wakorintho 1:1",
			"2. Wakorinto 1:1",
			"2. Kor. 1:1",
			"2. Kor 1:1",
			"2Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (swh)", () => {
		assert.equal(p.parse("Wakolossai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Wakolosai 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Wakolose 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (swh)", () => {
		const samples = [
			"Wakolossai 1:1",
			"Wakolosai 1:1",
			"Wakolose 1:1",
			"Kol. 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (swh)", () => {
		assert.equal(p.parse("Wagalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (swh)", () => {
		const samples = [
			"Wagalatia 1:1",
			"Gal. 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (swh)", () => {
		assert.equal(p.parse("Waefeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (swh)", () => {
		const samples = [
			"Waefeso 1:1",
			"Ef. 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (swh)", () => {
		assert.equal(p.parse("waFilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (swh)", () => {
		const samples = [
			"waFilipi 1:1",
			"Fil. 1:1",
			"Fil 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (swh)", () => {
		assert.equal(p.parse("1 Wathessaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Wathesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Watesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 The 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Wathessaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Wathesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Watesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. The 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1The 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (swh)", () => {
		const samples = [
			"1 Wathessaloniki 1:1",
			"1 Wathesalonike 1:1",
			"1 Watesalonike 1:1",
			"1 Tes. 1:1",
			"1 Thes 1:1",
			"1 The 1:1",
			"1. Wathessaloniki 1:1",
			"1. Wathesalonike 1:1",
			"1. Watesalonike 1:1",
			"1. Tes. 1:1",
			"1. Thes 1:1",
			"1. The 1:1",
			"1The 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (swh)", () => {
		assert.equal(p.parse("2 Wathessaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Wathesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Watesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 The 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Wathessaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Wathesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Watesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. The 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2The 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (swh)", () => {
		const samples = [
			"2 Wathessaloniki 1:1",
			"2 Wathesalonike 1:1",
			"2 Watesalonike 1:1",
			"2 Tes. 1:1",
			"2 Thes 1:1",
			"2 The 1:1",
			"2. Wathessaloniki 1:1",
			"2. Wathesalonike 1:1",
			"2. Watesalonike 1:1",
			"2. Tes. 1:1",
			"2. Thes 1:1",
			"2. The 1:1",
			"2The 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (swh)", () => {
		assert.equal(p.parse("1 Timotheo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotheo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Timotheo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (swh)", () => {
		const samples = [
			"1 Timotheo 1:1",
			"1 Timoteo 1:1",
			"1 Tim. 1:1",
			"1 Tim 1:1",
			"1. Timotheo 1:1",
			"1. Timoteo 1:1",
			"1. Tim. 1:1",
			"1. Tim 1:1",
			"1Timotheo 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (swh)", () => {
		assert.equal(p.parse("2 Timotheo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotheo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Timotheo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (swh)", () => {
		const samples = [
			"2 Timotheo 1:1",
			"2 Timoteo 1:1",
			"2 Tim. 1:1",
			"2 Tim 1:1",
			"2. Timotheo 1:1",
			"2. Timoteo 1:1",
			"2. Tim. 1:1",
			"2. Tim 1:1",
			"2Timotheo 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (swh)", () => {
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (swh)", () => {
		const samples = [
			"Tit. 1:1",
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (swh)", () => {
		assert.equal(p.parse("Filemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (swh)", () => {
		const samples = [
			"Filemoni 1:1",
			"Filemon 1:1",
			"File. 1:1",
			"File 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (swh)", () => {
		assert.equal(p.parse("Waraka kwa Waebrania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Waebrania 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Waebureo 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebr. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (swh)", () => {
		const samples = [
			"Waraka kwa Waebrania 1:1",
			"Waebrania 1:1",
			"Waebureo 1:1",
			"Ebr. 1:1",
			"Ebr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (swh)", () => {
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (swh)", () => {
		const samples = [
			"Yakobo 1:1",
			"Yak. 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (swh)", () => {
		assert.equal(p.parse("1 Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petr. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petr. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Petro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (swh)", () => {
		const samples = [
			"1 Petero 1:1",
			"1 Petr. 1:1",
			"1 Petro 1:1",
			"1 Pet 1:1",
			"1. Petero 1:1",
			"1. Petr. 1:1",
			"1. Petro 1:1",
			"1. Pet 1:1",
			"1Petro 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (swh)", () => {
		assert.equal(p.parse("2 Petero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petr. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petr. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Petro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (swh)", () => {
		const samples = [
			"2 Petero 1:1",
			"2 Petr. 1:1",
			"2 Petro 1:1",
			"2 Pet 1:1",
			"2. Petero 1:1",
			"2. Petr. 1:1",
			"2. Petro 1:1",
			"2. Pet 1:1",
			"2Petro 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (swh)", () => {
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (swh)", () => {
		const samples = [
			"Yuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (swh)", () => {
		assert.equal(p.parse("Tobiti 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (swh)", () => {
		const samples = [
			"Tobiti 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (swh)", () => {
		assert.equal(p.parse("Yudithi 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Yudi 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Ydt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (swh)", () => {
		const samples = [
			"Yudithi 1:1",
			"Yudi 1:1",
			"Ydt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (swh)", () => {
		assert.equal(p.parse("Baruku 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (swh)", () => {
		const samples = [
			"Baruku 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (swh)", () => {
		assert.equal(p.parse("Susana 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (swh)", () => {
		const samples = [
			"Susana 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (swh)", () => {
		assert.equal(p.parse("1 Wamakabayo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Wamakabayo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Mak 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (swh)", () => {
		const samples = [
			"1 Wamakabayo 1:1",
			"1 Mak 1:1",
			"1. Wamakabayo 1:1",
			"1. Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (swh)", () => {
		assert.equal(p.parse("2 Wamakabayo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Wamakabayo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Mak 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (swh)", () => {
		const samples = [
			"2 Wamakabayo 1:1",
			"2 Mak 1:1",
			"2. Wamakabayo 1:1",
			"2. Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (swh)", () => {
		assert.equal(p.parse("Esteri 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est. 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Es 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (swh)", () => {
		const samples = [
			"Esteri 1:1",
			"Est. 1:1",
			"Est 1:1",
			"Es 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (swh)", () => {
		assert.equal(p.parse("Esta (Gir) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Est (Gir) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Esta G 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("EstG 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Estk 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("EsG 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (swh)", () => {
		const samples = [
			"Esta (Gir) 1:1",
			"Est (Gir) 1:1",
			"Esta G 1:1",
			"EstG 1:1",
			"Estk 1:1",
			"EsG 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude,Jdt (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude,Jdt (swh)", () => {
		assert.equal(p.parse("Yud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude,Jdt (swh)", () => {
		const samples = [
			"Yud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth,GkEsth (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth,GkEsth (swh)", () => {
		assert.equal(p.parse("Esta 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth,GkEsth (swh)", () => {
		const samples = [
			"Esta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (swh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (swh)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yohana - 3 Yohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yohana – 3 Yohana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yohana — 3 Yohana").osis(), "1John.1-3John.1");
	});
});
