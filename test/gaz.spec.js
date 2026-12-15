import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gaz.js";

describe("Localized book Gen (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (gaz)", () => {
		assert.equal(p.parse("Seera Uumamaa 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Uumama 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Uma 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ኡመመ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ኡመ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (gaz)", () => {
		const samples = [
			"Seera Uumamaa 1:1",
			"Uumama 1:1",
			"Uma 1:1",
			"ኡመመ 1:1",
			"ኡመ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (gaz)", () => {
		assert.equal(p.parse("Seera Ba'uu 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Baʼuu 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Bau 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("በኡ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (gaz)", () => {
		const samples = [
			"Seera Ba'uu 1:1",
			"Baʼuu 1:1",
			"Bau 1:1",
			"በኡ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (gaz)", () => {
		assert.equal(p.parse("Seera Lewwootaa 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lewwota 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lew 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ሌዎተ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ሌዎ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (gaz)", () => {
		const samples = [
			"Seera Lewwootaa 1:1",
			"Lewwota 1:1",
			"Lew 1:1",
			"ሌዎተ 1:1",
			"ሌዎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (gaz)", () => {
		assert.equal(p.parse("Seera Lakkoobsaa 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Lakkoobsa 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ለኮብሰ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Lak 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ለኮ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (gaz)", () => {
		const samples = [
			"Seera Lakkoobsaa 1:1",
			"Lakkoobsa 1:1",
			"ለኮብሰ 1:1",
			"Lak 1:1",
			"ለኮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (gaz)", () => {
		assert.equal(p.parse("Faaruu Ermiyaas 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Faaruu 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Faru 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Fru 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ፋሩ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (gaz)", () => {
		const samples = [
			"Faaruu Ermiyaas 1:1",
			"Faaruu 1:1",
			"Faru 1:1",
			"Fru 1:1",
			"ፋሩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gaz)", () => {
		assert.equal(p.parse("Mul'ata Yohannis 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Mulʼata 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ሙልአተ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Mul 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ሙል 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gaz)", () => {
		const samples = [
			"Mul'ata Yohannis 1:1",
			"Mulʼata 1:1",
			"ሙልአተ 1:1",
			"Mul 1:1",
			"ሙል 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (gaz)", () => {
		assert.equal(p.parse("Seera Keessa Deebii 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Keessa Deebii 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ኬሰ ዴቢ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("KeD 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Kes 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ኬዴ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (gaz)", () => {
		const samples = [
			"Seera Keessa Deebii 1:1",
			"Keessa Deebii 1:1",
			"ኬሰ ዴቢ 1:1",
			"KeD 1:1",
			"Kes 1:1",
			"ኬዴ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (gaz)", () => {
		assert.equal(p.parse("Macaafa Iyaasuu 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Iyyaasuu 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Iya 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("እያሱ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("እያ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (gaz)", () => {
		const samples = [
			"Macaafa Iyaasuu 1:1",
			"Iyyaasuu 1:1",
			"Iya 1:1",
			"እያሱ 1:1",
			"እያ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (gaz)", () => {
		assert.equal(p.parse("Macaafa Abboota Firdii 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Abbootii Murtii 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("አቦቲ ሙርቲ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("AbM 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Abo 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("አቦሙ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (gaz)", () => {
		const samples = [
			"Macaafa Abboota Firdii 1:1",
			"Abbootii Murtii 1:1",
			"አቦቲ ሙርቲ 1:1",
			"AbM 1:1",
			"Abo 1:1",
			"አቦሙ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (gaz)", () => {
		assert.equal(p.parse("Macaafa Ruut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ሩት 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (gaz)", () => {
		const samples = [
			"Macaafa Ruut 1:1",
			"Ruut 1:1",
			"Rut 1:1",
			"ሩት 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (gaz)", () => {
		assert.equal(p.parse("1 Saamuʼeel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ሳሙኤል 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Saamuʼeel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ሳሙኤል 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Macaafa Saamu'el Isa Duraa 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sm 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ሳሙ 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (gaz)", () => {
		const samples = [
			"1 Saamuʼeel 1:1",
			"1 ሳሙኤል 1:1",
			"1. Saamuʼeel 1:1",
			"1. ሳሙኤል 1:1",
			"Macaafa Saamu'el Isa Duraa 1:1",
			"1Sam 1:1",
			"1Sm 1:1",
			"1ሳሙ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (gaz)", () => {
		assert.equal(p.parse("2 Saamuʼeel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ሳሙኤል 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Saamuʼeel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ሳሙኤል 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Macaafa Saamu'el Isa Lammaffaa 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sm 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ሳሙ 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (gaz)", () => {
		const samples = [
			"2 Saamuʼeel 1:1",
			"2 ሳሙኤል 1:1",
			"2. Saamuʼeel 1:1",
			"2. ሳሙኤል 1:1",
			"Macaafa Saamu'el Isa Lammaffaa 1:1",
			"2Sam 1:1",
			"2Sm 1:1",
			"2ሳሙ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (gaz)", () => {
		assert.equal(p.parse("1 Mootota 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 ሞቶተ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Mootota 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ሞቶተ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Macaafa Moototaa Isa Duraa 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Mot 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Mt 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ሞቶ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (gaz)", () => {
		const samples = [
			"1 Mootota 1:1",
			"1 ሞቶተ 1:1",
			"1. Mootota 1:1",
			"1. ሞቶተ 1:1",
			"Macaafa Moototaa Isa Duraa 1:1",
			"1Mot 1:1",
			"1Mt 1:1",
			"1ሞቶ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (gaz)", () => {
		assert.equal(p.parse("2 Mootota 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 ሞቶተ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Mootota 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ሞቶተ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Macaafa Moototaa Isa Lammaffaa 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Mot 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Mt 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ሞቶ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (gaz)", () => {
		const samples = [
			"2 Mootota 1:1",
			"2 ሞቶተ 1:1",
			"2. Mootota 1:1",
			"2. ሞቶተ 1:1",
			"Macaafa Moototaa Isa Lammaffaa 1:1",
			"2Mot 1:1",
			"2Mt 1:1",
			"2ሞቶ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (gaz)", () => {
		assert.equal(p.parse("Macaafa Seenaa Baraa Isa Duraa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Sen 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Sn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ሴና 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Seenaa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 ሴና 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Seenaa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ሴና 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (gaz)", () => {
		const samples = [
			"Macaafa Seenaa Baraa Isa Duraa 1:1",
			"1Sen 1:1",
			"1Sn 1:1",
			"1ሴና 1:1",
			"1 Seenaa 1:1",
			"1 ሴና 1:1",
			"1. Seenaa 1:1",
			"1. ሴና 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (gaz)", () => {
		assert.equal(p.parse("Macaafa Seenaa Baraa Isa Lammaffaa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Sen 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Sn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ሴና 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Seenaa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 ሴና 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Seenaa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ሴና 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (gaz)", () => {
		const samples = [
			"Macaafa Seenaa Baraa Isa Lammaffaa 1:1",
			"2Sen 1:1",
			"2Sn 1:1",
			"2ሴና 1:1",
			"2 Seenaa 1:1",
			"2 ሴና 1:1",
			"2. Seenaa 1:1",
			"2. ሴና 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (gaz)", () => {
		assert.equal(p.parse("Macaafa Isaayaas Raajichaa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isaayyaas 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("እሳያስ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("እሳ 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (gaz)", () => {
		const samples = [
			"Macaafa Isaayaas Raajichaa 1:1",
			"Isaayyaas 1:1",
			"እሳያስ 1:1",
			"Isa 1:1",
			"እሳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (gaz)", () => {
		assert.equal(p.parse("Macaafa Izraa 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Izraa 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Izr 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("እዝራ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Iz 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("እዝ 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (gaz)", () => {
		const samples = [
			"Macaafa Izraa 1:1",
			"Izraa 1:1",
			"Izr 1:1",
			"እዝራ 1:1",
			"Iz 1:1",
			"እዝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (gaz)", () => {
		assert.equal(p.parse("Macaafa Nahimiiyaa 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nahimiyaa 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ነህምያ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ነህ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (gaz)", () => {
		const samples = [
			"Macaafa Nahimiiyaa 1:1",
			"Nahimiyaa 1:1",
			"ነህምያ 1:1",
			"Nah 1:1",
			"ነህ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (gaz)", () => {
		assert.equal(p.parse("Macaafa Asteer 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Asteer 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("አስቴር 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ast 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("As 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("አስ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (gaz)", () => {
		const samples = [
			"Macaafa Asteer 1:1",
			"Asteer 1:1",
			"አስቴር 1:1",
			"Ast 1:1",
			"As 1:1",
			"አስ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (gaz)", () => {
		assert.equal(p.parse("Macaafa Iyoob 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Iyyoob 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Iyo 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("እዮብ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ኢዮ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (gaz)", () => {
		const samples = [
			"Macaafa Iyoob 1:1",
			"Iyyoob 1:1",
			"Iyo 1:1",
			"እዮብ 1:1",
			"ኢዮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (gaz)", () => {
		assert.equal(p.parse("Macaafa Faarfannaa 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Faarfannaa 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ፋርፈትና 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Far 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ፋር 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (gaz)", () => {
		const samples = [
			"Macaafa Faarfannaa 1:1",
			"Faarfannaa 1:1",
			"ፋርፈትና 1:1",
			"Far 1:1",
			"ፋር 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (gaz)", () => {
		assert.equal(p.parse("Macaafa Fakkeenyaa 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Fakkeenya 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Fak 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ፈኬኘ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ፈኬ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (gaz)", () => {
		const samples = [
			"Macaafa Fakkeenyaa 1:1",
			"Fakkeenya 1:1",
			"Fak 1:1",
			"ፈኬኘ 1:1",
			"ፈኬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (gaz)", () => {
		assert.equal(p.parse("Macaafa Lallabaa 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Lallaba 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Lal 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ለለበ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ለለ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (gaz)", () => {
		const samples = [
			"Macaafa Lallabaa 1:1",
			"Lallaba 1:1",
			"Lal 1:1",
			"ለለበ 1:1",
			"ለለ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (gaz)", () => {
		assert.equal(p.parse("Macaafa Weedduu Weedduu Caalu 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Weedduu 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Wed 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ዌዱ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (gaz)", () => {
		const samples = [
			"Macaafa Weedduu Weedduu Caalu 1:1",
			"Weedduu 1:1",
			"Wed 1:1",
			"ዌዱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (gaz)", () => {
		assert.equal(p.parse("Macaafa Ermiyaas Raajichaa 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ermiyaas 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ኤርምያስ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Erm 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Er 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ኤር 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (gaz)", () => {
		const samples = [
			"Macaafa Ermiyaas Raajichaa 1:1",
			"Ermiyaas 1:1",
			"ኤርምያስ 1:1",
			"Erm 1:1",
			"Er 1:1",
			"ኤር 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (gaz)", () => {
		assert.equal(p.parse("Macaafa Hisqi'el Raajichaa 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hisqiʼeel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ህስቅኤል 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("His 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ህስ 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (gaz)", () => {
		const samples = [
			"Macaafa Hisqi'el Raajichaa 1:1",
			"Hisqiʼeel 1:1",
			"ህስቅኤል 1:1",
			"His 1:1",
			"ህስ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (gaz)", () => {
		assert.equal(p.parse("Macaafa Daani'el Raajichaa 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Daaniʼel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ዳንኤል 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ዳን 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (gaz)", () => {
		const samples = [
			"Macaafa Daani'el Raajichaa 1:1",
			"Daaniʼel 1:1",
			"ዳንኤል 1:1",
			"Dan 1:1",
			"ዳን 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (gaz)", () => {
		assert.equal(p.parse("Macaafa Hose'a Raajichaa 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hooseʼaa 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ሆሴኣ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ሆሴ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (gaz)", () => {
		const samples = [
			"Macaafa Hose'a Raajichaa 1:1",
			"Hooseʼaa 1:1",
			"Hos 1:1",
			"ሆሴኣ 1:1",
			"ሆሴ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (gaz)", () => {
		assert.equal(p.parse("Macaafa Yo'el Raajichaa 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yooʼeel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yoe 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ዮኤል 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ዮኤ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (gaz)", () => {
		const samples = [
			"Macaafa Yo'el Raajichaa 1:1",
			"Yooʼeel 1:1",
			"Yoe 1:1",
			"ዮኤል 1:1",
			"ዮኤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (gaz)", () => {
		assert.equal(p.parse("Macaafa Amos Raajichaa 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amoos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("አሞስ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("አሞ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (gaz)", () => {
		const samples = [
			"Macaafa Amos Raajichaa 1:1",
			"Amoos 1:1",
			"Amo 1:1",
			"አሞስ 1:1",
			"አሞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (gaz)", () => {
		assert.equal(p.parse("Macaafa Obaadiiyaa Raajichaa 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obaadiyaa 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ኦባድያ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("አብድ 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (gaz)", () => {
		const samples = [
			"Macaafa Obaadiiyaa Raajichaa 1:1",
			"Obaadiyaa 1:1",
			"ኦባድያ 1:1",
			"Abd 1:1",
			"Oba 1:1",
			"አብድ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (gaz)", () => {
		assert.equal(p.parse("Yoonaas Raajichaa 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yoonaas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yon 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ዮናስ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ዮና 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (gaz)", () => {
		const samples = [
			"Yoonaas Raajichaa 1:1",
			"Yoonaas 1:1",
			"Yon 1:1",
			"ዮናስ 1:1",
			"ዮና 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (gaz)", () => {
		assert.equal(p.parse("Macaafa Miikiyaas Raajichaa 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Miikiyaas 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ሚክያስ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ሚክ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (gaz)", () => {
		const samples = [
			"Macaafa Miikiyaas Raajichaa 1:1",
			"Miikiyaas 1:1",
			"ሚክያስ 1:1",
			"MiK 1:1",
			"ሚክ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (gaz)", () => {
		assert.equal(p.parse("Macaafa Naahom Raajichaa 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naahoom 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naho 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nho 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ነሆም 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ናሆ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (gaz)", () => {
		const samples = [
			"Macaafa Naahom Raajichaa 1:1",
			"Naahoom 1:1",
			"Naho 1:1",
			"Nho 1:1",
			"ነሆም 1:1",
			"ናሆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (gaz)", () => {
		assert.equal(p.parse("Macaafa Anbaaqom Raajichaa 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Anbaaqoom 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("አንባቆም 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Anb 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("አንባ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("An 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (gaz)", () => {
		const samples = [
			"Macaafa Anbaaqom Raajichaa 1:1",
			"Anbaaqoom 1:1",
			"አንባቆም 1:1",
			"Anb 1:1",
			"አንባ 1:1",
			"An 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (gaz)", () => {
		assert.equal(p.parse("Macaafa Sefaaniyaa Raajichaa 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sefaaniyaa 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ሴፋንያ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ሴፋ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (gaz)", () => {
		const samples = [
			"Macaafa Sefaaniyaa Raajichaa 1:1",
			"Sefaaniyaa 1:1",
			"ሴፋንያ 1:1",
			"Sef 1:1",
			"ሴፋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (gaz)", () => {
		assert.equal(p.parse("Macaafa Haagee Raajichaa 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haagee 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ሃጌ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (gaz)", () => {
		const samples = [
			"Macaafa Haagee Raajichaa 1:1",
			"Haagee 1:1",
			"Hag 1:1",
			"ሃጌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (gaz)", () => {
		assert.equal(p.parse("Macaafa Zakaariyaas Raajichaa 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zakkaariyaas 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ዘካርያስ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ዘካ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (gaz)", () => {
		const samples = [
			"Macaafa Zakaariyaas Raajichaa 1:1",
			"Zakkaariyaas 1:1",
			"ዘካርያስ 1:1",
			"Zak 1:1",
			"ዘካ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (gaz)", () => {
		assert.equal(p.parse("Macaafa Miilkiyaas Raajichaa 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Miilkiyaas 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ሚልክያስ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mil 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ሚል 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (gaz)", () => {
		const samples = [
			"Macaafa Miilkiyaas Raajichaa 1:1",
			"Miilkiyaas 1:1",
			"ሚልክያስ 1:1",
			"Mil 1:1",
			"ሚል 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gaz)", () => {
		assert.equal(p.parse("Wangeela Maatewos 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Maatewos 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ማቴዎስ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ማቴ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gaz)", () => {
		const samples = [
			"Wangeela Maatewos 1:1",
			"Maatewos 1:1",
			"ማቴዎስ 1:1",
			"Mat 1:1",
			"ማቴ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gaz)", () => {
		assert.equal(p.parse("Wangeela Maarqos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Maarqos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ማርቆስ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ማር 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gaz)", () => {
		const samples = [
			"Wangeela Maarqos 1:1",
			"Maarqos 1:1",
			"ማርቆስ 1:1",
			"Mar 1:1",
			"ማር 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gaz)", () => {
		assert.equal(p.parse("Wangeela Luqaas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luqaas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luq 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ሉቃስ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ሉቃ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gaz)", () => {
		const samples = [
			"Wangeela Luqaas 1:1",
			"Luqaas 1:1",
			"Luq 1:1",
			"ሉቃስ 1:1",
			"ሉቃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gaz)", () => {
		assert.equal(p.parse("1Yoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Yh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ዮሀ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ergaa Yohannis 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohannis 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ዮሀንስ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ergaa Yohannis 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohannis 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ዮሀንስ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gaz)", () => {
		const samples = [
			"1Yoh 1:1",
			"1Yh 1:1",
			"1ዮሀ 1:1",
			"1 Ergaa Yohannis 1:1",
			"1 Yohannis 1:1",
			"1 ዮሀንስ 1:1",
			"1. Ergaa Yohannis 1:1",
			"1. Yohannis 1:1",
			"1. ዮሀንስ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gaz)", () => {
		assert.equal(p.parse("2Yoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Yh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ዮሀ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ergaa Yohannis 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohannis 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ዮሀንስ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ergaa Yohannis 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohannis 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ዮሀንስ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gaz)", () => {
		const samples = [
			"2Yoh 1:1",
			"2Yh 1:1",
			"2ዮሀ 1:1",
			"2 Ergaa Yohannis 1:1",
			"2 Yohannis 1:1",
			"2 ዮሀንስ 1:1",
			"2. Ergaa Yohannis 1:1",
			"2. Yohannis 1:1",
			"2. ዮሀንስ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gaz)", () => {
		assert.equal(p.parse("3 Ergaa Yohannis 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yohannis 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ዮሀንስ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yoh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ዮሀ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gaz)", () => {
		const samples = [
			"3 Ergaa Yohannis 1:1",
			"3 Yohannis 1:1",
			"3 ዮሀንስ 1:1",
			"3Yoh 1:1",
			"3Yh 1:1",
			"3ዮሀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gaz)", () => {
		assert.equal(p.parse("Wangeela Yohannis 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yohannis 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ዮሀንስ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ዮሀ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (gaz)", () => {
		const samples = [
			"Wangeela Yohannis 1:1",
			"Yohannis 1:1",
			"ዮሀንስ 1:1",
			"Yoh 1:1",
			"ዮሀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gaz)", () => {
		assert.equal(p.parse("Hojii Ergamootaa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hojii 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("HoE 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hoj 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ሆጂ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gaz)", () => {
		const samples = [
			"Hojii Ergamootaa 1:1",
			"Hojii 1:1",
			"HoE 1:1",
			"Hoj 1:1",
			"ሆጂ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gaz)", () => {
		assert.equal(p.parse("Gara Warra Roomaa 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roomaa 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ሮማ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gaz)", () => {
		const samples = [
			"Gara Warra Roomaa 1:1",
			"Roomaa 1:1",
			"Rom 1:1",
			"ሮማ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gaz)", () => {
		assert.equal(p.parse("1 Gara Warra Qorontos 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Qorontos 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ቆሮንቶስ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Gara Warra Qorontos 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Qorontos 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ቆሮንቶስ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Qor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Qr 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ቆሮ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gaz)", () => {
		const samples = [
			"1 Gara Warra Qorontos 1:1",
			"1 Qorontos 1:1",
			"1 ቆሮንቶስ 1:1",
			"1. Gara Warra Qorontos 1:1",
			"1. Qorontos 1:1",
			"1. ቆሮንቶስ 1:1",
			"1Qor 1:1",
			"1Qr 1:1",
			"1ቆሮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gaz)", () => {
		assert.equal(p.parse("2 Gara Warra Qorontos 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Qorontos 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ቆሮንቶስ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Gara Warra Qorontos 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Qorontos 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ቆሮንቶስ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Qor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Qr 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ቆሮ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gaz)", () => {
		const samples = [
			"2 Gara Warra Qorontos 1:1",
			"2 Qorontos 1:1",
			"2 ቆሮንቶስ 1:1",
			"2. Gara Warra Qorontos 1:1",
			"2. Qorontos 1:1",
			"2. ቆሮንቶስ 1:1",
			"2Qor 1:1",
			"2Qr 1:1",
			"2ቆሮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gaz)", () => {
		assert.equal(p.parse("Gara Warra Qolosaayis 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Qolosaayis 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ቆሎሳይስ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Qol 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ቆሎ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (gaz)", () => {
		const samples = [
			"Gara Warra Qolosaayis 1:1",
			"Qolosaayis 1:1",
			"ቆሎሳይስ 1:1",
			"Qol 1:1",
			"ቆሎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gaz)", () => {
		assert.equal(p.parse("Gara Warra Galaatiyaa 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galaatiyaa 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ገላትያ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ገላ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gaz)", () => {
		const samples = [
			"Gara Warra Galaatiyaa 1:1",
			"Galaatiyaa 1:1",
			"ገላትያ 1:1",
			"Gal 1:1",
			"ገላ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gaz)", () => {
		assert.equal(p.parse("Gara Warra Efesoon 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesoon 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ኤፌሶን 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ኤፌ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gaz)", () => {
		const samples = [
			"Gara Warra Efesoon 1:1",
			"Efesoon 1:1",
			"ኤፌሶን 1:1",
			"Efe 1:1",
			"ኤፌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gaz)", () => {
		assert.equal(p.parse("Gara Warra Filiphisiiyus 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fiiliphisiyuus 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ፊልጵስዩስ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filp 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ፊል 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gaz)", () => {
		const samples = [
			"Gara Warra Filiphisiiyus 1:1",
			"Fiiliphisiyuus 1:1",
			"ፊልጵስዩስ 1:1",
			"Filp 1:1",
			"Flp 1:1",
			"ፊል 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gaz)", () => {
		assert.equal(p.parse("1 Gara Warra Tasaloniiqee 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tasaloniiqee 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ተሰሎኒቄ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Gara Warra Tasaloniiqee 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tasaloniiqee 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ተሰሎኒቄ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tas 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Ts 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ተሰ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gaz)", () => {
		const samples = [
			"1 Gara Warra Tasaloniiqee 1:1",
			"1 Tasaloniiqee 1:1",
			"1 ተሰሎኒቄ 1:1",
			"1. Gara Warra Tasaloniiqee 1:1",
			"1. Tasaloniiqee 1:1",
			"1. ተሰሎኒቄ 1:1",
			"1Tas 1:1",
			"1Ts 1:1",
			"1ተሰ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gaz)", () => {
		assert.equal(p.parse("2 Gara Warra Tasaloniiqee 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tasaloniiqee 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ተሰሎኒቄ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Gara Warra Tasaloniiqee 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tasaloniiqee 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ተሰሎኒቄ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tas 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Ts 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ተሰ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gaz)", () => {
		const samples = [
			"2 Gara Warra Tasaloniiqee 1:1",
			"2 Tasaloniiqee 1:1",
			"2 ተሰሎኒቄ 1:1",
			"2. Gara Warra Tasaloniiqee 1:1",
			"2. Tasaloniiqee 1:1",
			"2. ተሰሎኒቄ 1:1",
			"2Tas 1:1",
			"2Ts 1:1",
			"2ተሰ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gaz)", () => {
		assert.equal(p.parse("1 Gara Thimotewos 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Xiimotewos 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Gara Thimotewos 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Xiimotewos 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Xim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Xm 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ጢሞ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gaz)", () => {
		const samples = [
			"1 Gara Thimotewos 1:1",
			"1 Xiimotewos 1:1",
			"1 ጢሞቴዎስ 1:1",
			"1. Gara Thimotewos 1:1",
			"1. Xiimotewos 1:1",
			"1. ጢሞቴዎስ 1:1",
			"1Xim 1:1",
			"1Xm 1:1",
			"1ጢሞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gaz)", () => {
		assert.equal(p.parse("2 Gara Thimotewos 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Xiimotewos 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Gara Thimotewos 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Xiimotewos 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Xim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Xm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ጢሞ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gaz)", () => {
		const samples = [
			"2 Gara Thimotewos 1:1",
			"2 Xiimotewos 1:1",
			"2 ጢሞቴዎስ 1:1",
			"2. Gara Thimotewos 1:1",
			"2. Xiimotewos 1:1",
			"2. ጢሞቴዎስ 1:1",
			"2Xim 1:1",
			"2Xm 1:1",
			"2ጢሞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gaz)", () => {
		assert.equal(p.parse("Gara Tiitoos 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tiitoo 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ቲቶ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gaz)", () => {
		const samples = [
			"Gara Tiitoos 1:1",
			"Tiitoo 1:1",
			"Tit 1:1",
			"ቲቶ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gaz)", () => {
		assert.equal(p.parse("Gara Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fiilmoonaa 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Film 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ፊልሞና 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ፊሞ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gaz)", () => {
		const samples = [
			"Gara Filemon 1:1",
			"Fiilmoonaa 1:1",
			"Film 1:1",
			"ፊልሞና 1:1",
			"Flm 1:1",
			"ፊሞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gaz)", () => {
		assert.equal(p.parse("Gara Ibrootaa 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibroota 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("እብሮተ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("እብሮ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gaz)", () => {
		const samples = [
			"Gara Ibrootaa 1:1",
			"Ibroota 1:1",
			"እብሮተ 1:1",
			"Ibr 1:1",
			"እብሮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gaz)", () => {
		assert.equal(p.parse("Ergaa Yaaqoob 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaaqoob 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaq 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ያቆብ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ያቆ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gaz)", () => {
		const samples = [
			"Ergaa Yaaqoob 1:1",
			"Yaaqoob 1:1",
			"Yaq 1:1",
			"ያቆብ 1:1",
			"ያቆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gaz)", () => {
		assert.equal(p.parse("1 Ergaa Phethros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Phexros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ጴጥሮስ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Ergaa Phethros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Phexros 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ጴጥሮስ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Phe 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Ph 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ጴጥ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gaz)", () => {
		const samples = [
			"1 Ergaa Phethros 1:1",
			"1 Phexros 1:1",
			"1 ጴጥሮስ 1:1",
			"1. Ergaa Phethros 1:1",
			"1. Phexros 1:1",
			"1. ጴጥሮስ 1:1",
			"1Phe 1:1",
			"1Ph 1:1",
			"1ጴጥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gaz)", () => {
		assert.equal(p.parse("2 Ergaa Phethros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Phexros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ጴጥሮስ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Ergaa Phethros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Phexros 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ጴጥሮስ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Phe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Ph 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ጴጥ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gaz)", () => {
		const samples = [
			"2 Ergaa Phethros 1:1",
			"2 Phexros 1:1",
			"2 ጴጥሮስ 1:1",
			"2. Ergaa Phethros 1:1",
			"2. Phexros 1:1",
			"2. ጴጥሮስ 1:1",
			"2Phe 1:1",
			"2Ph 1:1",
			"2ጴጥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gaz)", () => {
		assert.equal(p.parse("Ergaa Yihudaa 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yihuudaa 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yhd 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yih 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ይሁዳ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ይሁ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gaz)", () => {
		const samples = [
			"Ergaa Yihudaa 1:1",
			"Yihuudaa 1:1",
			"Yhd 1:1",
			"Yih 1:1",
			"ይሁዳ 1:1",
			"ይሁ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (gaz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gaz)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoh - 3 Ergaa Yohannis").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoh – 3 Ergaa Yohannis").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoh — 3 Ergaa Yohannis").osis(), "1John.1-3John.1");
	});
});
