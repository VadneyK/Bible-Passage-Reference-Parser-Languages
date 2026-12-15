import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nep.js";

describe("Localized book Gen (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (nep)", () => {
		assert.equal(p.parse("उत्पत्तिको पुस्तक 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("utpattiko pustak 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("उत्पत्तिको 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("utpattiko 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("उत्पत्ति 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (nep)", () => {
		const samples = [
			"उत्पत्तिको पुस्तक 1:1",
			"utpattiko pustak 1:1",
			"उत्पत्तिको 1:1",
			"utpattiko 1:1",
			"उत्पत्ति 1:1",
			"Gen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (nep)", () => {
		assert.equal(p.parse("prastʰānko pustak 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("प्रस्थानको पुस्तक 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("prastʰānko 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("प्रस्थानको 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("प्रस्थान 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (nep)", () => {
		const samples = [
			"prastʰānko pustak 1:1",
			"प्रस्थानको पुस्तक 1:1",
			"prastʰānko 1:1",
			"प्रस्थानको 1:1",
			"प्रस्थान 1:1",
			"Exod 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (nep)", () => {
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (nep)", () => {
		const samples = [
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (nep)", () => {
		assert.equal(p.parse("levīharūko pustak 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("लेवीहरूको पुस्तक 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("levīharūko 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("लेवीहरूको 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("लेवि 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("लेवी 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (nep)", () => {
		const samples = [
			"levīharūko pustak 1:1",
			"लेवीहरूको पुस्तक 1:1",
			"levīharūko 1:1",
			"लेवीहरूको 1:1",
			"लेवि 1:1",
			"लेवी 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (nep)", () => {
		assert.equal(p.parse("gantīko pustak 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("गन्तीको पुस्तक 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("gantīko 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("गन्तीको 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("गन्ती 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (nep)", () => {
		const samples = [
			"gantīko pustak 1:1",
			"गन्तीको पुस्तक 1:1",
			"gantīko 1:1",
			"गन्तीको 1:1",
			"गन्ती 1:1",
			"Num 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (nep)", () => {
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (nep)", () => {
		const samples = [
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (nep)", () => {
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (nep)", () => {
		const samples = [
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (nep)", () => {
		assert.equal(p.parse("yarmiyāko vilāp 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("यर्मियाको विलाप 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("विलाप 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (nep)", () => {
		const samples = [
			"yarmiyāko vilāp 1:1",
			"यर्मियाको विलाप 1:1",
			"विलाप 1:1",
			"Lam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (nep)", () => {
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (nep)", () => {
		const samples = [
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nep)", () => {
		assert.equal(p.parse("yūhannālāī bʰaeko prakāš 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("यूहन्नालाई भएको प्रकाश 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रकाश 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nep)", () => {
		const samples = [
			"yūhannālāī bʰaeko prakāš 1:1",
			"यूहन्नालाई भएको प्रकाश 1:1",
			"प्रकाश 1:1",
			"Rev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (nep)", () => {
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (nep)", () => {
		const samples = [
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (nep)", () => {
		assert.equal(p.parse("vyavastʰāko pustak 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("व्यवस्थाको पुस्तक 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("vyavastʰāko 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("व्यवस्थाको 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("व्यावस्था 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("व्यवस्था 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (nep)", () => {
		const samples = [
			"vyavastʰāko pustak 1:1",
			"व्यवस्थाको पुस्तक 1:1",
			"vyavastʰāko 1:1",
			"व्यवस्थाको 1:1",
			"व्यावस्था 1:1",
			"व्यवस्था 1:1",
			"Deut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (nep)", () => {
		assert.equal(p.parse("yahošūko pustak 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("यहोशूको पुस्तक 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("yahošūko 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("यहोशूको 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("यहोशू 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (nep)", () => {
		const samples = [
			"yahošūko pustak 1:1",
			"यहोशूको पुस्तक 1:1",
			"yahošūko 1:1",
			"यहोशूको 1:1",
			"यहोशू 1:1",
			"Josh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (nep)", () => {
		assert.equal(p.parse("nyāyakarttāharūko pustak 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("न्यायकर्त्ताहरूको पुस्तक 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("न्यायकर्ताहरूको पुस्तक 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("nyāyakarttāharūko 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("न्यायकर्त्ताहरूको 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("न्यायकर्ता 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (nep)", () => {
		const samples = [
			"nyāyakarttāharūko pustak 1:1",
			"न्यायकर्त्ताहरूको पुस्तक 1:1",
			"न्यायकर्ताहरूको पुस्तक 1:1",
			"nyāyakarttāharūko 1:1",
			"न्यायकर्त्ताहरूको 1:1",
			"न्यायकर्ता 1:1",
			"Judg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (nep)", () => {
		assert.equal(p.parse("rūtʰko pustak 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("रूथको पुस्तक 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("rūtʰko 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("रूथको 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("रूथ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (nep)", () => {
		const samples = [
			"rūtʰko pustak 1:1",
			"रूथको पुस्तक 1:1",
			"rūtʰko 1:1",
			"रूथको 1:1",
			"Ruth 1:1",
			"रूथ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (nep)", () => {
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (nep)", () => {
		const samples = [
			"1Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (nep)", () => {
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (nep)", () => {
		const samples = [
			"2Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (nep)", () => {
		assert.equal(p.parse("yašəiyāko pustak 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("यशैयाको पुस्तक 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("yašəiyāko 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("यशैयाको 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("येशैया 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("यशैया 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (nep)", () => {
		const samples = [
			"yašəiyāko pustak 1:1",
			"यशैयाको पुस्तक 1:1",
			"yašəiyāko 1:1",
			"यशैयाको 1:1",
			"येशैया 1:1",
			"यशैया 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (nep)", () => {
		assert.equal(p.parse("1 šamūelko 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 शमूएलको 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 शामुएल 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 शमूएल 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. šamūelko 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. शमूएलको 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. शामुएल 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. शमूएल 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("शमूएलको पहिलो पुस्तक 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("šamūelko pustak 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (nep)", () => {
		const samples = [
			"1 šamūelko 1:1",
			"1 शमूएलको 1:1",
			"1 शामुएल 1:1",
			"1 शमूएल 1:1",
			"1. šamūelko 1:1",
			"1. शमूएलको 1:1",
			"1. शामुएल 1:1",
			"1. शमूएल 1:1",
			"शमूएलको पहिलो पुस्तक 1:1",
			"šamūelko pustak 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (nep)", () => {
		assert.equal(p.parse("2 šamūelko 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 शमूएलको 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 शामुएल 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 शमूएल 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. šamūelko 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. शमूएलको 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. शामुएल 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. शमूएल 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("शमूएलको दोस्रो पुस्तक 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (nep)", () => {
		const samples = [
			"2 šamūelko 1:1",
			"2 शमूएलको 1:1",
			"2 शामुएल 1:1",
			"2 शमूएल 1:1",
			"2. šamūelko 1:1",
			"2. शमूएलको 1:1",
			"2. शामुएल 1:1",
			"2. शमूएल 1:1",
			"शमूएलको दोस्रो पुस्तक 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (nep)", () => {
		assert.equal(p.parse("1 rāǳāharūko 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 राजाहरूको 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 राजा 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. rāǳāharūko 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. राजाहरूको 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. राजा 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("राजाहरूक पहिल पुस्तक 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("rāǳāharūko pustak 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (nep)", () => {
		const samples = [
			"1 rāǳāharūko 1:1",
			"1 राजाहरूको 1:1",
			"1 राजा 1:1",
			"1. rāǳāharūko 1:1",
			"1. राजाहरूको 1:1",
			"1. राजा 1:1",
			"राजाहरूक पहिल पुस्तक 1:1",
			"rāǳāharūko pustak 1:1",
			"1Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (nep)", () => {
		assert.equal(p.parse("2 rāǳāharūko 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 राजाहरूको 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 राजा 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. rāǳāharūko 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. राजाहरूको 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. राजा 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("राजाहरूको दोस्रो पुस्तक 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (nep)", () => {
		const samples = [
			"2 rāǳāharūko 1:1",
			"2 राजाहरूको 1:1",
			"2 राजा 1:1",
			"2. rāǳāharūko 1:1",
			"2. राजाहरूको 1:1",
			"2. राजा 1:1",
			"राजाहरूको दोस्रो पुस्तक 1:1",
			"2Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (nep)", () => {
		assert.equal(p.parse("1 itihāsko 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 इतिहासको 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 इतिहास 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. itihāsko 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. इतिहासको 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. इतिहास 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("इतिहासको पहिलो पुस्तक 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("itihāsko pustak 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (nep)", () => {
		const samples = [
			"1 itihāsko 1:1",
			"1 इतिहासको 1:1",
			"1 इतिहास 1:1",
			"1. itihāsko 1:1",
			"1. इतिहासको 1:1",
			"1. इतिहास 1:1",
			"इतिहासको पहिलो पुस्तक 1:1",
			"itihāsko pustak 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (nep)", () => {
		assert.equal(p.parse("2 itihāsko 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 इतिहासको 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 इतिहास 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. itihāsko 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. इतिहासको 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. इतिहास 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("इतिहासको दोस्रो पुस्तक 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (nep)", () => {
		const samples = [
			"2 itihāsko 1:1",
			"2 इतिहासको 1:1",
			"2 इतिहास 1:1",
			"2. itihāsko 1:1",
			"2. इतिहासको 1:1",
			"2. इतिहास 1:1",
			"इतिहासको दोस्रो पुस्तक 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (nep)", () => {
		assert.equal(p.parse("एज्राको पुस्तक 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("एज्राको 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("eǳrāko 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("एज्रा 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (nep)", () => {
		const samples = [
			"एज्राको पुस्तक 1:1",
			"एज्राको 1:1",
			"eǳrāko 1:1",
			"एज्रा 1:1",
			"Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (nep)", () => {
		assert.equal(p.parse("nahemyāhko pustak 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("नहेम्याहको पुस्तक 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("nahemyāhko 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("नहेम्याहको 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("नहेम्याह 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (nep)", () => {
		const samples = [
			"nahemyāhko pustak 1:1",
			"नहेम्याहको पुस्तक 1:1",
			"nahemyāhko 1:1",
			"नहेम्याहको 1:1",
			"नहेम्याह 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (nep)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (nep)", () => {
		const samples = [
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (nep)", () => {
		assert.equal(p.parse("estarko pustak 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("एस्तरको पुस्तक 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("estarko 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("एस्तरको 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("एस्तर 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (nep)", () => {
		const samples = [
			"estarko pustak 1:1",
			"एस्तरको पुस्तक 1:1",
			"estarko 1:1",
			"एस्तरको 1:1",
			"एस्तर 1:1",
			"Esth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (nep)", () => {
		assert.equal(p.parse("अय्यूबको पुस्तक 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ayyūbko pustak 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("अय्यूबको 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ayyūbko 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("अय्यूब 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (nep)", () => {
		const samples = [
			"अय्यूबको पुस्तक 1:1",
			"ayyūbko pustak 1:1",
			"अय्यूबको 1:1",
			"ayyūbko 1:1",
			"अय्यूब 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (nep)", () => {
		assert.equal(p.parse("bʰaǳansaṃgrah 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("भजनसंग्रह 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("भजनसग्रह 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("भजन 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (nep)", () => {
		const samples = [
			"bʰaǳansaṃgrah 1:1",
			"भजनसंग्रह 1:1",
			"भजनसग्रह 1:1",
			"भजन 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (nep)", () => {
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (nep)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (nep)", () => {
		assert.equal(p.parse("hitopadeško pustak 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("हितोपदेशको पुस्तक 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("hitopadeško 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("हितोपदेशको 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("हितोपदेश 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (nep)", () => {
		const samples = [
			"hitopadeško pustak 1:1",
			"हितोपदेशको पुस्तक 1:1",
			"hitopadeško 1:1",
			"हितोपदेशको 1:1",
			"हितोपदेश 1:1",
			"Prov 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (nep)", () => {
		assert.equal(p.parse("upadešakko pustak 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("उपदेशकको पुस्तक 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("upadešakko 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("उपदेशकको 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("उपदेशक 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (nep)", () => {
		const samples = [
			"upadešakko pustak 1:1",
			"उपदेशकको पुस्तक 1:1",
			"upadešakko 1:1",
			"उपदेशकको 1:1",
			"उपदेशक 1:1",
			"Eccl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (nep)", () => {
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (nep)", () => {
		const samples = [
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (nep)", () => {
		assert.equal(p.parse("sulemānko šreṣṭʰagīt 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("सुलेमानको श्रेष्ठगीत 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("श्रेष्ठगीत 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (nep)", () => {
		const samples = [
			"sulemānko šreṣṭʰagīt 1:1",
			"सुलेमानको श्रेष्ठगीत 1:1",
			"श्रेष्ठगीत 1:1",
			"Song 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (nep)", () => {
		assert.equal(p.parse("yarmiyāko pustak 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("यर्मियाको पुस्तक 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("yarmiyāko 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("यर्मियाको 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("यर्मिया 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (nep)", () => {
		const samples = [
			"yarmiyāko pustak 1:1",
			"यर्मियाको पुस्तक 1:1",
			"yarmiyāko 1:1",
			"यर्मियाको 1:1",
			"यर्मिया 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (nep)", () => {
		assert.equal(p.parse("iǳakielko pustak 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("इजकिएलको पुस्तक 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("iǳakielko 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("इजकिएलको 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("इजकिएल 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (nep)", () => {
		const samples = [
			"iǳakielko pustak 1:1",
			"इजकिएलको पुस्तक 1:1",
			"iǳakielko 1:1",
			"इजकिएलको 1:1",
			"इजकिएल 1:1",
			"Ezek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (nep)", () => {
		assert.equal(p.parse("dāniyalko pustak 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("दानियलको पुस्तक 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("dāniyalko 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("दानियलको 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("दानियल 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (nep)", () => {
		const samples = [
			"dāniyalko pustak 1:1",
			"दानियलको पुस्तक 1:1",
			"dāniyalko 1:1",
			"दानियलको 1:1",
			"दानियल 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (nep)", () => {
		assert.equal(p.parse("होशेको पुस्तक 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("hoše 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("होशे 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (nep)", () => {
		const samples = [
			"होशेको पुस्तक 1:1",
			"hoše 1:1",
			"होशे 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (nep)", () => {
		assert.equal(p.parse("योएलको पुस्तक 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("yoel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("योएल 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (nep)", () => {
		const samples = [
			"योएलको पुस्तक 1:1",
			"Joel 1:1",
			"yoel 1:1",
			"योएल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (nep)", () => {
		assert.equal(p.parse("आमोसको पुस्तक 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("āmos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("अमोस 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("आमोस 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (nep)", () => {
		const samples = [
			"आमोसको पुस्तक 1:1",
			"Amos 1:1",
			"āmos 1:1",
			"अमोस 1:1",
			"आमोस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (nep)", () => {
		assert.equal(p.parse("ओबदियाको पुस्तक 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("obadiyā 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ओबदिया 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (nep)", () => {
		const samples = [
			"ओबदियाको पुस्तक 1:1",
			"obadiyā 1:1",
			"ओबदिया 1:1",
			"Obad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (nep)", () => {
		assert.equal(p.parse("योनाको पुस्तक 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("yonā 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("योना 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (nep)", () => {
		const samples = [
			"योनाको पुस्तक 1:1",
			"Jonah 1:1",
			"yonā 1:1",
			"योना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (nep)", () => {
		assert.equal(p.parse("मीकाको पुस्तक 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("mīkā 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("मिका 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("मीका 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (nep)", () => {
		const samples = [
			"मीकाको पुस्तक 1:1",
			"mīkā 1:1",
			"मिका 1:1",
			"मीका 1:1",
			"Mic 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (nep)", () => {
		assert.equal(p.parse("नहूमको पुस्तक 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("nahūm 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("नहूम 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (nep)", () => {
		const samples = [
			"नहूमको पुस्तक 1:1",
			"nahūm 1:1",
			"नहूम 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (nep)", () => {
		assert.equal(p.parse("हबकूकको पुस्तक 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("habakūk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("हबकूक 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (nep)", () => {
		const samples = [
			"हबकूकको पुस्तक 1:1",
			"habakūk 1:1",
			"हबकूक 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (nep)", () => {
		assert.equal(p.parse("सपन्याहको पुस्तक 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("sapanyāh 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("सपन्याह 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (nep)", () => {
		const samples = [
			"सपन्याहको पुस्तक 1:1",
			"sapanyāh 1:1",
			"सपन्याह 1:1",
			"Zeph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (nep)", () => {
		assert.equal(p.parse("हाग्गैको पुस्तक 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("hāggəi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("हाग्गै 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (nep)", () => {
		const samples = [
			"हाग्गैको पुस्तक 1:1",
			"hāggəi 1:1",
			"हाग्गै 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (nep)", () => {
		assert.equal(p.parse("जकरियाको पुस्तक 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("jakariyā 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("जकरिया 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (nep)", () => {
		const samples = [
			"जकरियाको पुस्तक 1:1",
			"jakariyā 1:1",
			"जकरिया 1:1",
			"Zech 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (nep)", () => {
		assert.equal(p.parse("मलाकीको पुस्तक 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("malākī 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("मलाकी 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("मलकी 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (nep)", () => {
		const samples = [
			"मलाकीको पुस्तक 1:1",
			"malākī 1:1",
			"मलाकी 1:1",
			"मलकी 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nep)", () => {
		assert.equal(p.parse("mattīle lekʰeko susmācār 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("मत्तीले लेखेको सुसमाचार 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("मत्तीको सुसमाचार 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("mattīle 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("मत्तीले 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("मत्ति 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("मत्ती 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nep)", () => {
		const samples = [
			"mattīle lekʰeko susmācār 1:1",
			"मत्तीले लेखेको सुसमाचार 1:1",
			"मत्तीको सुसमाचार 1:1",
			"mattīle 1:1",
			"मत्तीले 1:1",
			"मत्ति 1:1",
			"मत्ती 1:1",
			"Matt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nep)", () => {
		assert.equal(p.parse("markūsle lekʰeko susmācār 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्कूसले लेखेको सुसमाचार 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्कूसको सुसमाचार 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("markūsle 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्कूसले 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्कुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्कूश 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्कूस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("र्मकूस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("र्मकस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nep)", () => {
		const samples = [
			"markūsle lekʰeko susmācār 1:1",
			"मर्कूसले लेखेको सुसमाचार 1:1",
			"मर्कूसको सुसमाचार 1:1",
			"markūsle 1:1",
			"मर्कूसले 1:1",
			"मर्कुस 1:1",
			"मर्कूश 1:1",
			"मर्कूस 1:1",
			"र्मकूस 1:1",
			"र्मकस 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nep)", () => {
		assert.equal(p.parse("lūkāle lekʰeko susmācār 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूकाले लेखेको सुसमाचार 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूकाको सुसमाचार 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("lūkāle 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूकाले 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लुका 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nep)", () => {
		const samples = [
			"lūkāle lekʰeko susmācār 1:1",
			"लूकाले लेखेको सुसमाचार 1:1",
			"लूकाको सुसमाचार 1:1",
			"lūkāle 1:1",
			"लूकाले 1:1",
			"Luke 1:1",
			"लुका 1:1",
			"लूका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nep)", () => {
		assert.equal(p.parse("1 yūhannāko 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यूहन्नाको 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. yūhannāko 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यूहन्नाको 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("yūhannāko pahilo patra 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("यूहन्नाको पहिलो पत्र 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यूहन्ना 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nep)", () => {
		const samples = [
			"1 yūhannāko 1:1",
			"1 यूहन्नाको 1:1",
			"1. yūhannāko 1:1",
			"1. यूहन्नाको 1:1",
			"yūhannāko pahilo patra 1:1",
			"यूहन्नाको पहिलो पत्र 1:1",
			"1 यूहन्ना 1:1",
			"1John 1:1",
			"1. यूहन्ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nep)", () => {
		assert.equal(p.parse("2 yūhannāko 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यूहन्नाको 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. yūhannāko 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यूहन्नाको 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("यूहन्नाको दोस्त्रो पत्र 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("yūhannāko dostro patra 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("यूहन्नाको दोस्रो पत्र 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यूहन्ना 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nep)", () => {
		const samples = [
			"2 yūhannāko 1:1",
			"2 यूहन्नाको 1:1",
			"2. yūhannāko 1:1",
			"2. यूहन्नाको 1:1",
			"यूहन्नाको दोस्त्रो पत्र 1:1",
			"yūhannāko dostro patra 1:1",
			"यूहन्नाको दोस्रो पत्र 1:1",
			"2 यूहन्ना 1:1",
			"2John 1:1",
			"2. यूहन्ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nep)", () => {
		assert.equal(p.parse("3 yūhannāko 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 यूहन्नाको 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. yūhannāko 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यूहन्नाको 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("यूहन्नाको तेस्त्रो पत्र 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("yūhannāko testro patra 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("यूहन्नाको तेस्रो पत्र 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 यूहन्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यूहन्ना 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nep)", () => {
		const samples = [
			"3 yūhannāko 1:1",
			"3 यूहन्नाको 1:1",
			"3. yūhannāko 1:1",
			"3. यूहन्नाको 1:1",
			"यूहन्नाको तेस्त्रो पत्र 1:1",
			"yūhannāko testro patra 1:1",
			"यूहन्नाको तेस्रो पत्र 1:1",
			"3 यूहन्ना 1:1",
			"3John 1:1",
			"3. यूहन्ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nep)", () => {
		assert.equal(p.parse("यूहन्ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("yūhannāle lekʰeko susmācār 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूहन्नाले लेखेको सुसमाचार 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूहन्नाको सुसमाचार 1:1").osis(), "John.1.1");
		assert.equal(p.parse("yūhannāle 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूहन्नाले 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूहान्ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यहून्ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("युहन्ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूहना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nep)", () => {
		const samples = [
			"यूहन्ना 1:1",
			"yūhannāle lekʰeko susmācār 1:1",
			"यूहन्नाले लेखेको सुसमाचार 1:1",
			"यूहन्नाको सुसमाचार 1:1",
			"yūhannāle 1:1",
			"यूहन्नाले 1:1",
			"यूहान्ना 1:1",
			"यहून्ना 1:1",
			"युहन्ना 1:1",
			"यूहना 1:1",
			"John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nep)", () => {
		assert.equal(p.parse("preritharūkā kām 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेरितहरूका काम 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेरित 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nep)", () => {
		const samples = [
			"preritharūkā kām 1:1",
			"प्रेरितहरूका काम 1:1",
			"प्रेरित 1:1",
			"Acts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nep)", () => {
		assert.equal(p.parse("रोमीहरूलाई पावलको पत्र 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("romīharūlāī patra 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमीहरूलाई पत्र 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("romīharūlāī 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमीहरूलाई 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमी 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nep)", () => {
		const samples = [
			"रोमीहरूलाई पावलको पत्र 1:1",
			"romīharūlāī patra 1:1",
			"रोमीहरूलाई पत्र 1:1",
			"romīharūlāī 1:1",
			"रोमीहरूलाई 1:1",
			"रोमी 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nep)", () => {
		assert.equal(p.parse("1 korintʰīharūlāī 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कोरिन्थीहरूलाई 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कोरिन्थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. korintʰīharūlāī 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कोरिन्थीहरूलाई 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कोरिन्थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("कोरिन्थीहरूलाई पावलको पहिलो पत्र 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("korintʰīharūlāī pahilo patra 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("कोरिन्थीहरूलाई पहिलो पत्र 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nep)", () => {
		const samples = [
			"1 korintʰīharūlāī 1:1",
			"1 कोरिन्थीहरूलाई 1:1",
			"1 कोरिन्थी 1:1",
			"1. korintʰīharūlāī 1:1",
			"1. कोरिन्थीहरूलाई 1:1",
			"1. कोरिन्थी 1:1",
			"कोरिन्थीहरूलाई पावलको पहिलो पत्र 1:1",
			"korintʰīharūlāī pahilo patra 1:1",
			"कोरिन्थीहरूलाई पहिलो पत्र 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nep)", () => {
		assert.equal(p.parse("2 korintʰīharūlāī 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कोरिन्थीहरूलाई 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कोरिन्थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. korintʰīharūlāī 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कोरिन्थीहरूलाई 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कोरिन्थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("कोरिन्थीहरूलाई पावलको दोस्रो पत्र 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("korintʰīharūlāī dostro patra 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("कोरिन्थीहरूलाई दोस्त्रो पत्र 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nep)", () => {
		const samples = [
			"2 korintʰīharūlāī 1:1",
			"2 कोरिन्थीहरूलाई 1:1",
			"2 कोरिन्थी 1:1",
			"2. korintʰīharūlāī 1:1",
			"2. कोरिन्थीहरूलाई 1:1",
			"2. कोरिन्थी 1:1",
			"कोरिन्थीहरूलाई पावलको दोस्रो पत्र 1:1",
			"korintʰīharūlāī dostro patra 1:1",
			"कोरिन्थीहरूलाई दोस्त्रो पत्र 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nep)", () => {
		assert.equal(p.parse("गलातीहरूलाई पावलको पत्र 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("galātīharūlāī patra 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गलातीहरूलाई पत्र 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("galātīharūlāī 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गलातीहरूलाई 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गलाती 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nep)", () => {
		const samples = [
			"गलातीहरूलाई पावलको पत्र 1:1",
			"galātīharūlāī patra 1:1",
			"गलातीहरूलाई पत्र 1:1",
			"galātīharūlāī 1:1",
			"गलातीहरूलाई 1:1",
			"गलाती 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nep)", () => {
		assert.equal(p.parse("एफिसीहरूलाई पावलको पत्र 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("epʰisīharūlāī patra 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("एफिसीहरूलाई पत्र 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("epʰisīharūlāī 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("एफिसीहरूलाई 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("एफिसी 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nep)", () => {
		const samples = [
			"एफिसीहरूलाई पावलको पत्र 1:1",
			"epʰisīharūlāī patra 1:1",
			"एफिसीहरूलाई पत्र 1:1",
			"epʰisīharūlāī 1:1",
			"एफिसीहरूलाई 1:1",
			"एफिसी 1:1",
			"Eph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nep)", () => {
		assert.equal(p.parse("फिलिप्पीहरूलाई पावलको पत्र 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("pʰilippīharūlāī patra 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलिप्पीहरूलाई पत्र 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("pʰilippīharūlāī 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलिप्पीहरूलाई 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलिप्पी 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nep)", () => {
		const samples = [
			"फिलिप्पीहरूलाई पावलको पत्र 1:1",
			"pʰilippīharūlāī patra 1:1",
			"फिलिप्पीहरूलाई पत्र 1:1",
			"pʰilippīharūlāī 1:1",
			"फिलिप्पीहरूलाई 1:1",
			"फिलिप्पी 1:1",
			"Phil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nep)", () => {
		assert.equal(p.parse("कलस्सीहरूलाई पावलको पत्र 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("kalassīharūlāī patra 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कलस्सीहरूलाई पत्र 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("kalassīharūlāī 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कलस्सीहरूलाई 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कलस्सी 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nep)", () => {
		const samples = [
			"कलस्सीहरूलाई पावलको पत्र 1:1",
			"kalassīharūlāī patra 1:1",
			"कलस्सीहरूलाई पत्र 1:1",
			"kalassīharūlāī 1:1",
			"कलस्सीहरूलाई 1:1",
			"कलस्सी 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nep)", () => {
		assert.equal(p.parse("1 tʰissalonikīharūlāī 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थिस्सलोनिकीहरूलाई 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थिस्सलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. tʰissalonikīharūlāī 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्सलोनिकीहरूलाई 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्सलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("थिस्सलोनिकीहरूलाई पावलको पहिलो पत्र 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("tʰissalonikīharūlāī pahilo patra 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("थिस्सलोनिकीहरूलाई पहिलो पत्र 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nep)", () => {
		const samples = [
			"1 tʰissalonikīharūlāī 1:1",
			"1 थिस्सलोनिकीहरूलाई 1:1",
			"1 थिस्सलोनिकी 1:1",
			"1. tʰissalonikīharūlāī 1:1",
			"1. थिस्सलोनिकीहरूलाई 1:1",
			"1. थिस्सलोनिकी 1:1",
			"थिस्सलोनिकीहरूलाई पावलको पहिलो पत्र 1:1",
			"tʰissalonikīharūlāī pahilo patra 1:1",
			"थिस्सलोनिकीहरूलाई पहिलो पत्र 1:1",
			"1Thess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nep)", () => {
		assert.equal(p.parse("2 tʰissalonikīharūlāī 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थिस्सलोनिकीहरूलाई 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थिस्सलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. tʰissalonikīharūlāī 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्सलोनिकीहरूलाई 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्सलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("थिस्सलोनिकीहरूलाई पावलको दोस्रो पत्र 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("tʰissalonikīharūlāī dostro patra 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("थिस्सलोनिकीहरूलाई दोस्त्रो पत्र 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nep)", () => {
		const samples = [
			"2 tʰissalonikīharūlāī 1:1",
			"2 थिस्सलोनिकीहरूलाई 1:1",
			"2 थिस्सलोनिकी 1:1",
			"2. tʰissalonikīharūlāī 1:1",
			"2. थिस्सलोनिकीहरूलाई 1:1",
			"2. थिस्सलोनिकी 1:1",
			"थिस्सलोनिकीहरूलाई पावलको दोस्रो पत्र 1:1",
			"tʰissalonikīharūlāī dostro patra 1:1",
			"थिस्सलोनिकीहरूलाई दोस्त्रो पत्र 1:1",
			"2Thess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nep)", () => {
		assert.equal(p.parse("1 timotʰīlāī 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तिमोथीलाई 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तिमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. timotʰīlāī 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमोथीलाई 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("तिमोथीलाईर् पावलको पहिलो पत्र 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("timotʰīlāī pahilo patra 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("तिमोथीलाई पहिलो पत्र 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nep)", () => {
		const samples = [
			"1 timotʰīlāī 1:1",
			"1 तिमोथीलाई 1:1",
			"1 तिमोथी 1:1",
			"1. timotʰīlāī 1:1",
			"1. तिमोथीलाई 1:1",
			"1. तिमोथी 1:1",
			"तिमोथीलाईर् पावलको पहिलो पत्र 1:1",
			"timotʰīlāī pahilo patra 1:1",
			"तिमोथीलाई पहिलो पत्र 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nep)", () => {
		assert.equal(p.parse("2 timotʰīlāī 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तिमोथीलाई 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तिमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. timotʰīlāī 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमोथीलाई 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("तिमोथीलाई पावलको दोस्रो पत्र 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("timotʰīlāī dostro patra 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("तिमोथीलाई दोस्त्रो पत्र 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nep)", () => {
		const samples = [
			"2 timotʰīlāī 1:1",
			"2 तिमोथीलाई 1:1",
			"2 तिमोथी 1:1",
			"2. timotʰīlāī 1:1",
			"2. तिमोथीलाई 1:1",
			"2. तिमोथी 1:1",
			"तिमोथीलाई पावलको दोस्रो पत्र 1:1",
			"timotʰīlāī dostro patra 1:1",
			"तिमोथीलाई दोस्त्रो पत्र 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nep)", () => {
		assert.equal(p.parse("तीतसलाई पावलको पत्र 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("tītaslāī patra 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीतसलाई पत्र 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("tītaslāī 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीतसलाई 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीतस 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nep)", () => {
		const samples = [
			"तीतसलाई पावलको पत्र 1:1",
			"tītaslāī patra 1:1",
			"तीतसलाई पत्र 1:1",
			"tītaslāī 1:1",
			"तीतसलाई 1:1",
			"Titus 1:1",
			"तीतस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nep)", () => {
		assert.equal(p.parse("फिलेमोनलाई पावलको पत्र 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("pʰilemonlāī patra 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिलेमोनलाई पत्र 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("pʰilemonlāī 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिलेमोनलाई 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nep)", () => {
		const samples = [
			"फिलेमोनलाई पावलको पत्र 1:1",
			"pʰilemonlāī patra 1:1",
			"फिलेमोनलाई पत्र 1:1",
			"pʰilemonlāī 1:1",
			"फिलेमोनलाई 1:1",
			"फिलेमोन 1:1",
			"Phlm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nep)", () => {
		assert.equal(p.parse("hibrūharūko nimti patra 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("हिब्रूहरूको निम्ति पत्र 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("हिब्रूहरूको निम्ति 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("hibrūharūko nimti 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("हिब्रू 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nep)", () => {
		const samples = [
			"hibrūharūko nimti patra 1:1",
			"हिब्रूहरूको निम्ति पत्र 1:1",
			"हिब्रूहरूको निम्ति 1:1",
			"hibrūharūko nimti 1:1",
			"हिब्रू 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nep)", () => {
		assert.equal(p.parse("yākūbko patra 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकूबको पत्र 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("yākūbko 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकूबको 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकूब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nep)", () => {
		const samples = [
			"yākūbko patra 1:1",
			"याकूबको पत्र 1:1",
			"yākūbko 1:1",
			"याकूबको 1:1",
			"याकूब 1:1",
			"Jas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nep)", () => {
		assert.equal(p.parse("1 patrusko 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पत्रुसको 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पत्रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. patrusko 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत्रुसको 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत्रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("patrusko pahilo patra 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("पत्रुसको पहिलो पत्र 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nep)", () => {
		const samples = [
			"1 patrusko 1:1",
			"1 पत्रुसको 1:1",
			"1 पत्रुस 1:1",
			"1. patrusko 1:1",
			"1. पत्रुसको 1:1",
			"1. पत्रुस 1:1",
			"patrusko pahilo patra 1:1",
			"पत्रुसको पहिलो पत्र 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nep)", () => {
		assert.equal(p.parse("2 patrusko 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पत्रुसको 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पत्रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. patrusko 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत्रुसको 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत्रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("पत्रुसको दोस्त्रो पत्र 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("patrusko dostro patra 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("पत्रुसको दोस्रो पत्र 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nep)", () => {
		const samples = [
			"2 patrusko 1:1",
			"2 पत्रुसको 1:1",
			"2 पत्रुस 1:1",
			"2. patrusko 1:1",
			"2. पत्रुसको 1:1",
			"2. पत्रुस 1:1",
			"पत्रुसको दोस्त्रो पत्र 1:1",
			"patrusko dostro patra 1:1",
			"पत्रुसको दोस्रो पत्र 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nep)", () => {
		assert.equal(p.parse("yahūdāko patra 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहूदाको पत्र 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("yahūdāko 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहूदाको 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहूदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nep)", () => {
		const samples = [
			"yahūdāko patra 1:1",
			"यहूदाको पत्र 1:1",
			"yahūdāko 1:1",
			"यहूदाको 1:1",
			"यहूदा 1:1",
			"Jude 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (nep)", () => {
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (nep)", () => {
		const samples = [
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (nep)", () => {
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (nep)", () => {
		const samples = [
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (nep)", () => {
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (nep)", () => {
		const samples = [
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (nep)", () => {
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (nep)", () => {
		const samples = [
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (nep)", () => {
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (nep)", () => {
		const samples = [
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (nep)", () => {
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (nep)", () => {
		const samples = [
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (nep)", () => {
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (nep)", () => {
		const samples = [
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (nep)", () => {
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (nep)", () => {
		const samples = [
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (nep)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1-2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 - 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1–2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 – 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1—2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 — 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (nep)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 chapter 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (nep)", () => {
		assert.equal(p.parse("Exod 1:1 verse 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm verse 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (nep)", () => {
		assert.equal(p.parse("Exod 1:1 and 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 and 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (nep)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (nep)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (nep)", () => {
		assert.deepEqual(p.parse("Lev 1 (ERV)").osis_and_translations(), [["Lev.1","ERV"]]);
	});
});
describe("Parser helper should handle book ranges (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nep)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 yūhannāko - 3 yūhannāko").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 yūhannāko – 3 yūhannāko").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 yūhannāko — 3 yūhannāko").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (nep)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (nep)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
