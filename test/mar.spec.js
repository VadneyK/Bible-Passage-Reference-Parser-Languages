import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mar.js";

describe("Localized book Gen (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (mar)", () => {
		assert.equal(p.parse("उत्पत्ती 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("उत्पत्ति 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("utpatti 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("उत्पति 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("उत्प. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (mar)", () => {
		const samples = [
			"उत्पत्ती 1:1",
			"उत्पत्ति 1:1",
			"utpatti 1:1",
			"उत्पति 1:1",
			"Gen 1:1",
			"उत्प. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mar)", () => {
		assert.equal(p.parse("प्रेषितांची कृत्ये 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेषितांचीं कृत्यें 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("prešitāṃcīṃ kr̥tyeṃ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेषितांची कृत्यें 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेषितांचीं कृत्ये 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेषि. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेषितांचे कार्य 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेषित 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mar)", () => {
		const samples = [
			"प्रेषितांची कृत्ये 1:1",
			"प्रेषितांचीं कृत्यें 1:1",
			"prešitāṃcīṃ kr̥tyeṃ 1:1",
			"प्रेषितांची कृत्यें 1:1",
			"प्रेषितांचीं कृत्ये 1:1",
			"Acts 1:1",
			"प्रेषि. 1:1",
			"प्रेषितांचे कार्य 1:1",
			"प्रेषित 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mar)", () => {
		assert.equal(p.parse("योहा. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("yohānāne lihilele ŝubʰavartamān 1:1").osis(), "John.1.1");
		assert.equal(p.parse("योहानाने लिहिलेले शुभवर्तमान 1:1").osis(), "John.1.1");
		assert.equal(p.parse("yohānāne 1:1").osis(), "John.1.1");
		assert.equal(p.parse("योहानाने 1:1").osis(), "John.1.1");
		assert.equal(p.parse("योहान 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mar)", () => {
		const samples = [
			"योहा. 1:1",
			"yohānāne lihilele ŝubʰavartamān 1:1",
			"योहानाने लिहिलेले शुभवर्तमान 1:1",
			"yohānāne 1:1",
			"योहानाने 1:1",
			"योहान 1:1",
			"John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (mar)", () => {
		assert.equal(p.parse("nirgam 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("निर्गम 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("निर्ग. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (mar)", () => {
		const samples = [
			"nirgam 1:1",
			"निर्गम 1:1",
			"Exod 1:1",
			"निर्ग. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (mar)", () => {
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (mar)", () => {
		const samples = [
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (mar)", () => {
		assert.equal(p.parse("lewīy 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("लेवीय 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("लेवी. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (mar)", () => {
		const samples = [
			"lewīy 1:1",
			"लेवीय 1:1",
			"Lev 1:1",
			"लेवी. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (mar)", () => {
		assert.equal(p.parse("gaṇanā 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("गणना 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("गण. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (mar)", () => {
		const samples = [
			"gaṇanā 1:1",
			"गणना 1:1",
			"Num 1:1",
			"गण. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (mar)", () => {
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (mar)", () => {
		const samples = [
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (mar)", () => {
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (mar)", () => {
		const samples = [
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (mar)", () => {
		assert.equal(p.parse("wilāpgīt 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("विलापगीत 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("विला. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (mar)", () => {
		const samples = [
			"wilāpgīt 1:1",
			"विलापगीत 1:1",
			"Lam 1:1",
			"विला. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (mar)", () => {
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (mar)", () => {
		const samples = [
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mar)", () => {
		assert.equal(p.parse("yohānālā ǳʰālele prakaṭīkaraṇ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("योहानाला झालेले प्रकटीकरण 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("prakaṭīkaraṇ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रकटीकरण 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रकटी 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रक. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mar)", () => {
		const samples = [
			"yohānālā ǳʰālele prakaṭīkaraṇ 1:1",
			"योहानाला झालेले प्रकटीकरण 1:1",
			"prakaṭīkaraṇ 1:1",
			"प्रकटीकरण 1:1",
			"Rev 1:1",
			"प्रकटी 1:1",
			"प्रक. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (mar)", () => {
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (mar)", () => {
		const samples = [
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (mar)", () => {
		assert.equal(p.parse("anuwād 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("अनुवाद 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("अनु. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (mar)", () => {
		const samples = [
			"anuwād 1:1",
			"अनुवाद 1:1",
			"Deut 1:1",
			"अनु. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (mar)", () => {
		assert.equal(p.parse("yahoŝawā 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("यहोशवा 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("यहो. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("यहोशुआ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (mar)", () => {
		const samples = [
			"yahoŝawā 1:1",
			"यहोशवा 1:1",
			"Josh 1:1",
			"यहो. 1:1",
			"यहोशुआ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (mar)", () => {
		assert.equal(p.parse("शास्ते 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ŝāste 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (mar)", () => {
		const samples = [
			"शास्ते 1:1",
			"ŝāste 1:1",
			"Judg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (mar)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("rūtʰ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("रूथ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (mar)", () => {
		const samples = [
			"Ruth 1:1",
			"rūtʰ 1:1",
			"रूथ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (mar)", () => {
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (mar)", () => {
		const samples = [
			"1Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (mar)", () => {
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (mar)", () => {
		const samples = [
			"2Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (mar)", () => {
		assert.equal(p.parse("yaŝayā 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("यशया 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("यशाय 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("यश. 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("यशायाह 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (mar)", () => {
		const samples = [
			"yaŝayā 1:1",
			"यशया 1:1",
			"यशाय 1:1",
			"Isa 1:1",
			"यश. 1:1",
			"यशायाह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (mar)", () => {
		assert.equal(p.parse("दुसरे शमुवेल 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ŝamuwel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 शमुवेल 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("२ शमुवेल 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 शमु. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (mar)", () => {
		const samples = [
			"दुसरे शमुवेल 1:1",
			"2 ŝamuwel 1:1",
			"2 शमुवेल 1:1",
			"2Sam 1:1",
			"२ शमुवेल 1:1",
			"2 शमु. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (mar)", () => {
		assert.equal(p.parse("पहिले शमुवेल 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ŝamuwel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 शमुवेल 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("१ शमुवेल 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 शमु. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (mar)", () => {
		const samples = [
			"पहिले शमुवेल 1:1",
			"1 ŝamuwel 1:1",
			"1 शमुवेल 1:1",
			"1Sam 1:1",
			"१ शमुवेल 1:1",
			"1 शमु. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (mar)", () => {
		assert.equal(p.parse("दुसरे राजे 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 rāǳe 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 राजे 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("२ राजे 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (mar)", () => {
		const samples = [
			"दुसरे राजे 1:1",
			"2 rāǳe 1:1",
			"2 राजे 1:1",
			"2Kgs 1:1",
			"२ राजे 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (mar)", () => {
		assert.equal(p.parse("पहिले राजे 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 rāǳe 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 राजे 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("१ राजे 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (mar)", () => {
		const samples = [
			"पहिले राजे 1:1",
			"1 rāǳe 1:1",
			"1 राजे 1:1",
			"1Kgs 1:1",
			"१ राजे 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (mar)", () => {
		assert.equal(p.parse("दुसरे इतिहास 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 itihās 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 इतिहास 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("२ इतिहास 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 इति. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (mar)", () => {
		const samples = [
			"दुसरे इतिहास 1:1",
			"2 itihās 1:1",
			"2 इतिहास 1:1",
			"2Chr 1:1",
			"२ इतिहास 1:1",
			"2 इति. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (mar)", () => {
		assert.equal(p.parse("पहिले इतिहास 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 itihās 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 इतिहास 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("१ इतिहास 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 इति. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (mar)", () => {
		const samples = [
			"पहिले इतिहास 1:1",
			"1 itihās 1:1",
			"1 इतिहास 1:1",
			"1Chr 1:1",
			"१ इतिहास 1:1",
			"1 इति. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (mar)", () => {
		assert.equal(p.parse("edzrā 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("एज्रा 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("eǳrā 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (mar)", () => {
		const samples = [
			"edzrā 1:1",
			"एज्रा 1:1",
			"Ezra 1:1",
			"eǳrā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (mar)", () => {
		assert.equal(p.parse("nahemyā 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("नहेम्या 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("नहे. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (mar)", () => {
		const samples = [
			"nahemyā 1:1",
			"नहेम्या 1:1",
			"Neh 1:1",
			"नहे. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (mar)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (mar)", () => {
		const samples = [
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (mar)", () => {
		assert.equal(p.parse("एस्तेर 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("एस्ते. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (mar)", () => {
		const samples = [
			"एस्तेर 1:1",
			"ester 1:1",
			"Esth 1:1",
			"एस्ते. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (mar)", () => {
		assert.equal(p.parse("īyob 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("इयोब 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ईयोब 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ईयो. 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("इय्योब 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (mar)", () => {
		const samples = [
			"īyob 1:1",
			"इयोब 1:1",
			"ईयोब 1:1",
			"Job 1:1",
			"ईयो. 1:1",
			"इय्योब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (mar)", () => {
		assert.equal(p.parse("स्त्रोत्रसंहिता 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("stotrasaṃhitā 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("स्तोत्रसंहिता 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("स्तोत्र 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (mar)", () => {
		const samples = [
			"स्त्रोत्रसंहिता 1:1",
			"stotrasaṃhitā 1:1",
			"स्तोत्रसंहिता 1:1",
			"स्तोत्र 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (mar)", () => {
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (mar)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (mar)", () => {
		assert.equal(p.parse("नीतिसूत्रें 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("नीतिसूत्रे 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("nītisūtre 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("नीति. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (mar)", () => {
		const samples = [
			"नीतिसूत्रें 1:1",
			"नीतिसूत्रे 1:1",
			"nītisūtre 1:1",
			"Prov 1:1",
			"नीति. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (mar)", () => {
		assert.equal(p.parse("upadeŝak 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("उपदेशक 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("उप. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (mar)", () => {
		const samples = [
			"upadeŝak 1:1",
			"उपदेशक 1:1",
			"Eccl 1:1",
			"उप. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (mar)", () => {
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (mar)", () => {
		const samples = [
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (mar)", () => {
		assert.equal(p.parse("gītratna 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("गीतरत्न 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("गीत. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (mar)", () => {
		const samples = [
			"gītratna 1:1",
			"गीतरत्न 1:1",
			"Song 1:1",
			"गीत. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (mar)", () => {
		assert.equal(p.parse("yirmayā 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("यिर्मया 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("यिर्म. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("यिर्मयाह 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (mar)", () => {
		const samples = [
			"yirmayā 1:1",
			"यिर्मया 1:1",
			"Jer 1:1",
			"यिर्म. 1:1",
			"यिर्मयाह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (mar)", () => {
		assert.equal(p.parse("yahedzkel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("yaheǳkel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("यहेज्केल 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("यहे. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (mar)", () => {
		const samples = [
			"yahedzkel 1:1",
			"yaheǳkel 1:1",
			"यहेज्केल 1:1",
			"Ezek 1:1",
			"यहे. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (mar)", () => {
		assert.equal(p.parse("दानीएल्र 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("dānīel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("दानीएल 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("दानि. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (mar)", () => {
		const samples = [
			"दानीएल्र 1:1",
			"dānīel 1:1",
			"दानीएल 1:1",
			"Dan 1:1",
			"दानि. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (mar)", () => {
		assert.equal(p.parse("hoŝey 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("होशेय 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("होशे. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (mar)", () => {
		const samples = [
			"hoŝey 1:1",
			"होशेय 1:1",
			"Hos 1:1",
			"होशे. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (mar)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("yoel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("योएल 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("योए. 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (mar)", () => {
		const samples = [
			"Joel 1:1",
			"yoel 1:1",
			"योएल 1:1",
			"योए. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (mar)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("āmos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("अमोस 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("आमोस 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("आमो. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (mar)", () => {
		const samples = [
			"Amos 1:1",
			"āmos 1:1",
			"अमोस 1:1",
			"आमोस 1:1",
			"आमो. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (mar)", () => {
		assert.equal(p.parse("obadʰā 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ओबद्या 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ओबधा 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ओब. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ओबद्याह 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (mar)", () => {
		const samples = [
			"obadʰā 1:1",
			"ओबद्या 1:1",
			"Obad 1:1",
			"ओबधा 1:1",
			"ओब. 1:1",
			"ओबद्याह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (mar)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("yonā 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("योना 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (mar)", () => {
		const samples = [
			"Jonah 1:1",
			"yonā 1:1",
			"योना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (mar)", () => {
		assert.equal(p.parse("mīkʰā 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("मीखा 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("मीखाह 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (mar)", () => {
		const samples = [
			"mīkʰā 1:1",
			"मीखा 1:1",
			"Mic 1:1",
			"मीखाह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (mar)", () => {
		assert.equal(p.parse("nahūm 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("नहूम 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("नहू. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (mar)", () => {
		const samples = [
			"nahūm 1:1",
			"नहूम 1:1",
			"Nah 1:1",
			"नहू. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (mar)", () => {
		assert.equal(p.parse("habakkūk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("हबक्कूक 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("हबक्कू 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("हब. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (mar)", () => {
		const samples = [
			"habakkūk 1:1",
			"हबक्कूक 1:1",
			"हबक्कू 1:1",
			"Hab 1:1",
			"हब. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (mar)", () => {
		assert.equal(p.parse("sapʰanyā 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("सफन्या 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("सफ. 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("सफन्याह 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (mar)", () => {
		const samples = [
			"sapʰanyā 1:1",
			"सफन्या 1:1",
			"Zeph 1:1",
			"सफ. 1:1",
			"सफन्याह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (mar)", () => {
		assert.equal(p.parse("hāggay 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("हाग्गय 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("हाग्ग. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (mar)", () => {
		const samples = [
			"hāggay 1:1",
			"हाग्गय 1:1",
			"Hag 1:1",
			"हाग्ग. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (mar)", () => {
		assert.equal(p.parse("jakʰaryā 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("जखर्या 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("जखऱ्या 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("जखर्‍या 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("जख. 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("जखर्‍याह 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (mar)", () => {
		const samples = [
			"jakʰaryā 1:1",
			"जखर्या 1:1",
			"जखऱ्या 1:1",
			"Zech 1:1",
			"जखर्‍या 1:1",
			"जख. 1:1",
			"जखर्‍याह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (mar)", () => {
		assert.equal(p.parse("malākʰī 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("मलाखी 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("मला. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (mar)", () => {
		const samples = [
			"malākʰī 1:1",
			"मलाखी 1:1",
			"Mal 1:1",
			"मला. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mar)", () => {
		assert.equal(p.parse("mattayāne lihilele ŝubʰavartamān 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("मत्तयाने लिहिलेले शुभवर्तमान 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("mattayāne 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("मत्तयाने 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("मत्तय 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("मत्त. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mar)", () => {
		const samples = [
			"mattayāne lihilele ŝubʰavartamān 1:1",
			"मत्तयाने लिहिलेले शुभवर्तमान 1:1",
			"mattayāne 1:1",
			"मत्तयाने 1:1",
			"मत्तय 1:1",
			"Matt 1:1",
			"मत्त. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mar)", () => {
		assert.equal(p.parse("mārkāne lihilele ŝubʰavartamān 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मार्काने लिहिलेले शुभवर्तमान 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मार्काने 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("mārkāne 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मार्क 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mar)", () => {
		const samples = [
			"mārkāne lihilele ŝubʰavartamān 1:1",
			"मार्काने लिहिलेले शुभवर्तमान 1:1",
			"मार्काने 1:1",
			"mārkāne 1:1",
			"मार्क 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mar)", () => {
		assert.equal(p.parse("lūkāne lihilele ŝubʰavartamān 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूकाने लिहिलेले शुभवर्तमान 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("lūkāne 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूकाने 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("लूक 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mar)", () => {
		const samples = [
			"lūkāne lihilele ŝubʰavartamān 1:1",
			"लूकाने लिहिलेले शुभवर्तमान 1:1",
			"lūkāne 1:1",
			"लूकाने 1:1",
			"Luke 1:1",
			"लूका 1:1",
			"लूक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mar)", () => {
		assert.equal(p.parse("yohānāceṃ pahile patra 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("योहानाचें पहिले पत्र 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 yohānāceṃ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 योहानाच 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 योहान 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 योहा. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mar)", () => {
		const samples = [
			"yohānāceṃ pahile patra 1:1",
			"योहानाचें पहिले पत्र 1:1",
			"1 yohānāceṃ 1:1",
			"1 योहानाच 1:1",
			"1 योहान 1:1",
			"1John 1:1",
			"1 योहा. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mar)", () => {
		assert.equal(p.parse("yohānāceṃ dusre patra 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("योहानाचें दुसरे पत्र 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 yohānāceṃ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 योहानाच 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 योहान 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 योहा. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mar)", () => {
		const samples = [
			"yohānāceṃ dusre patra 1:1",
			"योहानाचें दुसरे पत्र 1:1",
			"2 yohānāceṃ 1:1",
			"2 योहानाच 1:1",
			"2 योहान 1:1",
			"2John 1:1",
			"2 योहा. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mar)", () => {
		assert.equal(p.parse("yohānāceṃ tisre patra 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("योहानाचें तिसरे पत्र 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 yohānāceṃ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 योहानाच 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 योहान 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 योहा. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mar)", () => {
		const samples = [
			"yohānāceṃ tisre patra 1:1",
			"योहानाचें तिसरे पत्र 1:1",
			"3 yohānāceṃ 1:1",
			"3 योहानाच 1:1",
			"3 योहान 1:1",
			"3John 1:1",
			"3 योहा. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mar)", () => {
		assert.equal(p.parse("पौलाचे रोमकरांस पत्र 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("romkarāṃs patra 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमकरांस पत्र 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("romkarāṃs 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमकंरास 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमकरांस 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोम. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमकरांना 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mar)", () => {
		const samples = [
			"पौलाचे रोमकरांस पत्र 1:1",
			"romkarāṃs patra 1:1",
			"रोमकरांस पत्र 1:1",
			"romkarāṃs 1:1",
			"रोमकंरास 1:1",
			"रोमकरांस 1:1",
			"Rom 1:1",
			"रोम. 1:1",
			"रोमकरांना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mar)", () => {
		assert.equal(p.parse("पौलाचे करिंथकरांस दूसरे पत्र 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("kariṃtʰkarāṃs dusre patra 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("करिंथकरांस दुसरे पत्र 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 kariṃtʰkarāṃs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 करिंथकरांस 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२ करिंथ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 करिं. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 करिंथ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mar)", () => {
		const samples = [
			"पौलाचे करिंथकरांस दूसरे पत्र 1:1",
			"kariṃtʰkarāṃs dusre patra 1:1",
			"करिंथकरांस दुसरे पत्र 1:1",
			"2 kariṃtʰkarāṃs 1:1",
			"2 करिंथकरांस 1:1",
			"2Cor 1:1",
			"२ करिंथ 1:1",
			"2 करिं. 1:1",
			"2 करिंथ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mar)", () => {
		assert.equal(p.parse("पौलाचे करिंथकरांस पहिले पत्र 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("kariṃtʰkarāṃs pahile patra 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("करिंथकरांस पहिले पत्र 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 kariṃtʰkarāṃs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 करिंथकरांस 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१ करिंथ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 करिं. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 करिंथ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mar)", () => {
		const samples = [
			"पौलाचे करिंथकरांस पहिले पत्र 1:1",
			"kariṃtʰkarāṃs pahile patra 1:1",
			"करिंथकरांस पहिले पत्र 1:1",
			"1 kariṃtʰkarāṃs 1:1",
			"1 करिंथकरांस 1:1",
			"1Cor 1:1",
			"१ करिंथ 1:1",
			"1 करिं. 1:1",
			"1 करिंथ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mar)", () => {
		assert.equal(p.parse("पौलाचे गलतीकरांस पत्र 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("galatīkarāṃs patra 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गलतीकरांस पत्र 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("galatīkarāṃs 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गलतीकरांस 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गल. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गलतीकरांना 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गलातीकरांस 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mar)", () => {
		const samples = [
			"पौलाचे गलतीकरांस पत्र 1:1",
			"galatīkarāṃs patra 1:1",
			"गलतीकरांस पत्र 1:1",
			"galatīkarāṃs 1:1",
			"गलतीकरांस 1:1",
			"Gal 1:1",
			"गल. 1:1",
			"गलतीकरांना 1:1",
			"गलातीकरांस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mar)", () => {
		assert.equal(p.parse("पौलाचे इफिसकरांस पत्र 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ipʰiskarāṃs patra 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफिसकरांस पत्र 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ipʰiskarāṃs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफिसकरांस 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफि. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफिसकरांना 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mar)", () => {
		const samples = [
			"पौलाचे इफिसकरांस पत्र 1:1",
			"ipʰiskarāṃs patra 1:1",
			"इफिसकरांस पत्र 1:1",
			"ipʰiskarāṃs 1:1",
			"इफिसकरांस 1:1",
			"Eph 1:1",
			"इफि. 1:1",
			"इफिसकरांना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mar)", () => {
		assert.equal(p.parse("पौलाचे फिलिप्पैकरांस पत्र 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("pʰilippaikarāṃs patra 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलिप्पैकरांस पत्र 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("pʰilippaikarāṃs 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलिप्पैकरांस 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलिप्पैकरांना 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mar)", () => {
		const samples = [
			"पौलाचे फिलिप्पैकरांस पत्र 1:1",
			"pʰilippaikarāṃs patra 1:1",
			"फिलिप्पैकरांस पत्र 1:1",
			"pʰilippaikarāṃs 1:1",
			"फिलिप्पैकरांस 1:1",
			"Phil 1:1",
			"फिलि. 1:1",
			"फिलिप्पैकरांना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mar)", () => {
		assert.equal(p.parse("पौलाचे कलस्सैकरांस पत्र 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("kalassaikarāṃs patra 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कलस्सैकरांस पत्र 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("kalassaikarāṃs 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कलस्सैकरांस 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कलसैकरांस 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कलस्सै 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कल. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कलस्सैकरांना 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mar)", () => {
		const samples = [
			"पौलाचे कलस्सैकरांस पत्र 1:1",
			"kalassaikarāṃs patra 1:1",
			"कलस्सैकरांस पत्र 1:1",
			"kalassaikarāṃs 1:1",
			"कलस्सैकरांस 1:1",
			"कलसैकरांस 1:1",
			"Col 1:1",
			"कलस्सै 1:1",
			"कल. 1:1",
			"कलस्सैकरांना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mar)", () => {
		assert.equal(p.parse("पौलाचे थेस्सलनीकाकरांस दुसरे पत्र 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("tʰessalanīkākarāṃs dusre patra 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("थेस्सलनीकाकरांस दुसरे पत्र 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 tʰessalanīkākarāṃs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थेस्सलनीकाकरांस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थेस्सल 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थेस्स. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mar)", () => {
		const samples = [
			"पौलाचे थेस्सलनीकाकरांस दुसरे पत्र 1:1",
			"tʰessalanīkākarāṃs dusre patra 1:1",
			"थेस्सलनीकाकरांस दुसरे पत्र 1:1",
			"2 tʰessalanīkākarāṃs 1:1",
			"2 थेस्सलनीकाकरांस 1:1",
			"2Thess 1:1",
			"2 थेस्सल 1:1",
			"2 थेस्स. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mar)", () => {
		assert.equal(p.parse("पौलाचे थेस्सलनीकाकरांस पहिले पत्र 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("tʰessalanīkākarāṃs pahile patra 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("थेस्सलनीकाकरांस पहिले पत्र 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 tʰessalanīkākarāṃs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थेस्सलनीकाकरांस 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थेस्सल 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थेस्स. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mar)", () => {
		const samples = [
			"पौलाचे थेस्सलनीकाकरांस पहिले पत्र 1:1",
			"tʰessalanīkākarāṃs pahile patra 1:1",
			"थेस्सलनीकाकरांस पहिले पत्र 1:1",
			"1 tʰessalanīkākarāṃs 1:1",
			"1 थेस्सलनीकाकरांस 1:1",
			"1Thess 1:1",
			"1 थेस्सल 1:1",
			"1 थेस्स. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mar)", () => {
		assert.equal(p.parse("पौलाचे तीमथ्थाला दुसरे पत्र 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("tīmatʰtʰālā dusre patra 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("तीमथ्थाला दुसरे पत्र 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 tīmatʰtʰālā 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तीमथ्थाला 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तीमथ्य 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तीम. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mar)", () => {
		const samples = [
			"पौलाचे तीमथ्थाला दुसरे पत्र 1:1",
			"tīmatʰtʰālā dusre patra 1:1",
			"तीमथ्थाला दुसरे पत्र 1:1",
			"2 tīmatʰtʰālā 1:1",
			"2 तीमथ्थाला 1:1",
			"2Tim 1:1",
			"2 तीमथ्य 1:1",
			"2 तीम. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mar)", () => {
		assert.equal(p.parse("पौलाचे तीमथ्याला पहिले पत्र 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("tīmatʰtʰālā pahile patra 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("तीमथ्थाला पहिले पत्र 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 tīmatʰtʰālā 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तीमथ्थाला 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तीमथ्याला 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तीमथ्य 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तीम. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mar)", () => {
		const samples = [
			"पौलाचे तीमथ्याला पहिले पत्र 1:1",
			"tīmatʰtʰālā pahile patra 1:1",
			"तीमथ्थाला पहिले पत्र 1:1",
			"1 tīmatʰtʰālā 1:1",
			"1 तीमथ्थाला 1:1",
			"1 तीमथ्याला 1:1",
			"1Tim 1:1",
			"1 तीमथ्य 1:1",
			"1 तीम. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mar)", () => {
		assert.equal(p.parse("पौलाचे तीताला पत्र 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("tītālā patra 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीताला पत्र 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("tītālā 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीताला 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीत 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीत. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीता 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mar)", () => {
		const samples = [
			"पौलाचे तीताला पत्र 1:1",
			"tītālā patra 1:1",
			"तीताला पत्र 1:1",
			"tītālā 1:1",
			"तीताला 1:1",
			"Titus 1:1",
			"तीत 1:1",
			"तीत. 1:1",
			"तीता 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mar)", () => {
		assert.equal(p.parse("पौलाचे फिलेमोनाला पत्र 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("pʰilemonālā patra 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिलेमोनाला पत्र 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("pʰilemonālā 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिलेमोनाला 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिलेमोना 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिले. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mar)", () => {
		const samples = [
			"पौलाचे फिलेमोनाला पत्र 1:1",
			"pʰilemonālā patra 1:1",
			"फिलेमोनाला पत्र 1:1",
			"pʰilemonālā 1:1",
			"फिलेमोनाला 1:1",
			"फिलेमोना 1:1",
			"Phlm 1:1",
			"फिले. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mar)", () => {
		assert.equal(p.parse("ibrī lokāṃs patra 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इब्री लोकांस पत्र 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इब्री लोकांस 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ibrī lokāṃs 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इब्री 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mar)", () => {
		const samples = [
			"ibrī lokāṃs patra 1:1",
			"इब्री लोकांस पत्र 1:1",
			"इब्री लोकांस 1:1",
			"ibrī lokāṃs 1:1",
			"इब्री 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mar)", () => {
		assert.equal(p.parse("yākobāceṃ patra 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकोबाचें पत्र 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("yākobāceṃ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकोबाचें 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकोब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याको. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mar)", () => {
		const samples = [
			"yākobāceṃ patra 1:1",
			"याकोबाचें पत्र 1:1",
			"yākobāceṃ 1:1",
			"याकोबाचें 1:1",
			"याकोब 1:1",
			"Jas 1:1",
			"याको. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mar)", () => {
		assert.equal(p.parse("petrāceṃ dusre patra 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("पेत्राचें दुसरे पत्र 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("पौलाचें दुसरे पत्र 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पेत्राचें 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 petrāceṃ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पेत्र 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mar)", () => {
		const samples = [
			"petrāceṃ dusre patra 1:1",
			"पेत्राचें दुसरे पत्र 1:1",
			"पौलाचें दुसरे पत्र 1:1",
			"2 पेत्राचें 1:1",
			"2 petrāceṃ 1:1",
			"2 पेत्र 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mar)", () => {
		assert.equal(p.parse("petrāceṃ pahile patra 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("पेत्राचें पहिले पत्र 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("पेत्राचे पहिले पत्र 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पेत्राचें 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 petrāceṃ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पेत्र 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mar)", () => {
		const samples = [
			"petrāceṃ pahile patra 1:1",
			"पेत्राचें पहिले पत्र 1:1",
			"पेत्राचे पहिले पत्र 1:1",
			"1 पेत्राचें 1:1",
			"1 petrāceṃ 1:1",
			"1 पेत्र 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mar)", () => {
		assert.equal(p.parse("yahūdāceṃ patra 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहूदाचें पत्र 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("yahūdāceṃ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहूदाचें 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहूदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहू. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mar)", () => {
		const samples = [
			"yahūdāceṃ patra 1:1",
			"यहूदाचें पत्र 1:1",
			"yahūdāceṃ 1:1",
			"यहूदाचें 1:1",
			"यहूदा 1:1",
			"Jude 1:1",
			"यहू. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (mar)", () => {
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (mar)", () => {
		const samples = [
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (mar)", () => {
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (mar)", () => {
		const samples = [
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (mar)", () => {
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (mar)", () => {
		const samples = [
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (mar)", () => {
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (mar)", () => {
		const samples = [
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (mar)", () => {
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (mar)", () => {
		const samples = [
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (mar)", () => {
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (mar)", () => {
		const samples = [
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (mar)", () => {
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (mar)", () => {
		const samples = [
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (mar)", () => {
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (mar)", () => {
		const samples = [
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (mar)", () => {
		assert.equal(p.parse("Titus 1:1 to 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1to2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 to 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (mar)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 chapter 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (mar)", () => {
		assert.equal(p.parse("Exod 1:1 verse 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm verse 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (mar)", () => {
		assert.equal(p.parse("Exod 1:1 and 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 and 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (mar)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (mar)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (mar)", () => {
		assert.deepEqual(p.parse("Lev 1 (ERV)").osis_and_translations(), [["Lev.1","ERV"]]);
	});
});
describe("Parser helper should handle book ranges (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mar)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("yohānāceṃ pahile patra to yohānāceṃ tisre patra").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (mar)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (mar)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
