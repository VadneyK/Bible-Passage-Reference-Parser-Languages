import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/npi.js";

describe("Localized book Gen (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (npi)", () => {
		assert.equal(p.parse("उत्पत्तिको पुस्तक 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("उत्‍पत्ति 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("उत्पत्ति 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("उत्प 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("उत 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (npi)", () => {
		const samples = [
			"उत्पत्तिको पुस्तक 1:1",
			"उत्‍पत्ति 1:1",
			"उत्पत्ति 1:1",
			"उत्प 1:1",
			"उत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (npi)", () => {
		assert.equal(p.parse("प्रस्थानको पुस्तक 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("प्रस्‍थान 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("प्रस्थान 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("प्रस 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (npi)", () => {
		const samples = [
			"प्रस्थानको पुस्तक 1:1",
			"प्रस्‍थान 1:1",
			"प्रस्थान 1:1",
			"प्रस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (npi)", () => {
		assert.equal(p.parse("लेवीहरूको पुस्तक 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("लेवीहरू 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("लेवी 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (npi)", () => {
		const samples = [
			"लेवीहरूको पुस्तक 1:1",
			"लेवीहरू 1:1",
			"लेवी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (npi)", () => {
		assert.equal(p.parse("गन्तीको पुस्तक 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("गन्‍ती 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("गन्ती 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (npi)", () => {
		const samples = [
			"गन्तीको पुस्तक 1:1",
			"गन्‍ती 1:1",
			"गन्ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (npi)", () => {
		assert.equal(p.parse("यर्मियाको विलाप 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("विलाप 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("विला 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (npi)", () => {
		const samples = [
			"यर्मियाको विलाप 1:1",
			"विलाप 1:1",
			"विला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (npi)", () => {
		assert.equal(p.parse("यूहन्नालाई भएको प्रकाश 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रकाश 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रका 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (npi)", () => {
		const samples = [
			"यूहन्नालाई भएको प्रकाश 1:1",
			"प्रकाश 1:1",
			"प्रका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (npi)", () => {
		assert.equal(p.parse("व्यवस्थाको पुस्तक 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("व्‍यवस्‍था 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("व्यवस्था 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("व्‍य 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("व्यव 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (npi)", () => {
		const samples = [
			"व्यवस्थाको पुस्तक 1:1",
			"व्‍यवस्‍था 1:1",
			"व्यवस्था 1:1",
			"व्‍य 1:1",
			"व्यव 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (npi)", () => {
		assert.equal(p.parse("यहोशूको पुस्तक 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("यहोशू 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("यहो 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (npi)", () => {
		const samples = [
			"यहोशूको पुस्तक 1:1",
			"यहोशू 1:1",
			"यहो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (npi)", () => {
		assert.equal(p.parse("न्यायकर्ताहरूको पुस्तक 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("न्यायकर्ताहरू 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("न्यायकर्ता 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("न्‍याय 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("न्याय 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (npi)", () => {
		const samples = [
			"न्यायकर्ताहरूको पुस्तक 1:1",
			"न्यायकर्ताहरू 1:1",
			"न्यायकर्ता 1:1",
			"न्‍याय 1:1",
			"न्याय 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (npi)", () => {
		assert.equal(p.parse("रूथको पुस्तक 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("रूथ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (npi)", () => {
		const samples = [
			"रूथको पुस्तक 1:1",
			"रूथ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (npi)", () => {
		assert.equal(p.parse("यशैयाको पुस्तक 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("यशैया 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("यशै 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (npi)", () => {
		const samples = [
			"यशैयाको पुस्तक 1:1",
			"यशैया 1:1",
			"यशै 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (npi)", () => {
		assert.equal(p.parse("1 शमूएल 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 शमू 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. शमूएल 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. शमू 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("१ शमूएल 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("१ शमू 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("१. शमूएल 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("१. शमू 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("शमूएलको पहिलो पुस्तक 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (npi)", () => {
		const samples = [
			"1 शमूएल 1:1",
			"1 शमू 1:1",
			"1. शमूएल 1:1",
			"1. शमू 1:1",
			"१ शमूएल 1:1",
			"१ शमू 1:1",
			"१. शमूएल 1:1",
			"१. शमू 1:1",
			"शमूएलको पहिलो पुस्तक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (npi)", () => {
		assert.equal(p.parse("2 शमूएल 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 शमू 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. शमूएल 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. शमू 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("२ शमूएल 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("२ शमू 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("२. शमूएल 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("२. शमू 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("शमूएलको दोस्रो पुस्तक 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (npi)", () => {
		const samples = [
			"2 शमूएल 1:1",
			"2 शमू 1:1",
			"2. शमूएल 1:1",
			"2. शमू 1:1",
			"२ शमूएल 1:1",
			"२ शमू 1:1",
			"२. शमूएल 1:1",
			"२. शमू 1:1",
			"शमूएलको दोस्रो पुस्तक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (npi)", () => {
		assert.equal(p.parse("1 राजाहरू 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 राजा 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 राज 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. राजाहरू 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. राजा 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. राज 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("१ राजाहरू 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("१ राजा 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("१ राज 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("१. राजाहरू 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("१. राजा 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("१. राज 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("राजाहरूक पहिल पुस्तक 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1राजाहरू 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (npi)", () => {
		const samples = [
			"1 राजाहरू 1:1",
			"1 राजा 1:1",
			"1 राज 1:1",
			"1. राजाहरू 1:1",
			"1. राजा 1:1",
			"1. राज 1:1",
			"१ राजाहरू 1:1",
			"१ राजा 1:1",
			"१ राज 1:1",
			"१. राजाहरू 1:1",
			"१. राजा 1:1",
			"१. राज 1:1",
			"राजाहरूक पहिल पुस्तक 1:1",
			"1राजाहरू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (npi)", () => {
		assert.equal(p.parse("2 राजाहरू 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 राजा 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 राज 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. राजाहरू 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. राजा 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. राज 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("२ राजाहरू 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("२ राजा 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("२ राज 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("२. राजाहरू 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("२. राजा 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("२. राज 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("राजाहरूको दोस्रो पुस्तक 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (npi)", () => {
		const samples = [
			"2 राजाहरू 1:1",
			"2 राजा 1:1",
			"2 राज 1:1",
			"2. राजाहरू 1:1",
			"2. राजा 1:1",
			"2. राज 1:1",
			"२ राजाहरू 1:1",
			"२ राजा 1:1",
			"२ राज 1:1",
			"२. राजाहरू 1:1",
			"२. राजा 1:1",
			"२. राज 1:1",
			"राजाहरूको दोस्रो पुस्तक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (npi)", () => {
		assert.equal(p.parse("1 इतिहास 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 इति 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. इतिहास 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. इति 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("१ इतिहास 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("१ इति 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("१. इतिहास 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("१. इति 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("इतिहासको पहिलो पुस्तक 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (npi)", () => {
		const samples = [
			"1 इतिहास 1:1",
			"1 इति 1:1",
			"1. इतिहास 1:1",
			"1. इति 1:1",
			"१ इतिहास 1:1",
			"१ इति 1:1",
			"१. इतिहास 1:1",
			"१. इति 1:1",
			"इतिहासको पहिलो पुस्तक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (npi)", () => {
		assert.equal(p.parse("2 इतिहास 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 इति 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. इतिहास 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. इति 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("२ इतिहास 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("२ इति 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("२. इतिहास 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("२. इति 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("इतिहासको दोस्रो पुस्तक 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (npi)", () => {
		const samples = [
			"2 इतिहास 1:1",
			"2 इति 1:1",
			"2. इतिहास 1:1",
			"2. इति 1:1",
			"२ इतिहास 1:1",
			"२ इति 1:1",
			"२. इतिहास 1:1",
			"२. इति 1:1",
			"इतिहासको दोस्रो पुस्तक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (npi)", () => {
		assert.equal(p.parse("एज्राको पुस्तक 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("एज्रा 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (npi)", () => {
		const samples = [
			"एज्राको पुस्तक 1:1",
			"एज्रा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (npi)", () => {
		assert.equal(p.parse("नहेम्याहको पुस्तक 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("नहेम्‍याह 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("नहेम्याह 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("नहे 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (npi)", () => {
		const samples = [
			"नहेम्याहको पुस्तक 1:1",
			"नहेम्‍याह 1:1",
			"नहेम्याह 1:1",
			"नहे 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (npi)", () => {
		assert.equal(p.parse("एस्तरको पुस्तक 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("एस्‍तर 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("एस्तर 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("एस 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (npi)", () => {
		const samples = [
			"एस्तरको पुस्तक 1:1",
			"एस्‍तर 1:1",
			"एस्तर 1:1",
			"एस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (npi)", () => {
		assert.equal(p.parse("अय्यूबको पुस्तक 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("अय्‍यूब 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("अय्यूब 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("इयोब 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("अयू 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (npi)", () => {
		const samples = [
			"अय्यूबको पुस्तक 1:1",
			"अय्‍यूब 1:1",
			"अय्यूब 1:1",
			"इयोब 1:1",
			"अयू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (npi)", () => {
		assert.equal(p.parse("भजनसंग्रह 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("भजन 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("भज 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (npi)", () => {
		const samples = [
			"भजनसंग्रह 1:1",
			"भजन 1:1",
			"भज 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (npi)", () => {
		assert.equal(p.parse("हितोपदेशको पुस्तक 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("हितोपदेश 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("हितो 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (npi)", () => {
		const samples = [
			"हितोपदेशको पुस्तक 1:1",
			"हितोपदेश 1:1",
			"हितो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (npi)", () => {
		assert.equal(p.parse("उपदेशकको पुस्तक 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("उपदेशक 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("उप 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (npi)", () => {
		const samples = [
			"उपदेशकको पुस्तक 1:1",
			"उपदेशक 1:1",
			"उप 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (npi)", () => {
		assert.equal(p.parse("सुलेमानको श्रेष्ठगीत 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("श्रेष्‍ठगीत 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("श्रेष्ठगीत 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("श्रेष्‍ठ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (npi)", () => {
		const samples = [
			"सुलेमानको श्रेष्ठगीत 1:1",
			"श्रेष्‍ठगीत 1:1",
			"श्रेष्ठगीत 1:1",
			"श्रेष्‍ठ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (npi)", () => {
		assert.equal(p.parse("यर्मियाको पुस्तक 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("यर्मिया 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("यर 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (npi)", () => {
		const samples = [
			"यर्मियाको पुस्तक 1:1",
			"यर्मिया 1:1",
			"यर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (npi)", () => {
		assert.equal(p.parse("इजकिएलको पुस्तक 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("इजकिएल 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("इज 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (npi)", () => {
		const samples = [
			"इजकिएलको पुस्तक 1:1",
			"इजकिएल 1:1",
			"इज 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (npi)", () => {
		assert.equal(p.parse("दानियलको पुस्तक 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("दानिएल 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("दानियल 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("दानि 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("दान 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (npi)", () => {
		const samples = [
			"दानियलको पुस्तक 1:1",
			"दानिएल 1:1",
			"दानियल 1:1",
			"दानि 1:1",
			"दान 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (npi)", () => {
		assert.equal(p.parse("होशेको पुस्तक 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("होशे 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (npi)", () => {
		const samples = [
			"होशेको पुस्तक 1:1",
			"होशे 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (npi)", () => {
		assert.equal(p.parse("योएलको पुस्तक 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("योएल 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("योए 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (npi)", () => {
		const samples = [
			"योएलको पुस्तक 1:1",
			"योएल 1:1",
			"योए 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (npi)", () => {
		assert.equal(p.parse("आमोसको पुस्तक 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("आमोस 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("आमो 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (npi)", () => {
		const samples = [
			"आमोसको पुस्तक 1:1",
			"आमोस 1:1",
			"आमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (npi)", () => {
		assert.equal(p.parse("ओबदियाको पुस्तक 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ओबदिया 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ओब 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (npi)", () => {
		const samples = [
			"ओबदियाको पुस्तक 1:1",
			"ओबदिया 1:1",
			"ओब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (npi)", () => {
		assert.equal(p.parse("योनाको पुस्तक 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("योना 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (npi)", () => {
		const samples = [
			"योनाको पुस्तक 1:1",
			"योना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (npi)", () => {
		assert.equal(p.parse("मीकाको पुस्तक 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("मीका 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (npi)", () => {
		const samples = [
			"मीकाको पुस्तक 1:1",
			"मीका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (npi)", () => {
		assert.equal(p.parse("नहूमको पुस्तक 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("नहूम 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("नहू 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (npi)", () => {
		const samples = [
			"नहूमको पुस्तक 1:1",
			"नहूम 1:1",
			"नहू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (npi)", () => {
		assert.equal(p.parse("हबकूकको पुस्तक 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("हबकूक 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("हब 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (npi)", () => {
		const samples = [
			"हबकूकको पुस्तक 1:1",
			"हबकूक 1:1",
			"हब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (npi)", () => {
		assert.equal(p.parse("सपन्याहको पुस्तक 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("सपन्‍याह 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("सपन्याह 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("सप 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (npi)", () => {
		const samples = [
			"सपन्याहको पुस्तक 1:1",
			"सपन्‍याह 1:1",
			"सपन्याह 1:1",
			"सप 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (npi)", () => {
		assert.equal(p.parse("हाग्गैको पुस्तक 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("हाग्‍गै 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("हाग्गै 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("हाग 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (npi)", () => {
		const samples = [
			"हाग्गैको पुस्तक 1:1",
			"हाग्‍गै 1:1",
			"हाग्गै 1:1",
			"हाग 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (npi)", () => {
		assert.equal(p.parse("जकरियाको पुस्तक 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("जकरिया 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("जक 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (npi)", () => {
		const samples = [
			"जकरियाको पुस्तक 1:1",
			"जकरिया 1:1",
			"जक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (npi)", () => {
		assert.equal(p.parse("मलाकीको पुस्तक 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("मलाकी 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("मला 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (npi)", () => {
		const samples = [
			"मलाकीको पुस्तक 1:1",
			"मलाकी 1:1",
			"मला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (npi)", () => {
		assert.equal(p.parse("मत्तीको सुसमाचार 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("मत्ती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (npi)", () => {
		const samples = [
			"मत्तीको सुसमाचार 1:1",
			"मत्ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (npi)", () => {
		assert.equal(p.parse("मर्कूसको सुसमाचार 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्कूस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्कू 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्क 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (npi)", () => {
		const samples = [
			"मर्कूसको सुसमाचार 1:1",
			"मर्कूस 1:1",
			"मर्कू 1:1",
			"मर्क 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (npi)", () => {
		assert.equal(p.parse("लूकाको सुसमाचार 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूक 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (npi)", () => {
		const samples = [
			"लूकाको सुसमाचार 1:1",
			"लूका 1:1",
			"लूक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (npi)", () => {
		assert.equal(p.parse("यूहन्नाको पहिलो पत्र 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यूहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यूह 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यूहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यूह 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१ यूहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१ यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१ यूह 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. यूहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. यूह 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (npi)", () => {
		const samples = [
			"यूहन्नाको पहिलो पत्र 1:1",
			"1 यूहन्‍ना 1:1",
			"1 यूहन्ना 1:1",
			"1 यूह 1:1",
			"1. यूहन्‍ना 1:1",
			"1. यूहन्ना 1:1",
			"1. यूह 1:1",
			"१ यूहन्‍ना 1:1",
			"१ यूहन्ना 1:1",
			"१ यूह 1:1",
			"१. यूहन्‍ना 1:1",
			"१. यूहन्ना 1:1",
			"१. यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (npi)", () => {
		assert.equal(p.parse("यूहन्नाको दोस्रो पत्र 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यूहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यूह 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यूहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यूह 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२ यूहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२ यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२ यूह 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. यूहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. यूह 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (npi)", () => {
		const samples = [
			"यूहन्नाको दोस्रो पत्र 1:1",
			"2 यूहन्‍ना 1:1",
			"2 यूहन्ना 1:1",
			"2 यूह 1:1",
			"2. यूहन्‍ना 1:1",
			"2. यूहन्ना 1:1",
			"2. यूह 1:1",
			"२ यूहन्‍ना 1:1",
			"२ यूहन्ना 1:1",
			"२ यूह 1:1",
			"२. यूहन्‍ना 1:1",
			"२. यूहन्ना 1:1",
			"२. यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (npi)", () => {
		assert.equal(p.parse("यूहन्नाको तेस्रो पत्र 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 यूहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३ यूहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 यूहन्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 यूह 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३ यूह 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (npi)", () => {
		const samples = [
			"यूहन्नाको तेस्रो पत्र 1:1",
			"3 यूहन्‍ना 1:1",
			"३ यूहन्‍ना 1:1",
			"3 यूहन्ना 1:1",
			"3 यूह 1:1",
			"३ यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (npi)", () => {
		assert.equal(p.parse("यूहन्नाको सुसमाचार 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूहन्‍ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूहन्ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूह 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (npi)", () => {
		const samples = [
			"यूहन्नाको सुसमाचार 1:1",
			"यूहन्‍ना 1:1",
			"यूहन्ना 1:1",
			"यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (npi)", () => {
		assert.equal(p.parse("प्रेरितहरूका काम 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेरित 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रे 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (npi)", () => {
		const samples = [
			"प्रेरितहरूका काम 1:1",
			"प्रेरित 1:1",
			"प्रे 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (npi)", () => {
		assert.equal(p.parse("रोमीहरूलाई पावलको पत्र 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमी 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोम 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (npi)", () => {
		const samples = [
			"रोमीहरूलाई पावलको पत्र 1:1",
			"रोमी 1:1",
			"रोम 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (npi)", () => {
		assert.equal(p.parse("1 कोरिन्थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कोरि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कोर 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कोरिन्थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कोरि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कोर 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१ कोरिन्थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१ कोरि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१ कोर 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोरिन्थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोरि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोर 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("कोरिन्थीहरूलाई पावलको पहिलो पत्र 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (npi)", () => {
		const samples = [
			"1 कोरिन्थी 1:1",
			"1 कोरि 1:1",
			"1 कोर 1:1",
			"1. कोरिन्थी 1:1",
			"1. कोरि 1:1",
			"1. कोर 1:1",
			"१ कोरिन्थी 1:1",
			"१ कोरि 1:1",
			"१ कोर 1:1",
			"१. कोरिन्थी 1:1",
			"१. कोरि 1:1",
			"१. कोर 1:1",
			"कोरिन्थीहरूलाई पावलको पहिलो पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (npi)", () => {
		assert.equal(p.parse("2 कोरिन्थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कोरि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कोर 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कोरिन्थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कोरि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कोर 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२ कोरिन्थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२ कोरि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२ कोर 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोरिन्थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोरि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोर 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("कोरिन्थीहरूलाई पावलको दोस्रो पत्र 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (npi)", () => {
		const samples = [
			"2 कोरिन्थी 1:1",
			"2 कोरि 1:1",
			"2 कोर 1:1",
			"2. कोरिन्थी 1:1",
			"2. कोरि 1:1",
			"2. कोर 1:1",
			"२ कोरिन्थी 1:1",
			"२ कोरि 1:1",
			"२ कोर 1:1",
			"२. कोरिन्थी 1:1",
			"२. कोरि 1:1",
			"२. कोर 1:1",
			"कोरिन्थीहरूलाई पावलको दोस्रो पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (npi)", () => {
		assert.equal(p.parse("कलस्सीहरूलाई पावलको पत्र 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कलस्सी 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कल 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (npi)", () => {
		const samples = [
			"कलस्सीहरूलाई पावलको पत्र 1:1",
			"कलस्सी 1:1",
			"कल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (npi)", () => {
		assert.equal(p.parse("गलातीहरूलाई पावलको पत्र 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गलाती 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (npi)", () => {
		const samples = [
			"गलातीहरूलाई पावलको पत्र 1:1",
			"गलाती 1:1",
			"गला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (npi)", () => {
		assert.equal(p.parse("एफिसीहरूलाई पावलको पत्र 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("एफिसी 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("एफि 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (npi)", () => {
		const samples = [
			"एफिसीहरूलाई पावलको पत्र 1:1",
			"एफिसी 1:1",
			"एफि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (npi)", () => {
		assert.equal(p.parse("फिलिप्पीहरूलाई पावलको पत्र 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलिप्पी 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (npi)", () => {
		const samples = [
			"फिलिप्पीहरूलाई पावलको पत्र 1:1",
			"फिलिप्पी 1:1",
			"फिलि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (npi)", () => {
		assert.equal(p.parse("1 थिस्सलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थेसलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थेस 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्सलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थेसलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थेस 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१ थिस्सलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१ थेसलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१ थेस 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थिस्सलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेसलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थेस 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("थिस्सलोनिकीहरूलाई पावलको पहिलो पत्र 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (npi)", () => {
		const samples = [
			"1 थिस्सलोनिकी 1:1",
			"1 थेसलोनिकी 1:1",
			"1 थेस 1:1",
			"1. थिस्सलोनिकी 1:1",
			"1. थेसलोनिकी 1:1",
			"1. थेस 1:1",
			"१ थिस्सलोनिकी 1:1",
			"१ थेसलोनिकी 1:1",
			"१ थेस 1:1",
			"१. थिस्सलोनिकी 1:1",
			"१. थेसलोनिकी 1:1",
			"१. थेस 1:1",
			"थिस्सलोनिकीहरूलाई पावलको पहिलो पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (npi)", () => {
		assert.equal(p.parse("2 थिस्सलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थेसलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थेस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्सलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थेसलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थेस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२ थिस्सलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२ थेसलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२ थेस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थिस्सलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेसलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थेस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("थिस्सलोनिकीहरूलाई पावलको दोस्रो पत्र 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (npi)", () => {
		const samples = [
			"2 थिस्सलोनिकी 1:1",
			"2 थेसलोनिकी 1:1",
			"2 थेस 1:1",
			"2. थिस्सलोनिकी 1:1",
			"2. थेसलोनिकी 1:1",
			"2. थेस 1:1",
			"२ थिस्सलोनिकी 1:1",
			"२ थेसलोनिकी 1:1",
			"२ थेस 1:1",
			"२. थिस्सलोनिकी 1:1",
			"२. थेसलोनिकी 1:1",
			"२. थेस 1:1",
			"थिस्सलोनिकीहरूलाई पावलको दोस्रो पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (npi)", () => {
		assert.equal(p.parse("1 तिमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तिमो 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तिमो 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१ तिमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१ तिमो 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमो 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("तिमोथीलाईर् पावलको पहिलो पत्र 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (npi)", () => {
		const samples = [
			"1 तिमोथी 1:1",
			"1 तिमो 1:1",
			"1. तिमोथी 1:1",
			"1. तिमो 1:1",
			"१ तिमोथी 1:1",
			"१ तिमो 1:1",
			"१. तिमोथी 1:1",
			"१. तिमो 1:1",
			"तिमोथीलाईर् पावलको पहिलो पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (npi)", () => {
		assert.equal(p.parse("2 तिमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तिमो 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमो 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२ तिमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२ तिमो 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमो 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("तिमोथीलाई पावलको दोस्रो पत्र 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (npi)", () => {
		const samples = [
			"2 तिमोथी 1:1",
			"2 तिमो 1:1",
			"2. तिमोथी 1:1",
			"2. तिमो 1:1",
			"२ तिमोथी 1:1",
			"२ तिमो 1:1",
			"२. तिमोथी 1:1",
			"२. तिमो 1:1",
			"तिमोथीलाई पावलको दोस्रो पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (npi)", () => {
		assert.equal(p.parse("तीतसलाई पावलको पत्र 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीतस 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीत 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (npi)", () => {
		const samples = [
			"तीतसलाई पावलको पत्र 1:1",
			"तीतस 1:1",
			"तीत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (npi)", () => {
		assert.equal(p.parse("फिलेमोनलाई पावलको पत्र 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिले 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (npi)", () => {
		const samples = [
			"फिलेमोनलाई पावलको पत्र 1:1",
			"फिलेमोन 1:1",
			"फिले 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (npi)", () => {
		assert.equal(p.parse("हिब्रूहरूको निम्ति पत्र 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("हिब्रूहरू 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("हिब्रू 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("हिब 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (npi)", () => {
		const samples = [
			"हिब्रूहरूको निम्ति पत्र 1:1",
			"हिब्रूहरू 1:1",
			"हिब्रू 1:1",
			"हिब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (npi)", () => {
		assert.equal(p.parse("याकूबको पत्र 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकूब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकोब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याको 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याक 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (npi)", () => {
		const samples = [
			"याकूबको पत्र 1:1",
			"याकूब 1:1",
			"याकोब 1:1",
			"याको 1:1",
			"याक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (npi)", () => {
		assert.equal(p.parse("पत्रुसको पहिलो पत्र 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पत्रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पत्रु 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पत्र 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत्रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत्रु 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत्र 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१ पत्रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१ पत्रु 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१ पत्र 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत्रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत्रु 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत्र 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (npi)", () => {
		const samples = [
			"पत्रुसको पहिलो पत्र 1:1",
			"1 पत्रुस 1:1",
			"1 पत्रु 1:1",
			"1 पत्र 1:1",
			"1. पत्रुस 1:1",
			"1. पत्रु 1:1",
			"1. पत्र 1:1",
			"१ पत्रुस 1:1",
			"१ पत्रु 1:1",
			"१ पत्र 1:1",
			"१. पत्रुस 1:1",
			"१. पत्रु 1:1",
			"१. पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (npi)", () => {
		assert.equal(p.parse("पत्रुसको दोस्रो पत्र 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पत्रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पत्रु 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पत्र 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत्रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत्रु 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत्र 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२ पत्रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२ पत्रु 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२ पत्र 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत्रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत्रु 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत्र 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (npi)", () => {
		const samples = [
			"पत्रुसको दोस्रो पत्र 1:1",
			"2 पत्रुस 1:1",
			"2 पत्रु 1:1",
			"2 पत्र 1:1",
			"2. पत्रुस 1:1",
			"2. पत्रु 1:1",
			"2. पत्र 1:1",
			"२ पत्रुस 1:1",
			"२ पत्रु 1:1",
			"२ पत्र 1:1",
			"२. पत्रुस 1:1",
			"२. पत्रु 1:1",
			"२. पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (npi)", () => {
		assert.equal(p.parse("यहूदाको पत्र 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहूदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहू 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (npi)", () => {
		const samples = [
			"यहूदाको पत्र 1:1",
			"यहूदा 1:1",
			"यहू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (npi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (npi)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("यूहन्नाको पहिलो पत्र - यूहन्नाको तेस्रो पत्र").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("यूहन्नाको पहिलो पत्र – यूहन्नाको तेस्रो पत्र").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("यूहन्नाको पहिलो पत्र — यूहन्नाको तेस्रो पत्र").osis(), "1John.1-3John.1");
	});
});
