import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/hyw.js";

describe("Localized book Gen (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (hyw)", () => {
		assert.equal(p.parse("Ծննդոց 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ծննդ. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (hyw)", () => {
		const samples = [
			"Ծննդոց 1:1",
			"Ծննդ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (hyw)", () => {
		assert.equal(p.parse("Ելից 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (hyw)", () => {
		const samples = [
			"Ելից 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (hyw)", () => {
		assert.equal(p.parse("Ղեւտացւոց 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Ղեւտ. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (hyw)", () => {
		const samples = [
			"Ղեւտացւոց 1:1",
			"Ղեւտ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (hyw)", () => {
		assert.equal(p.parse("Թուոց 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (hyw)", () => {
		const samples = [
			"Թուոց 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (hyw)", () => {
		assert.equal(p.parse("Ողբք Երեմեայ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (hyw)", () => {
		const samples = [
			"Ողբք Երեմեայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (hyw)", () => {
		assert.equal(p.parse("Յայտնութիւն Յովհաննու 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Յայտ. Յովհ. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Յայտ․ Յովհ․ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Յայտնութիւն 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Յյտ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (hyw)", () => {
		const samples = [
			"Յայտնութիւն Յովհաննու 1:1",
			"Յայտ. Յովհ. 1:1",
			"Յայտ․ Յովհ․ 1:1",
			"Յայտնութիւն 1:1",
			"Յյտ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (hyw)", () => {
		assert.equal(p.parse("Բ. Օրինաց 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Բ. Օր. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (hyw)", () => {
		const samples = [
			"Բ. Օրինաց 1:1",
			"Բ. Օր. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (hyw)", () => {
		assert.equal(p.parse("Յեսուայ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Յես. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (hyw)", () => {
		const samples = [
			"Յեսուայ 1:1",
			"Յես. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (hyw)", () => {
		assert.equal(p.parse("Դատաւորաց 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Դատ. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (hyw)", () => {
		const samples = [
			"Դատաւորաց 1:1",
			"Դատ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (hyw)", () => {
		assert.equal(p.parse("Հռութ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (hyw)", () => {
		const samples = [
			"Հռութ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (hyw)", () => {
		assert.equal(p.parse("Եսայեայ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Եսայ. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (hyw)", () => {
		const samples = [
			"Եսայեայ 1:1",
			"Եսայ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (hyw)", () => {
		assert.equal(p.parse("Գ. Թագաւորաց 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Գ. Թագ. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (hyw)", () => {
		const samples = [
			"Գ. Թագաւորաց 1:1",
			"Գ. Թագ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (hyw)", () => {
		assert.equal(p.parse("Դ. Թագաւորաց 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Դ. Թագ. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (hyw)", () => {
		const samples = [
			"Դ. Թագաւորաց 1:1",
			"Դ. Թագ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (hyw)", () => {
		assert.equal(p.parse("Ա. Թագաւորաց 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Ա. Թագ. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Առաջին Թագաւորաց 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Առաջին Թագ. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Առաջին. Թագաւորաց 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Առաջին. Թագ. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Ա․ Թագաւորաց 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Ա․ Թագ. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Ա․. Թագաւորաց 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Ա․. Թագ. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (hyw)", () => {
		const samples = [
			"Ա. Թագաւորաց 1:1",
			"Ա. Թագ. 1:1",
			"Առաջին Թագաւորաց 1:1",
			"Առաջին Թագ. 1:1",
			"Առաջին. Թագաւորաց 1:1",
			"Առաջին. Թագ. 1:1",
			"Ա․ Թագաւորաց 1:1",
			"Ա․ Թագ. 1:1",
			"Ա․. Թագաւորաց 1:1",
			"Ա․. Թագ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (hyw)", () => {
		assert.equal(p.parse("Բ. Թագաւորաց 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Բ. Թագ. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Բ․ Թագաւորաց 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Բ․ Թագ. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Բ․. Թագաւորաց 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Բ․. Թագ. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Երկրորդ Թագաւորաց 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Երկրորդ Թագ. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Երկրորդ. Թագաւորաց 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Երկրորդ. Թագ. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (hyw)", () => {
		const samples = [
			"Բ. Թագաւորաց 1:1",
			"Բ. Թագ. 1:1",
			"Բ․ Թագաւորաց 1:1",
			"Բ․ Թագ. 1:1",
			"Բ․. Թագաւորաց 1:1",
			"Բ․. Թագ. 1:1",
			"Երկրորդ Թագաւորաց 1:1",
			"Երկրորդ Թագ. 1:1",
			"Երկրորդ. Թագաւորաց 1:1",
			"Երկրորդ. Թագ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (hyw)", () => {
		assert.equal(p.parse("Ա. Մնացորդաց 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Ա. Մնաց. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Առաջին Մնացորդաց 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Առաջին Մնաց. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Առաջին. Մնացորդաց 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Առաջին. Մնաց. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Ա․ Մնացորդաց 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Ա․ Մնաց. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Ա․. Մնացորդաց 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Ա․. Մնաց. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (hyw)", () => {
		const samples = [
			"Ա. Մնացորդաց 1:1",
			"Ա. Մնաց. 1:1",
			"Առաջին Մնացորդաց 1:1",
			"Առաջին Մնաց. 1:1",
			"Առաջին. Մնացորդաց 1:1",
			"Առաջին. Մնաց. 1:1",
			"Ա․ Մնացորդաց 1:1",
			"Ա․ Մնաց. 1:1",
			"Ա․. Մնացորդաց 1:1",
			"Ա․. Մնաց. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (hyw)", () => {
		assert.equal(p.parse("Բ. Մնացորդաց 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Բ. Մնաց. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Բ․ Մնացորդաց 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Բ․ Մնաց. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Բ․. Մնացորդաց 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Բ․. Մնաց. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Երկրորդ Մնացորդաց 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Երկրորդ Մնաց. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Երկրորդ. Մնացորդաց 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Երկրորդ. Մնաց. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (hyw)", () => {
		const samples = [
			"Բ. Մնացորդաց 1:1",
			"Բ. Մնաց. 1:1",
			"Բ․ Մնացորդաց 1:1",
			"Բ․ Մնաց. 1:1",
			"Բ․. Մնացորդաց 1:1",
			"Բ․. Մնաց. 1:1",
			"Երկրորդ Մնացորդաց 1:1",
			"Երկրորդ Մնաց. 1:1",
			"Երկրորդ. Մնացորդաց 1:1",
			"Երկրորդ. Մնաց. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (hyw)", () => {
		assert.equal(p.parse("Եզրաս 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (hyw)", () => {
		const samples = [
			"Եզրաս 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (hyw)", () => {
		assert.equal(p.parse("Նէեմեայ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Նէեմ. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (hyw)", () => {
		const samples = [
			"Նէեմեայ 1:1",
			"Նէեմ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (hyw)", () => {
		assert.equal(p.parse("Եսթեր 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (hyw)", () => {
		const samples = [
			"Եսթեր 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (hyw)", () => {
		assert.equal(p.parse("Յոբայ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (hyw)", () => {
		const samples = [
			"Յոբայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (hyw)", () => {
		assert.equal(p.parse("Սաղմոս 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Սաղմ. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (hyw)", () => {
		const samples = [
			"Սաղմոս 1:1",
			"Սաղմ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (hyw)", () => {
		assert.equal(p.parse("Առակաց 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (hyw)", () => {
		const samples = [
			"Առակաց 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (hyw)", () => {
		assert.equal(p.parse("Ժողովողի 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (hyw)", () => {
		const samples = [
			"Ժողովողի 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (hyw)", () => {
		assert.equal(p.parse("Երգ Երգոց 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (hyw)", () => {
		const samples = [
			"Երգ Երգոց 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (hyw)", () => {
		assert.equal(p.parse("Երեմեայ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Երեմ. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (hyw)", () => {
		const samples = [
			"Երեմեայ 1:1",
			"Երեմ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (hyw)", () => {
		assert.equal(p.parse("Եզեկիէլի 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Եզեկ. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (hyw)", () => {
		const samples = [
			"Եզեկիէլի 1:1",
			"Եզեկ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (hyw)", () => {
		assert.equal(p.parse("Դանիէլ 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (hyw)", () => {
		const samples = [
			"Դանիէլ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (hyw)", () => {
		assert.equal(p.parse("Ովսեայ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (hyw)", () => {
		const samples = [
			"Ովսեայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (hyw)", () => {
		assert.equal(p.parse("Յովելեայ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (hyw)", () => {
		const samples = [
			"Յովելեայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (hyw)", () => {
		assert.equal(p.parse("Ամովսայ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (hyw)", () => {
		const samples = [
			"Ամովսայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (hyw)", () => {
		assert.equal(p.parse("Աբդիու 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (hyw)", () => {
		const samples = [
			"Աբդիու 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (hyw)", () => {
		assert.equal(p.parse("Յովնանու 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (hyw)", () => {
		const samples = [
			"Յովնանու 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (hyw)", () => {
		assert.equal(p.parse("Միքիայ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (hyw)", () => {
		const samples = [
			"Միքիայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (hyw)", () => {
		assert.equal(p.parse("Նաւումայ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (hyw)", () => {
		const samples = [
			"Նաւումայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (hyw)", () => {
		assert.equal(p.parse("Ամբակումայ 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (hyw)", () => {
		const samples = [
			"Ամբակումայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (hyw)", () => {
		assert.equal(p.parse("Սոփոնեայ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (hyw)", () => {
		const samples = [
			"Սոփոնեայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (hyw)", () => {
		assert.equal(p.parse("Անգեայ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (hyw)", () => {
		const samples = [
			"Անգեայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (hyw)", () => {
		assert.equal(p.parse("Զաքարեայ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (hyw)", () => {
		const samples = [
			"Զաքարեայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (hyw)", () => {
		assert.equal(p.parse("Մաղաքեայ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (hyw)", () => {
		const samples = [
			"Մաղաքեայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (hyw)", () => {
		assert.equal(p.parse("Ըստ Մատթէոսի 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Մատթէոս 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Մատթ. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Մտ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (hyw)", () => {
		const samples = [
			"Ըստ Մատթէոսի 1:1",
			"Մատթէոս 1:1",
			"Մատթ. 1:1",
			"Մտ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (hyw)", () => {
		assert.equal(p.parse("Ըստ Մարկոսի 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Մարկոս 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Մարկ. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Մր 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (hyw)", () => {
		const samples = [
			"Ըստ Մարկոսի 1:1",
			"Մարկոս 1:1",
			"Մարկ. 1:1",
			"Մր 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (hyw)", () => {
		assert.equal(p.parse("Ըստ Ղուկասի 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Ղոիկաս 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Ղուկ. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Ղկ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (hyw)", () => {
		const samples = [
			"Ըստ Ղուկասի 1:1",
			"Ղոիկաս 1:1",
			"Ղուկ. 1:1",
			"Ղկ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (hyw)", () => {
		assert.equal(p.parse("Յովհաննէսի Առաջին 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ա.Յհ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ա. Յովհաննու 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ա. Յովհ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ա. Յովհ․ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Առաջին Յովհաննու 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Առաջին Յովհ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Առաջին Յովհ․ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Առաջին. Յովհաննու 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Առաջին. Յովհ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Առաջին. Յովհ․ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ա․ Յովհաննու 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ա․ Յովհ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ա․ Յովհ․ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ա․. Յովհաննու 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ա․. Յովհ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ա․. Յովհ․ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (hyw)", () => {
		const samples = [
			"Յովհաննէսի Առաջին 1:1",
			"Ա.Յհ 1:1",
			"Ա. Յովհաննու 1:1",
			"Ա. Յովհ. 1:1",
			"Ա. Յովհ․ 1:1",
			"Առաջին Յովհաննու 1:1",
			"Առաջին Յովհ. 1:1",
			"Առաջին Յովհ․ 1:1",
			"Առաջին. Յովհաննու 1:1",
			"Առաջին. Յովհ. 1:1",
			"Առաջին. Յովհ․ 1:1",
			"Ա․ Յովհաննու 1:1",
			"Ա․ Յովհ. 1:1",
			"Ա․ Յովհ․ 1:1",
			"Ա․. Յովհաննու 1:1",
			"Ա․. Յովհ. 1:1",
			"Ա․. Յովհ․ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (hyw)", () => {
		assert.equal(p.parse("Յովհաննէսի Երկրորդ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Բ.Յհ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Բ. Յովհաննու 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Բ. Յովհ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Բ. Յովհ․ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Բ․ Յովհաննու 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Բ․ Յովհ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Բ․ Յովհ․ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Բ․. Յովհաննու 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Բ․. Յովհ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Բ․. Յովհ․ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Երկրորդ Յովհաննու 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Երկրորդ Յովհ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Երկրորդ Յովհ․ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Երկրորդ. Յովհաննու 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Երկրորդ. Յովհ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Երկրորդ. Յովհ․ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (hyw)", () => {
		const samples = [
			"Յովհաննէսի Երկրորդ 1:1",
			"Բ.Յհ 1:1",
			"Բ. Յովհաննու 1:1",
			"Բ. Յովհ. 1:1",
			"Բ. Յովհ․ 1:1",
			"Բ․ Յովհաննու 1:1",
			"Բ․ Յովհ. 1:1",
			"Բ․ Յովհ․ 1:1",
			"Բ․. Յովհաննու 1:1",
			"Բ․. Յովհ. 1:1",
			"Բ․. Յովհ․ 1:1",
			"Երկրորդ Յովհաննու 1:1",
			"Երկրորդ Յովհ. 1:1",
			"Երկրորդ Յովհ․ 1:1",
			"Երկրորդ. Յովհաննու 1:1",
			"Երկրորդ. Յովհ. 1:1",
			"Երկրորդ. Յովհ․ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (hyw)", () => {
		assert.equal(p.parse("Յովհաննէսի Երրորդ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Երրորդ Յովհաննու 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Գ. Յովհ. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Գ․ Յովհ․ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Գ.Յհ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (hyw)", () => {
		const samples = [
			"Յովհաննէսի Երրորդ 1:1",
			"Երրորդ Յովհաննու 1:1",
			"Գ. Յովհ. 1:1",
			"Գ․ Յովհ․ 1:1",
			"Գ.Յհ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (hyw)", () => {
		assert.equal(p.parse("Ըստ Յովհաննէսի 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Յովհաննոի 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Յովհ. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Յհ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (hyw)", () => {
		const samples = [
			"Ըստ Յովհաննէսի 1:1",
			"Յովհաննոի 1:1",
			"Յովհ. 1:1",
			"Յհ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (hyw)", () => {
		assert.equal(p.parse("Առաքեալներու Գործերը 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Գործք Առաքելոց 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Գործ. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Գրծ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (hyw)", () => {
		const samples = [
			"Առաքեալներու Գործերը 1:1",
			"Գործք Առաքելոց 1:1",
			"Գործ. 1:1",
			"Գրծ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (hyw)", () => {
		assert.equal(p.parse("Հռոմայեցիներուն 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Հռովմայեցիս 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Հռովմ. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Հռովմ․ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Հռ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (hyw)", () => {
		const samples = [
			"Հռոմայեցիներուն 1:1",
			"Հռովմայեցիս 1:1",
			"Հռովմ. 1:1",
			"Հռովմ․ 1:1",
			"Հռ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (hyw)", () => {
		assert.equal(p.parse("Ա. Նամակը Կորնթացիներուն 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ա. Կորնթացիս 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ա. Կորթ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Առաջին Նամակը Կորնթացիներուն 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Առաջին Կորնթացիս 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Առաջին Կորթ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Առաջին. Նամակը Կորնթացիներուն 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Առաջին. Կորնթացիս 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Առաջին. Կորթ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ա․ Նամակը Կորնթացիներուն 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ա․ Կորնթացիս 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ա․ Կորթ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ա․. Նամակը Կորնթացիներուն 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ա․. Կորնթացիս 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ա․. Կորթ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ա.Կր 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (hyw)", () => {
		const samples = [
			"Ա. Նամակը Կորնթացիներուն 1:1",
			"Ա. Կորնթացիս 1:1",
			"Ա. Կորթ. 1:1",
			"Առաջին Նամակը Կորնթացիներուն 1:1",
			"Առաջին Կորնթացիս 1:1",
			"Առաջին Կորթ. 1:1",
			"Առաջին. Նամակը Կորնթացիներուն 1:1",
			"Առաջին. Կորնթացիս 1:1",
			"Առաջին. Կորթ. 1:1",
			"Ա․ Նամակը Կորնթացիներուն 1:1",
			"Ա․ Կորնթացիս 1:1",
			"Ա․ Կորթ. 1:1",
			"Ա․. Նամակը Կորնթացիներուն 1:1",
			"Ա․. Կորնթացիս 1:1",
			"Ա․. Կորթ. 1:1",
			"Ա.Կր 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (hyw)", () => {
		assert.equal(p.parse("Բ. Նամակը Կորնթացիներուն 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Բ. Կորնթացիս 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Բ. Կորթ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Բ. Կորթ․ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Բ․ Նամակը Կորնթացիներուն 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Բ․ Կորնթացիս 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Բ․ Կորթ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Բ․ Կորթ․ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Բ․. Նամակը Կորնթացիներուն 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Բ․. Կորնթացիս 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Բ․. Կորթ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Բ․. Կորթ․ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Երկրորդ Նամակը Կորնթացիներուն 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Երկրորդ Կորնթացիս 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Երկրորդ Կորթ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Երկրորդ Կորթ․ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Երկրորդ. Նամակը Կորնթացիներուն 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Երկրորդ. Կորնթացիս 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Երկրորդ. Կորթ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Երկրորդ. Կորթ․ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Բ.Կր 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (hyw)", () => {
		const samples = [
			"Բ. Նամակը Կորնթացիներուն 1:1",
			"Բ. Կորնթացիս 1:1",
			"Բ. Կորթ. 1:1",
			"Բ. Կորթ․ 1:1",
			"Բ․ Նամակը Կորնթացիներուն 1:1",
			"Բ․ Կորնթացիս 1:1",
			"Բ․ Կորթ. 1:1",
			"Բ․ Կորթ․ 1:1",
			"Բ․. Նամակը Կորնթացիներուն 1:1",
			"Բ․. Կորնթացիս 1:1",
			"Բ․. Կորթ. 1:1",
			"Բ․. Կորթ․ 1:1",
			"Երկրորդ Նամակը Կորնթացիներուն 1:1",
			"Երկրորդ Կորնթացիս 1:1",
			"Երկրորդ Կորթ. 1:1",
			"Երկրորդ Կորթ․ 1:1",
			"Երկրորդ. Նամակը Կորնթացիներուն 1:1",
			"Երկրորդ. Կորնթացիս 1:1",
			"Երկրորդ. Կորթ. 1:1",
			"Երկրորդ. Կորթ․ 1:1",
			"Բ.Կր 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (hyw)", () => {
		assert.equal(p.parse("Կողոսացիներուն 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Կողոսացիս 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Կող. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Կող․ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Կղ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (hyw)", () => {
		const samples = [
			"Կողոսացիներուն 1:1",
			"Կողոսացիս 1:1",
			"Կող. 1:1",
			"Կող․ 1:1",
			"Կղ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (hyw)", () => {
		assert.equal(p.parse("Գաղատացիներուն 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Գաղատացիս 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Գաղ. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Գաղ․ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Գղ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (hyw)", () => {
		const samples = [
			"Գաղատացիներուն 1:1",
			"Գաղատացիս 1:1",
			"Գաղ. 1:1",
			"Գաղ․ 1:1",
			"Գղ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (hyw)", () => {
		assert.equal(p.parse("Եփեսացիներուն 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Եփեսացիս 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Եփս. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Եփս․ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Եփ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (hyw)", () => {
		const samples = [
			"Եփեսացիներուն 1:1",
			"Եփեսացիս 1:1",
			"Եփս. 1:1",
			"Եփս․ 1:1",
			"Եփ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (hyw)", () => {
		assert.equal(p.parse("Փիլիպպեցիներուն 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Փիլիպպեցիս 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Փիլպ. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Փիլպ․ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Փլպ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (hyw)", () => {
		const samples = [
			"Փիլիպպեցիներուն 1:1",
			"Փիլիպպեցիս 1:1",
			"Փիլպ. 1:1",
			"Փիլպ․ 1:1",
			"Փլպ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (hyw)", () => {
		assert.equal(p.parse("Ա. Նամակը Թեսաղոնիկեցիներուն 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ա. Թեսաղոնիկեցիս 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ա. Թես. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ա. Թես․ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Առաջին Նամակը Թեսաղոնիկեցիներուն 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Առաջին Թեսաղոնիկեցիս 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Առաջին Թես. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Առաջին Թես․ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Առաջին. Նամակը Թեսաղոնիկեցիներուն 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Առաջին. Թեսաղոնիկեցիս 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Առաջին. Թես. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Առաջին. Թես․ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ա․ Նամակը Թեսաղոնիկեցիներուն 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ա․ Թեսաղոնիկեցիս 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ա․ Թես. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ա․ Թես․ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ա․. Նամակը Թեսաղոնիկեցիներուն 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ա․. Թեսաղոնիկեցիս 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ա․. Թես. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ա․. Թես․ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ա.Թս 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (hyw)", () => {
		const samples = [
			"Ա. Նամակը Թեսաղոնիկեցիներուն 1:1",
			"Ա. Թեսաղոնիկեցիս 1:1",
			"Ա. Թես. 1:1",
			"Ա. Թես․ 1:1",
			"Առաջին Նամակը Թեսաղոնիկեցիներուն 1:1",
			"Առաջին Թեսաղոնիկեցիս 1:1",
			"Առաջին Թես. 1:1",
			"Առաջին Թես․ 1:1",
			"Առաջին. Նամակը Թեսաղոնիկեցիներուն 1:1",
			"Առաջին. Թեսաղոնիկեցիս 1:1",
			"Առաջին. Թես. 1:1",
			"Առաջին. Թես․ 1:1",
			"Ա․ Նամակը Թեսաղոնիկեցիներուն 1:1",
			"Ա․ Թեսաղոնիկեցիս 1:1",
			"Ա․ Թես. 1:1",
			"Ա․ Թես․ 1:1",
			"Ա․. Նամակը Թեսաղոնիկեցիներուն 1:1",
			"Ա․. Թեսաղոնիկեցիս 1:1",
			"Ա․. Թես. 1:1",
			"Ա․. Թես․ 1:1",
			"Ա.Թս 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (hyw)", () => {
		assert.equal(p.parse("Բ. Նամակը Թեսաղոնիկեցիներուն 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Բ. Թեսաղոնիկեցիս 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Բ. Թես 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Բ․ Նամակը Թեսաղոնիկեցիներուն 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Բ․ Թեսաղոնիկեցիս 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Բ․ Թես 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Բ․. Նամակը Թեսաղոնիկեցիներուն 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Բ․. Թեսաղոնիկեցիս 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Բ․. Թես 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Երկրորդ Նամակը Թեսաղոնիկեցիներուն 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Երկրորդ Թեսաղոնիկեցիս 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Երկրորդ Թես 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Երկրորդ. Նամակը Թեսաղոնիկեցիներուն 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Երկրորդ. Թեսաղոնիկեցիս 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Երկրորդ. Թես 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Բ.Թս 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (hyw)", () => {
		const samples = [
			"Բ. Նամակը Թեսաղոնիկեցիներուն 1:1",
			"Բ. Թեսաղոնիկեցիս 1:1",
			"Բ. Թես 1:1",
			"Բ․ Նամակը Թեսաղոնիկեցիներուն 1:1",
			"Բ․ Թեսաղոնիկեցիս 1:1",
			"Բ․ Թես 1:1",
			"Բ․. Նամակը Թեսաղոնիկեցիներուն 1:1",
			"Բ․. Թեսաղոնիկեցիս 1:1",
			"Բ․. Թես 1:1",
			"Երկրորդ Նամակը Թեսաղոնիկեցիներուն 1:1",
			"Երկրորդ Թեսաղոնիկեցիս 1:1",
			"Երկրորդ Թես 1:1",
			"Երկրորդ. Նամակը Թեսաղոնիկեցիներուն 1:1",
			"Երկրորդ. Թեսաղոնիկեցիս 1:1",
			"Երկրորդ. Թես 1:1",
			"Բ.Թս 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (hyw)", () => {
		assert.equal(p.parse("Ա. Նամակը Տիմոթէոսին 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ա. Տիմոթէոս 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ա. Տիմ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ա. Տիմ․ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Առաջին Նամակը Տիմոթէոսին 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Առաջին Տիմոթէոս 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Առաջին Տիմ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Առաջին Տիմ․ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Առաջին. Նամակը Տիմոթէոսին 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Առաջին. Տիմոթէոս 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Առաջին. Տիմ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Առաջին. Տիմ․ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ա․ Նամակը Տիմոթէոսին 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ա․ Տիմոթէոս 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ա․ Տիմ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ա․ Տիմ․ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ա․. Նամակը Տիմոթէոսին 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ա․. Տիմոթէոս 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ա․. Տիմ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ա․. Տիմ․ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ա.Տմ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (hyw)", () => {
		const samples = [
			"Ա. Նամակը Տիմոթէոսին 1:1",
			"Ա. Տիմոթէոս 1:1",
			"Ա. Տիմ. 1:1",
			"Ա. Տիմ․ 1:1",
			"Առաջին Նամակը Տիմոթէոսին 1:1",
			"Առաջին Տիմոթէոս 1:1",
			"Առաջին Տիմ. 1:1",
			"Առաջին Տիմ․ 1:1",
			"Առաջին. Նամակը Տիմոթէոսին 1:1",
			"Առաջին. Տիմոթէոս 1:1",
			"Առաջին. Տիմ. 1:1",
			"Առաջին. Տիմ․ 1:1",
			"Ա․ Նամակը Տիմոթէոսին 1:1",
			"Ա․ Տիմոթէոս 1:1",
			"Ա․ Տիմ. 1:1",
			"Ա․ Տիմ․ 1:1",
			"Ա․. Նամակը Տիմոթէոսին 1:1",
			"Ա․. Տիմոթէոս 1:1",
			"Ա․. Տիմ. 1:1",
			"Ա․. Տիմ․ 1:1",
			"Ա.Տմ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (hyw)", () => {
		assert.equal(p.parse("Բ. Նամակը Տիմոթէոսին 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Բ. Տիմոթէոս 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Բ. Տիմ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Բ. Տիմ․ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Բ․ Նամակը Տիմոթէոսին 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Բ․ Տիմոթէոս 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Բ․ Տիմ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Բ․ Տիմ․ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Բ․. Նամակը Տիմոթէոսին 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Բ․. Տիմոթէոս 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Բ․. Տիմ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Բ․. Տիմ․ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Երկրորդ Նամակը Տիմոթէոսին 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Երկրորդ Տիմոթէոս 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Երկրորդ Տիմ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Երկրորդ Տիմ․ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Երկրորդ. Նամակը Տիմոթէոսին 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Երկրորդ. Տիմոթէոս 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Երկրորդ. Տիմ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Երկրորդ. Տիմ․ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Բ.Տմ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (hyw)", () => {
		const samples = [
			"Բ. Նամակը Տիմոթէոսին 1:1",
			"Բ. Տիմոթէոս 1:1",
			"Բ. Տիմ. 1:1",
			"Բ. Տիմ․ 1:1",
			"Բ․ Նամակը Տիմոթէոսին 1:1",
			"Բ․ Տիմոթէոս 1:1",
			"Բ․ Տիմ. 1:1",
			"Բ․ Տիմ․ 1:1",
			"Բ․. Նամակը Տիմոթէոսին 1:1",
			"Բ․. Տիմոթէոս 1:1",
			"Բ․. Տիմ. 1:1",
			"Բ․. Տիմ․ 1:1",
			"Երկրորդ Նամակը Տիմոթէոսին 1:1",
			"Երկրորդ Տիմոթէոս 1:1",
			"Երկրորդ Տիմ. 1:1",
			"Երկրորդ Տիմ․ 1:1",
			"Երկրորդ. Նամակը Տիմոթէոսին 1:1",
			"Երկրորդ. Տիմոթէոս 1:1",
			"Երկրորդ. Տիմ. 1:1",
			"Երկրորդ. Տիմ․ 1:1",
			"Բ.Տմ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (hyw)", () => {
		assert.equal(p.parse("Տիտոսին 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Տիտոս 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Տիտ. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Տիտ․ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Տիտ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (hyw)", () => {
		const samples = [
			"Տիտոսին 1:1",
			"Տիտոս 1:1",
			"Տիտ. 1:1",
			"Տիտ․ 1:1",
			"Տիտ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (hyw)", () => {
		assert.equal(p.parse("Փիլիմոնին 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Փիլիմոն 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Փիլ. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Փիլ․ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Փլմ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (hyw)", () => {
		const samples = [
			"Փիլիմոնին 1:1",
			"Փիլիմոն 1:1",
			"Փիլ. 1:1",
			"Փիլ․ 1:1",
			"Փլմ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (hyw)", () => {
		assert.equal(p.parse("Եբրայեցիներուն 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Եբրայեցիս 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Եբր. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Եբր․ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Եբր 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (hyw)", () => {
		const samples = [
			"Եբրայեցիներուն 1:1",
			"Եբրայեցիս 1:1",
			"Եբր. 1:1",
			"Եբր․ 1:1",
			"Եբր 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (hyw)", () => {
		assert.equal(p.parse("Յակոբոս 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Յակոբու 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Յակ. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Յակ․ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Յկ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (hyw)", () => {
		const samples = [
			"Յակոբոս 1:1",
			"Յակոբու 1:1",
			"Յակ. 1:1",
			"Յակ․ 1:1",
			"Յկ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (hyw)", () => {
		assert.equal(p.parse("Պետրոսի Առաջին 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ա. Պետրոսի 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ա. Պետ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ա. Պետ․ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ա. Պտ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Առաջին Պետրոսի 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Առաջին Պետ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Առաջին Պետ․ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Առաջին Պտ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Առաջին. Պետրոսի 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Առաջին. Պետ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Առաջին. Պետ․ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Առաջին. Պտ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ա․ Պետրոսի 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ա․ Պետ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ա․ Պետ․ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ա․ Պտ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ա․. Պետրոսի 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ա․. Պետ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ա․. Պետ․ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ա․. Պտ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (hyw)", () => {
		const samples = [
			"Պետրոսի Առաջին 1:1",
			"Ա. Պետրոսի 1:1",
			"Ա. Պետ. 1:1",
			"Ա. Պետ․ 1:1",
			"Ա. Պտ 1:1",
			"Առաջին Պետրոսի 1:1",
			"Առաջին Պետ. 1:1",
			"Առաջին Պետ․ 1:1",
			"Առաջին Պտ 1:1",
			"Առաջին. Պետրոսի 1:1",
			"Առաջին. Պետ. 1:1",
			"Առաջին. Պետ․ 1:1",
			"Առաջին. Պտ 1:1",
			"Ա․ Պետրոսի 1:1",
			"Ա․ Պետ. 1:1",
			"Ա․ Պետ․ 1:1",
			"Ա․ Պտ 1:1",
			"Ա․. Պետրոսի 1:1",
			"Ա․. Պետ. 1:1",
			"Ա․. Պետ․ 1:1",
			"Ա․. Պտ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (hyw)", () => {
		assert.equal(p.parse("Պետրոսի Երկրորդ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Բ.Պտ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Բ. Պետրոսի 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Բ. Պետ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Բ. Պետ․ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Բ․ Պետրոսի 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Բ․ Պետ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Բ․ Պետ․ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Բ․. Պետրոսի 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Բ․. Պետ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Բ․. Պետ․ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Երկրորդ Պետրոսի 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Երկրորդ Պետ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Երկրորդ Պետ․ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Երկրորդ. Պետրոսի 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Երկրորդ. Պետ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Երկրորդ. Պետ․ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (hyw)", () => {
		const samples = [
			"Պետրոսի Երկրորդ 1:1",
			"Բ.Պտ 1:1",
			"Բ. Պետրոսի 1:1",
			"Բ. Պետ. 1:1",
			"Բ. Պետ․ 1:1",
			"Բ․ Պետրոսի 1:1",
			"Բ․ Պետ. 1:1",
			"Բ․ Պետ․ 1:1",
			"Բ․. Պետրոսի 1:1",
			"Բ․. Պետ. 1:1",
			"Բ․. Պետ․ 1:1",
			"Երկրորդ Պետրոսի 1:1",
			"Երկրորդ Պետ. 1:1",
			"Երկրորդ Պետ․ 1:1",
			"Երկրորդ. Պետրոսի 1:1",
			"Երկրորդ. Պետ. 1:1",
			"Երկրորդ. Պետ․ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (hyw)", () => {
		assert.equal(p.parse("Յուդայի 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Յուդ. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Յուդ․ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Յուդա 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Յդ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (hyw)", () => {
		const samples = [
			"Յուդայի 1:1",
			"Յուդ. 1:1",
			"Յուդ․ 1:1",
			"Յուդա 1:1",
			"Յդ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (hyw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (hyw)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Յովհաննէսի Առաջին - Յովհաննէսի Երրորդ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Յովհաննէսի Առաջին – Յովհաննէսի Երրորդ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Յովհաննէսի Առաջին — Յովհաննէսի Երրորդ").osis(), "1John.1-3John.1");
	});
});
