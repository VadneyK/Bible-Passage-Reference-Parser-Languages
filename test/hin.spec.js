import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/hin.js";

describe("Localized book John (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (hin)", () => {
		assert.equal(p.parse("यूहन्‍ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("युहत्रा 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूहन्ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("योहन 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yuhanna 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (hin)", () => {
		const samples = [
			"यूहन्‍ना 1:1",
			"युहत्रा 1:1",
			"यूहन्ना 1:1",
			"योहन 1:1",
			"Yuhanna 1:1",
			"John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gen (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (hin)", () => {
		assert.equal(p.parse("उत्पत्ति 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Utpaati 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("उत्पाति 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("उत्‍पत्ति 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (hin)", () => {
		const samples = [
			"उत्पत्ति 1:1",
			"Utpaati 1:1",
			"उत्पाति 1:1",
			"Gen 1:1",
			"उत्‍पत्ति 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (hin)", () => {
		assert.equal(p.parse("Nirgaman 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("निर्गमन 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (hin)", () => {
		const samples = [
			"Nirgaman 1:1",
			"निर्गमन 1:1",
			"Exod 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (hin)", () => {
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (hin)", () => {
		const samples = [
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (hin)", () => {
		assert.equal(p.parse("Laaivyavyavastha 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("लैव्य्व्य्वस्था 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("लैव्यव्यवस्था 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("लैव्यव्यवस्थ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("लैव्यवस्था 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("लैव्य 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("लेवी 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("लेवीय व्‍यवस्‍था 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (hin)", () => {
		const samples = [
			"Laaivyavyavastha 1:1",
			"लैव्य्व्य्वस्था 1:1",
			"लैव्यव्यवस्था 1:1",
			"लैव्यव्यवस्थ 1:1",
			"लैव्यवस्था 1:1",
			"लैव्य 1:1",
			"Lev 1:1",
			"लेवी 1:1",
			"लेवीय व्‍यवस्‍था 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (hin)", () => {
		assert.equal(p.parse("Ginatee 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("गिनती 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("गणना 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("जन-गणना 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (hin)", () => {
		const samples = [
			"Ginatee 1:1",
			"गिनती 1:1",
			"Num 1:1",
			"गणना 1:1",
			"जन-गणना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (hin)", () => {
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (hin)", () => {
		const samples = [
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (hin)", () => {
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (hin)", () => {
		const samples = [
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (hin)", () => {
		assert.equal(p.parse("Vilapageet 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("विलापगीत 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("विलापगेत 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("विलाप 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("शोक-गीत 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (hin)", () => {
		const samples = [
			"Vilapageet 1:1",
			"विलापगीत 1:1",
			"विलापगेत 1:1",
			"विलाप 1:1",
			"Lam 1:1",
			"शोक-गीत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (hin)", () => {
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (hin)", () => {
		const samples = [
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (hin)", () => {
		assert.equal(p.parse("प्रेरितों के कामों 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Praeriton Ke Kam 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेरितों के काम 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("मसीह-दूत 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेरित 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्र. क 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेरि 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्र क 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्र.क 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रक 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेरितों 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (hin)", () => {
		const samples = [
			"प्रेरितों के कामों 1:1",
			"Praeriton Ke Kam 1:1",
			"प्रेरितों के काम 1:1",
			"मसीह-दूत 1:1",
			"प्रेरित 1:1",
			"प्र. क 1:1",
			"प्रेरि 1:1",
			"प्र क 1:1",
			"प्र.क 1:1",
			"Acts 1:1",
			"प्रक 1:1",
			"प्रेरितों 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (hin)", () => {
		assert.equal(p.parse("Prakashaitavakya 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रकाशित-वाक्‍य 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रकाशित वाक्य 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रकाशितवाक्य 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रकाशन 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्र. व 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्र व 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रका 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रकाशित 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (hin)", () => {
		const samples = [
			"Prakashaitavakya 1:1",
			"प्रकाशित-वाक्‍य 1:1",
			"प्रकाशित वाक्य 1:1",
			"प्रकाशितवाक्य 1:1",
			"प्रकाशन 1:1",
			"प्र. व 1:1",
			"प्र व 1:1",
			"प्रका 1:1",
			"Rev 1:1",
			"प्रकाशित 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (hin)", () => {
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (hin)", () => {
		const samples = [
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (hin)", () => {
		assert.equal(p.parse("Vyavasthaavivaran 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("व्यवस्था विवरण 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("व्य्वस्थाविवरन 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("व्यवस्थाविवरण 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("व्यवस्था 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("व्‍यवस्‍था-विवरण 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (hin)", () => {
		const samples = [
			"Vyavasthaavivaran 1:1",
			"व्यवस्था विवरण 1:1",
			"व्य्वस्थाविवरन 1:1",
			"व्यवस्थाविवरण 1:1",
			"व्यवस्था 1:1",
			"Deut 1:1",
			"व्‍यवस्‍था-विवरण 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (hin)", () => {
		assert.equal(p.parse("Yahoshoo 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("यहोशु 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("यहोशू 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("यहोशुअ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (hin)", () => {
		const samples = [
			"Yahoshoo 1:1",
			"यहोशु 1:1",
			"यहोशू 1:1",
			"Josh 1:1",
			"यहोशुअ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (hin)", () => {
		assert.equal(p.parse("न्यायिय का विर्तान्त 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("न्यायियों 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Nyayiyon 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("प्रशासक 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("शासक ग्रंथ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (hin)", () => {
		const samples = [
			"न्यायिय का विर्तान्त 1:1",
			"न्यायियों 1:1",
			"Nyayiyon 1:1",
			"Judg 1:1",
			"प्रशासक 1:1",
			"शासक ग्रंथ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (hin)", () => {
		assert.equal(p.parse("Root 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("रुत 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("रूत 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("रूथ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (hin)", () => {
		const samples = [
			"Root 1:1",
			"Ruth 1:1",
			"रुत 1:1",
			"रूत 1:1",
			"रूथ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (hin)", () => {
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (hin)", () => {
		const samples = [
			"1Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (hin)", () => {
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (hin)", () => {
		const samples = [
			"2Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (hin)", () => {
		assert.equal(p.parse("yashaayaah 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("यशायाह 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("यशाया 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("यशा 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (hin)", () => {
		const samples = [
			"yashaayaah 1:1",
			"यशायाह 1:1",
			"यशाया 1:1",
			"Isa 1:1",
			"यशा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (hin)", () => {
		assert.equal(p.parse("1 Shamooael 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 शमूएल 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 शमू 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Shamooael 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. शमूएल 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. शमू 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("शमुऐल की १ली पुस्तक 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 शमुएल 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (hin)", () => {
		const samples = [
			"1 Shamooael 1:1",
			"1 शमूएल 1:1",
			"1 शमू 1:1",
			"1. Shamooael 1:1",
			"1. शमूएल 1:1",
			"1. शमू 1:1",
			"शमुऐल की १ली पुस्तक 1:1",
			"1Sam 1:1",
			"1 शमुएल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (hin)", () => {
		assert.equal(p.parse("2 Shamooael 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 शमूएल 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 शमू 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Shamooael 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. शमूएल 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. शमू 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("शमुऐयल की २री पुस्तक 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 शमुएल 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (hin)", () => {
		const samples = [
			"2 Shamooael 1:1",
			"2 शमूएल 1:1",
			"2 शमू 1:1",
			"2. Shamooael 1:1",
			"2. शमूएल 1:1",
			"2. शमू 1:1",
			"शमुऐयल की २री पुस्तक 1:1",
			"2Sam 1:1",
			"2 शमुएल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (hin)", () => {
		assert.equal(p.parse("1 राजाओं 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Raja 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 राजा 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. राजाओं 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Raja 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. राजा 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("राजाओ का विर्तान्त १ला भाग् 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (hin)", () => {
		const samples = [
			"1 राजाओं 1:1",
			"1 Raja 1:1",
			"1 राजा 1:1",
			"1. राजाओं 1:1",
			"1. Raja 1:1",
			"1. राजा 1:1",
			"राजाओ का विर्तान्त १ला भाग् 1:1",
			"1Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (hin)", () => {
		assert.equal(p.parse("2 राजाओं 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Raja 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 राजा 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. राजाओं 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Raja 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. राजा 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("राजाओ का विर्तान्त २रा भाग 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (hin)", () => {
		const samples = [
			"2 राजाओं 1:1",
			"2 Raja 1:1",
			"2 राजा 1:1",
			"2. राजाओं 1:1",
			"2. Raja 1:1",
			"2. राजा 1:1",
			"राजाओ का विर्तान्त २रा भाग 1:1",
			"2Kgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (hin)", () => {
		assert.equal(p.parse("1 Itihas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 इतिहास 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 इति 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Itihas 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. इतिहास 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. इति 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("इतिहास १ला भाग 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (hin)", () => {
		const samples = [
			"1 Itihas 1:1",
			"1 इतिहास 1:1",
			"1 इति 1:1",
			"1. Itihas 1:1",
			"1. इतिहास 1:1",
			"1. इति 1:1",
			"इतिहास १ला भाग 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (hin)", () => {
		assert.equal(p.parse("2 Itihas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 इतिहास 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 इति 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Itihas 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. इतिहास 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. इति 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("इतिहास २रा भाग 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (hin)", () => {
		const samples = [
			"2 Itihas 1:1",
			"2 इतिहास 1:1",
			"2 इति 1:1",
			"2. Itihas 1:1",
			"2. इतिहास 1:1",
			"2. इति 1:1",
			"इतिहास २रा भाग 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (hin)", () => {
		assert.equal(p.parse("Aejra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("एज्रा 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("एज़्रा 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (hin)", () => {
		const samples = [
			"Aejra 1:1",
			"एज्रा 1:1",
			"Ezra 1:1",
			"एज़्रा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (hin)", () => {
		assert.equal(p.parse("न्हेम्याह 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nahemyah 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("नहेमायाह 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("नहेम्याह 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("नहेमा 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("नेहेमियाह 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("नहेम्‍याह 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (hin)", () => {
		const samples = [
			"न्हेम्याह 1:1",
			"Nahemyah 1:1",
			"नहेमायाह 1:1",
			"नहेम्याह 1:1",
			"नहेमा 1:1",
			"Neh 1:1",
			"नेहेमियाह 1:1",
			"नहेम्‍याह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (hin)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (hin)", () => {
		const samples = [
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (hin)", () => {
		assert.equal(p.parse("Aester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("एस्तेर 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ऐस्तेर 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("एस्‍तर 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (hin)", () => {
		const samples = [
			"Aester 1:1",
			"एस्तेर 1:1",
			"ऐस्तेर 1:1",
			"Esth 1:1",
			"एस्‍तर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (hin)", () => {
		assert.equal(p.parse("Ayyoob 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("अय्यूब 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("अययुब 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("अय्योब 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("अय्‍यूब 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (hin)", () => {
		const samples = [
			"Ayyoob 1:1",
			"अय्यूब 1:1",
			"अययुब 1:1",
			"Job 1:1",
			"अय्योब 1:1",
			"अय्‍यूब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (hin)", () => {
		assert.equal(p.parse("स्तोत्र 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("भजन-सहिन्ता 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("भजन संहिता 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Bhjan 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("भजन 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (hin)", () => {
		const samples = [
			"स्तोत्र 1:1",
			"भजन-सहिन्ता 1:1",
			"भजन संहिता 1:1",
			"Bhjan 1:1",
			"भजन 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (hin)", () => {
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (hin)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (hin)", () => {
		assert.equal(p.parse("Neetivachan 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("नीति वचन 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("नीतिबचन 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("नीतिवचन 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("नीति 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("सूक्ति संग्रह 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (hin)", () => {
		const samples = [
			"Neetivachan 1:1",
			"नीति वचन 1:1",
			"नीतिबचन 1:1",
			"नीतिवचन 1:1",
			"Prov 1:1",
			"नीति 1:1",
			"सूक्ति संग्रह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (hin)", () => {
		assert.equal(p.parse("Sabhopadeshak 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("सभोपदेशक 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("सभो 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("उद्बोधक 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("सभा-उपदेशक 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (hin)", () => {
		const samples = [
			"Sabhopadeshak 1:1",
			"सभोपदेशक 1:1",
			"Eccl 1:1",
			"सभो 1:1",
			"उद्बोधक 1:1",
			"सभा-उपदेशक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (hin)", () => {
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (hin)", () => {
		const samples = [
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (hin)", () => {
		assert.equal(p.parse("Reshthageet 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("स्रेस्ट गीत 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("श्रेष्ठगीत 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("श्रेष्ठ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("सर्वश्रेष्ठ गीत 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("श्रेष्‍ठ गीत 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (hin)", () => {
		const samples = [
			"Reshthageet 1:1",
			"स्रेस्ट गीत 1:1",
			"श्रेष्ठगीत 1:1",
			"श्रेष्ठ 1:1",
			"Song 1:1",
			"सर्वश्रेष्ठ गीत 1:1",
			"श्रेष्‍ठ गीत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (hin)", () => {
		assert.equal(p.parse("Yirmayah 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("यिर्मयाह 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("यिर्म 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("येरेमियाह 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (hin)", () => {
		const samples = [
			"Yirmayah 1:1",
			"यिर्मयाह 1:1",
			"यिर्म 1:1",
			"Jer 1:1",
			"येरेमियाह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (hin)", () => {
		assert.equal(p.parse("Yahejakel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("यहेजकेल 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("यहेज 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (hin)", () => {
		const samples = [
			"Yahejakel 1:1",
			"यहेजकेल 1:1",
			"Ezek 1:1",
			"यहेज 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (hin)", () => {
		assert.equal(p.parse("Daaniyyel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("दानिय्येल 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("दानिय्यल 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("दानि 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("दानिएल 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (hin)", () => {
		const samples = [
			"Daaniyyel 1:1",
			"दानिय्येल 1:1",
			"दानिय्यल 1:1",
			"दानि 1:1",
			"Dan 1:1",
			"दानिएल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (hin)", () => {
		assert.equal(p.parse("Hosho 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("होशे 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("होशेआ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (hin)", () => {
		const samples = [
			"Hosho 1:1",
			"होशे 1:1",
			"Hos 1:1",
			"होशेआ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (hin)", () => {
		assert.equal(p.parse("Yoael 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("योएल 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (hin)", () => {
		const samples = [
			"Yoael 1:1",
			"Joel 1:1",
			"योएल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (hin)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("आमोस 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (hin)", () => {
		const samples = [
			"Amos 1:1",
			"आमोस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (hin)", () => {
		assert.equal(p.parse("Obadhah 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ओबद्दाह 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ओबद्याह 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ओबेधाह 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ओबधाह 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ओब 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (hin)", () => {
		const samples = [
			"Obadhah 1:1",
			"ओबद्दाह 1:1",
			"ओबद्याह 1:1",
			"ओबेधाह 1:1",
			"ओबधाह 1:1",
			"Obad 1:1",
			"ओब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (hin)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("योना 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("योनाह 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (hin)", () => {
		const samples = [
			"Jonah 1:1",
			"Yona 1:1",
			"योना 1:1",
			"योनाह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (hin)", () => {
		assert.equal(p.parse("Meeka 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("मीका 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("मीकाह 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (hin)", () => {
		const samples = [
			"Meeka 1:1",
			"मीका 1:1",
			"Mic 1:1",
			"मीकाह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (hin)", () => {
		assert.equal(p.parse("Nahoom 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("नहूम 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (hin)", () => {
		const samples = [
			"Nahoom 1:1",
			"नहूम 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (hin)", () => {
		assert.equal(p.parse("Habakkook 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("हबक्कूक 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("हबक 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("हबक्‍कूक 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (hin)", () => {
		const samples = [
			"Habakkook 1:1",
			"हबक्कूक 1:1",
			"Hab 1:1",
			"हबक 1:1",
			"हबक्‍कूक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (hin)", () => {
		assert.equal(p.parse("Sapanyah 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("सपन्याह 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("सपन 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("जेफ़नयाह 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("सफन्‍याह 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (hin)", () => {
		const samples = [
			"Sapanyah 1:1",
			"सपन्याह 1:1",
			"Zeph 1:1",
			"सपन 1:1",
			"जेफ़नयाह 1:1",
			"सफन्‍याह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (hin)", () => {
		assert.equal(p.parse("Haggaai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("हाग्गे 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("हाग्गै 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("हाग्गय 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("हग्‍गय 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (hin)", () => {
		const samples = [
			"Haggaai 1:1",
			"हाग्गे 1:1",
			"हाग्गै 1:1",
			"Hag 1:1",
			"हाग्गय 1:1",
			"हग्‍गय 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (hin)", () => {
		assert.equal(p.parse("Jakaryah 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("जकयार्ह 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("जकर्याह 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ज़करयाह 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (hin)", () => {
		const samples = [
			"Jakaryah 1:1",
			"जकयार्ह 1:1",
			"जकर्याह 1:1",
			"Zech 1:1",
			"ज़करयाह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (hin)", () => {
		assert.equal(p.parse("Malakee 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("मलाकी 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (hin)", () => {
		const samples = [
			"Malakee 1:1",
			"मलाकी 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (hin)", () => {
		assert.equal(p.parse("मत्तियाह 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mattee 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("मत्ति 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("मत्ती 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (hin)", () => {
		const samples = [
			"मत्तियाह 1:1",
			"Mattee 1:1",
			"मत्ति 1:1",
			"मत्ती 1:1",
			"Matt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (hin)", () => {
		assert.equal(p.parse("Marakus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मरकुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मारक 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मार्कास 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मारकुस 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (hin)", () => {
		const samples = [
			"Marakus 1:1",
			"मरकुस 1:1",
			"Mark 1:1",
			"मारक 1:1",
			"मार्कास 1:1",
			"मारकुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (hin)", () => {
		assert.equal(p.parse("Looka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूकॉ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूकॉस 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूकस 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (hin)", () => {
		const samples = [
			"Looka 1:1",
			"Luke 1:1",
			"लूका 1:1",
			"लूकॉ 1:1",
			"लूकॉस 1:1",
			"लूकस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (hin)", () => {
		assert.equal(p.parse("1 Yoohanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoohanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 युहत्रा 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 योहन 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. युहत्रा 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. योहन 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यूहन्‍ना 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (hin)", () => {
		const samples = [
			"1 Yoohanna 1:1",
			"1. Yoohanna 1:1",
			"1 यूहन्ना 1:1",
			"1John 1:1",
			"1 युहत्रा 1:1",
			"1 योहन 1:1",
			"1. युहत्रा 1:1",
			"1. यूहन्ना 1:1",
			"1. योहन 1:1",
			"1 यूहन्‍ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (hin)", () => {
		assert.equal(p.parse("2 Yoohanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoohanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 युहत्रा 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 योहन 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. युहत्रा 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. योहन 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यूहन्‍ना 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (hin)", () => {
		const samples = [
			"2 Yoohanna 1:1",
			"2. Yoohanna 1:1",
			"2 यूहन्ना 1:1",
			"2John 1:1",
			"2 युहत्रा 1:1",
			"2 योहन 1:1",
			"2. युहत्रा 1:1",
			"2. यूहन्ना 1:1",
			"2. योहन 1:1",
			"2 यूहन्‍ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (hin)", () => {
		assert.equal(p.parse("3 Yoohanna 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yoohanna 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 यूहन्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 युहत्रा 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 योहन 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. युहत्रा 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. यूहन्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. योहन 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 यूहन्‍ना 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (hin)", () => {
		const samples = [
			"3 Yoohanna 1:1",
			"3. Yoohanna 1:1",
			"3 यूहन्ना 1:1",
			"3John 1:1",
			"3 युहत्रा 1:1",
			"3 योहन 1:1",
			"3. युहत्रा 1:1",
			"3. यूहन्ना 1:1",
			"3. योहन 1:1",
			"3 यूहन्‍ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (hin)", () => {
		assert.equal(p.parse("Romiyon 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमियों 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमियो 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमी 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोम 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (hin)", () => {
		const samples = [
			"Romiyon 1:1",
			"रोमियों 1:1",
			"रोमियो 1:1",
			"रोमी 1:1",
			"Rom 1:1",
			"रोम 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (hin)", () => {
		assert.equal(p.parse("1 Kurinthiayon 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरिन्यि़यों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरिन्थियों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरन्थियों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरिन्थियो 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कोरिन्थॉस 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कोरिन्‍थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरिन्थ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kurinthiayon 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरिन्यि़यों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरिन्थियों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरन्थियों 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरिन्थियो 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कोरिन्थॉस 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कोरिन्‍थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरिन्थ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कोरिंथ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरिंथियों 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (hin)", () => {
		const samples = [
			"1 Kurinthiayon 1:1",
			"1 कुरिन्यि़यों 1:1",
			"1 कुरिन्थियों 1:1",
			"1 कुरन्थियों 1:1",
			"1 कुरिन्थियो 1:1",
			"1 कोरिन्थॉस 1:1",
			"1 कोरिन्‍थी 1:1",
			"1 कुरिन्थ 1:1",
			"1. Kurinthiayon 1:1",
			"1. कुरिन्यि़यों 1:1",
			"1. कुरिन्थियों 1:1",
			"1. कुरन्थियों 1:1",
			"1. कुरिन्थियो 1:1",
			"1. कोरिन्थॉस 1:1",
			"1. कोरिन्‍थी 1:1",
			"1. कुरिन्थ 1:1",
			"1Cor 1:1",
			"1 कोरिंथ 1:1",
			"1 कुरिंथियों 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (hin)", () => {
		assert.equal(p.parse("2 Kurinthiayon 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरिन्यि़यों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरिन्थियों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरन्थियों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरिन्थियो 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कोरिन्थॉस 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कोरिन्‍थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरिन्थ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kurinthiayon 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरिन्यि़यों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरिन्थियों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरन्थियों 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरिन्थियो 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कोरिन्थॉस 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कोरिन्‍थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरिन्थ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कोरि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कोरि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कोरिंथ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरिंथियों 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (hin)", () => {
		const samples = [
			"2 Kurinthiayon 1:1",
			"2 कुरिन्यि़यों 1:1",
			"2 कुरिन्थियों 1:1",
			"2 कुरन्थियों 1:1",
			"2 कुरिन्थियो 1:1",
			"2 कोरिन्थॉस 1:1",
			"2 कोरिन्‍थी 1:1",
			"2 कुरिन्थ 1:1",
			"2. Kurinthiayon 1:1",
			"2. कुरिन्यि़यों 1:1",
			"2. कुरिन्थियों 1:1",
			"2. कुरन्थियों 1:1",
			"2. कुरिन्थियो 1:1",
			"2. कोरिन्थॉस 1:1",
			"2. कोरिन्‍थी 1:1",
			"2. कुरिन्थ 1:1",
			"2 कोरि 1:1",
			"2. कोरि 1:1",
			"2Cor 1:1",
			"2 कोरिंथ 1:1",
			"2 कुरिंथियों 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (hin)", () => {
		assert.equal(p.parse("Galatiyon 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गलातियों 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गलतियों 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गलातिया 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गलाति 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गलाती 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (hin)", () => {
		const samples = [
			"Galatiyon 1:1",
			"गलातियों 1:1",
			"गलतियों 1:1",
			"गलातिया 1:1",
			"गलाति 1:1",
			"गलाती 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (hin)", () => {
		assert.equal(p.parse("Iafisiyon 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफिसियों 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफ़ेसॉस 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफिसि 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफिसी 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (hin)", () => {
		const samples = [
			"Iafisiyon 1:1",
			"इफिसियों 1:1",
			"इफ़ेसॉस 1:1",
			"इफिसि 1:1",
			"इफिसी 1:1",
			"Eph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (hin)", () => {
		assert.equal(p.parse("Filippaiyon 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलिप्पियों 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फ़िलिप्पॉय 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलिप्‍पी 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलिप्पि 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (hin)", () => {
		const samples = [
			"Filippaiyon 1:1",
			"फिलिप्पियों 1:1",
			"फ़िलिप्पॉय 1:1",
			"फिलिप्‍पी 1:1",
			"फिलिप्पि 1:1",
			"Phil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (hin)", () => {
		assert.equal(p.parse("Kulussaiyon 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कुलुस्सियों 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कुलुस्‍सी 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कोलोस्सॉय 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कुलुस्सि 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कोलो 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (hin)", () => {
		const samples = [
			"Kulussaiyon 1:1",
			"कुलुस्सियों 1:1",
			"कुलुस्‍सी 1:1",
			"कोलोस्सॉय 1:1",
			"कुलुस्सि 1:1",
			"कोलो 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (hin)", () => {
		assert.equal(p.parse("1 Thaissaluneekiyon 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थिस्सलुनीकियों 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थिसलुनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थिस्स 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thaissaluneekiyon 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्सलुनीकियों 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिसलुनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्स 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थेस्सलोनि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थेस्स 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थेस्सलोनि 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थेस्स 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थिस्‍सलुनीकियों 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (hin)", () => {
		const samples = [
			"1 Thaissaluneekiyon 1:1",
			"1 थिस्सलुनीकियों 1:1",
			"1 थिसलुनिकी 1:1",
			"1 थिस्स 1:1",
			"1. Thaissaluneekiyon 1:1",
			"1. थिस्सलुनीकियों 1:1",
			"1. थिसलुनिकी 1:1",
			"1. थिस्स 1:1",
			"1 थेस्सलोनि 1:1",
			"1 थेस्स 1:1",
			"1. थेस्सलोनि 1:1",
			"1. थेस्स 1:1",
			"1Thess 1:1",
			"1 थिस्‍सलुनीकियों 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (hin)", () => {
		assert.equal(p.parse("2 Thaissaluneekiyon 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थिस्सलुनीकियों 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थिसलुनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थिस्स 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thaissaluneekiyon 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्सलुनीकियों 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिसलुनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्स 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थेस्सलोनिकेयुस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थेस्सलोनिकेयुस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थेस्सलोनि 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थिस्‍सलुनीकियों 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (hin)", () => {
		const samples = [
			"2 Thaissaluneekiyon 1:1",
			"2 थिस्सलुनीकियों 1:1",
			"2 थिसलुनिकी 1:1",
			"2 थिस्स 1:1",
			"2. Thaissaluneekiyon 1:1",
			"2. थिस्सलुनीकियों 1:1",
			"2. थिसलुनिकी 1:1",
			"2. थिस्स 1:1",
			"2 थेस्सलोनिकेयुस 1:1",
			"2. थेस्सलोनिकेयुस 1:1",
			"2Thess 1:1",
			"2 थेस्सलोनि 1:1",
			"2 थिस्‍सलुनीकियों 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (hin)", () => {
		assert.equal(p.parse("1 Teemuathaiyus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तीमुाथैयुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तिमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तिमोथियॉस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तीमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तीम 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Teemuathaiyus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तीमुाथैयुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमोथियॉस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तीमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तीम 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तिमो 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमो 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तिमोथी 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (hin)", () => {
		const samples = [
			"1 Teemuathaiyus 1:1",
			"1 तीमुाथैयुस 1:1",
			"1 तिमुथियुस 1:1",
			"1 तिमोथियॉस 1:1",
			"1 तीमुथियुस 1:1",
			"1 तीम 1:1",
			"1. Teemuathaiyus 1:1",
			"1. तीमुाथैयुस 1:1",
			"1. तिमुथियुस 1:1",
			"1. तिमोथियॉस 1:1",
			"1. तीमुथियुस 1:1",
			"1. तीम 1:1",
			"1 तिमो 1:1",
			"1. तिमो 1:1",
			"1Tim 1:1",
			"1 तिमोथी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (hin)", () => {
		assert.equal(p.parse("2 Teemuathaiyus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तीमुाथैयुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तिमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तिमोथियॉस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तीमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तीम 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Teemuathaiyus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तीमुाथैयुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमोथियॉस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तीमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तीम 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तिमोथी 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (hin)", () => {
		const samples = [
			"2 Teemuathaiyus 1:1",
			"2 तीमुाथैयुस 1:1",
			"2 तिमुथियुस 1:1",
			"2 तिमोथियॉस 1:1",
			"2 तीमुथियुस 1:1",
			"2 तीम 1:1",
			"2. Teemuathaiyus 1:1",
			"2. तीमुाथैयुस 1:1",
			"2. तिमुथियुस 1:1",
			"2. तिमोथियॉस 1:1",
			"2. तीमुथियुस 1:1",
			"2. तीम 1:1",
			"2Tim 1:1",
			"2 तिमोथी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (hin)", () => {
		assert.equal(p.parse("Teetus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीतुस 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीतॉस 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (hin)", () => {
		const samples = [
			"Teetus 1:1",
			"Titus 1:1",
			"तीतुस 1:1",
			"तीतॉस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (hin)", () => {
		assert.equal(p.parse("फ़िलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फले 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (hin)", () => {
		const samples = [
			"फ़िलेमोन 1:1",
			"Filemon 1:1",
			"फिलेमोन 1:1",
			"Phlm 1:1",
			"फले 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (hin)", () => {
		assert.equal(p.parse("Ibraaaniyon 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इब्रानियों 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इब्रानि 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इब्रानी 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इब्री 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (hin)", () => {
		const samples = [
			"Ibraaaniyon 1:1",
			"इब्रानियों 1:1",
			"इब्रानि 1:1",
			"इब्रानी 1:1",
			"इब्री 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (hin)", () => {
		assert.equal(p.parse("Yakoob 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याक़ोब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकूब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (hin)", () => {
		const samples = [
			"Yakoob 1:1",
			"याक़ोब 1:1",
			"याकूब 1:1",
			"Jas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (hin)", () => {
		assert.equal(p.parse("1 Pataras 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पत्रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पेतरॉस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पतर 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pataras 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत्रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पेतरॉस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पतर 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (hin)", () => {
		const samples = [
			"1 Pataras 1:1",
			"1 पत्रुस 1:1",
			"1 पेतरॉस 1:1",
			"1 पतरस 1:1",
			"1 पतर 1:1",
			"1. Pataras 1:1",
			"1. पत्रुस 1:1",
			"1. पेतरॉस 1:1",
			"1. पतरस 1:1",
			"1. पतर 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (hin)", () => {
		assert.equal(p.parse("2 Pataras 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पत्रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पेतरॉस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पतर 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pataras 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत्रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पेतरॉस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पतर 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (hin)", () => {
		const samples = [
			"2 Pataras 1:1",
			"2 पत्रुस 1:1",
			"2 पेतरॉस 1:1",
			"2 पतरस 1:1",
			"2 पतर 1:1",
			"2. Pataras 1:1",
			"2. पत्रुस 1:1",
			"2. पेतरॉस 1:1",
			"2. पतरस 1:1",
			"2. पतर 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (hin)", () => {
		assert.equal(p.parse("Yahooda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहूदाह 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहूदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (hin)", () => {
		const samples = [
			"Yahooda 1:1",
			"यहूदाह 1:1",
			"यहूदा 1:1",
			"Jude 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (hin)", () => {
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (hin)", () => {
		const samples = [
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (hin)", () => {
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (hin)", () => {
		const samples = [
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (hin)", () => {
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (hin)", () => {
		const samples = [
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (hin)", () => {
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (hin)", () => {
		const samples = [
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (hin)", () => {
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (hin)", () => {
		const samples = [
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (hin)", () => {
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (hin)", () => {
		const samples = [
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (hin)", () => {
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (hin)", () => {
		const samples = [
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (hin)", () => {
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (hin)", () => {
		const samples = [
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (hin)", () => {
		assert.equal(p.parse("Titus 1:1 to 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1to2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 to 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (hin)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 chapter 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (hin)", () => {
		assert.equal(p.parse("Exod 1:1 verse 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm verse 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (hin)", () => {
		assert.equal(p.parse("Exod 1:1 and 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 and 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (hin)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (hin)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (hin)", () => {
		assert.deepEqual(p.parse("Lev 1 (ERV)").osis_and_translations(), [["Lev.1","ERV"]]);
	});
});
describe("Parser helper should handle book ranges (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (hin)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yoohanna to 3 Yoohanna").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (hin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (hin)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
