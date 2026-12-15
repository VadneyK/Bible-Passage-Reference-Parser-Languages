import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/hye.js";

describe("Localized book Gen (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (hye)", () => {
		assert.equal(p.parse("Ծննդոց 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ծնունդ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ծնն. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (hye)", () => {
		const samples = [
			"Ծննդոց 1:1",
			"Ծնունդ 1:1",
			"Ծնն. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (hye)", () => {
		assert.equal(p.parse("Ելք 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (hye)", () => {
		const samples = [
			"Ելք 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (hye)", () => {
		assert.equal(p.parse("Ղեվտական 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Ղևտ. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (hye)", () => {
		const samples = [
			"Ղեվտական 1:1",
			"Ղևտ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (hye)", () => {
		assert.equal(p.parse("Թվեր 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Թվ. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (hye)", () => {
		const samples = [
			"Թվեր 1:1",
			"Թվ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (hye)", () => {
		assert.equal(p.parse("Իմաստություն Սիրաքի 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Սրք. 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (hye)", () => {
		const samples = [
			"Իմաստություն Սիրաքի 1:1",
			"Սրք. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (hye)", () => {
		assert.equal(p.parse("Իմաստություն Սողոմոնի 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Իմս. 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (hye)", () => {
		const samples = [
			"Իմաստություն Սողոմոնի 1:1",
			"Իմս. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (hye)", () => {
		assert.equal(p.parse("Երեմիայի Ողբերը 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Ողբ Երեմիայի 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Ողբ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (hye)", () => {
		const samples = [
			"Երեմիայի Ողբերը 1:1",
			"Ողբ Երեմիայի 1:1",
			"Ողբ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (hye)", () => {
		assert.equal(p.parse("Հայտնություն 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Հտն. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (hye)", () => {
		const samples = [
			"Հայտնություն 1:1",
			"Հտն. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (hye)", () => {
		assert.equal(p.parse("Բ Օրենք 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Բ Օր. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (hye)", () => {
		const samples = [
			"Բ Օրենք 1:1",
			"Բ Օր. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (hye)", () => {
		assert.equal(p.parse("Հեսու 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Հես. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (hye)", () => {
		const samples = [
			"Հեսու 1:1",
			"Հես. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (hye)", () => {
		assert.equal(p.parse("Դատավորներ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Դատ. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (hye)", () => {
		const samples = [
			"Դատավորներ 1:1",
			"Դատ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (hye)", () => {
		assert.equal(p.parse("Հռութ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Հռթ. 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (hye)", () => {
		const samples = [
			"Հռութ 1:1",
			"Հռթ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (hye)", () => {
		assert.equal(p.parse("Եսայի 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ես. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (hye)", () => {
		const samples = [
			"Եսայի 1:1",
			"Ես. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (hye)", () => {
		assert.equal(p.parse("Գ Թագավորների 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Գ Թագ. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (hye)", () => {
		const samples = [
			"Գ Թագավորների 1:1",
			"Գ Թագ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (hye)", () => {
		assert.equal(p.parse("Դ Թագավորների 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Դ Թագ. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (hye)", () => {
		const samples = [
			"Դ Թագավորների 1:1",
			"Դ Թագ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (hye)", () => {
		assert.equal(p.parse("Ա Թագավորների 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Ա Թագ. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Ա. Թագավորների 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Ա. Թագ. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (hye)", () => {
		const samples = [
			"Ա Թագավորների 1:1",
			"Ա Թագ. 1:1",
			"Ա. Թագավորների 1:1",
			"Ա. Թագ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (hye)", () => {
		assert.equal(p.parse("Բ Թագավորների 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Բ Թագ. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Բ. Թագավորների 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Բ. Թագ. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (hye)", () => {
		const samples = [
			"Բ Թագավորների 1:1",
			"Բ Թագ. 1:1",
			"Բ. Թագավորների 1:1",
			"Բ. Թագ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (hye)", () => {
		assert.equal(p.parse("Ա Մնացորդաց 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Ա Մն. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Ա. Մնացորդաց 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Ա. Մն. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (hye)", () => {
		const samples = [
			"Ա Մնացորդաց 1:1",
			"Ա Մն. 1:1",
			"Ա. Մնացորդաց 1:1",
			"Ա. Մն. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (hye)", () => {
		assert.equal(p.parse("Բ Մնացորդաց 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Բ Մն. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Բ. Մնացորդաց 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Բ. Մն. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (hye)", () => {
		const samples = [
			"Բ Մնացորդաց 1:1",
			"Բ Մն. 1:1",
			"Բ. Մնացորդաց 1:1",
			"Բ. Մն. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (hye)", () => {
		assert.equal(p.parse("Բ Եզրաս 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Բ Եզր. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Եզրաս 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Եզր. 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (hye)", () => {
		const samples = [
			"Բ Եզրաս 1:1",
			"Բ Եզր. 1:1",
			"Եզրաս 1:1",
			"Եզր. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (hye)", () => {
		assert.equal(p.parse("Ա Եզրաս 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Ա Եզր. 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Ա. Եզրաս 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("Ա. Եզր. 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (hye)", () => {
		const samples = [
			"Ա Եզրաս 1:1",
			"Ա Եզր. 1:1",
			"Ա. Եզրաս 1:1",
			"Ա. Եզր. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (hye)", () => {
		assert.equal(p.parse("Նեեմիա 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Նեմ. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (hye)", () => {
		const samples = [
			"Նեեմիա 1:1",
			"Նեմ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (hye)", () => {
		assert.equal(p.parse("Հոբ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (hye)", () => {
		const samples = [
			"Հոբ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (hye)", () => {
		assert.equal(p.parse("Սաղմոսներ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Սաղ. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Սաղմոս 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (hye)", () => {
		const samples = [
			"Սաղմոսներ 1:1",
			"Սաղ. 1:1",
			"Սաղմոս 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (hye)", () => {
		assert.equal(p.parse("Առակներ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Առկ. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (hye)", () => {
		const samples = [
			"Առակներ 1:1",
			"Առկ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (hye)", () => {
		assert.equal(p.parse("Ժողովող 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ժող. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (hye)", () => {
		const samples = [
			"Ժողովող 1:1",
			"Ժող. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (hye)", () => {
		assert.equal(p.parse("Երգ Երգոց 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Երգ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (hye)", () => {
		const samples = [
			"Երգ Երգոց 1:1",
			"Երգ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (hye)", () => {
		assert.equal(p.parse("Երեմիա 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Երմ. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (hye)", () => {
		const samples = [
			"Երեմիա 1:1",
			"Երմ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (hye)", () => {
		assert.equal(p.parse("Եզեկիել 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Եզկ. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (hye)", () => {
		const samples = [
			"Եզեկիել 1:1",
			"Եզկ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (hye)", () => {
		assert.equal(p.parse("Ովսեե 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ովս. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (hye)", () => {
		const samples = [
			"Ովսեե 1:1",
			"Ովս. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (hye)", () => {
		assert.equal(p.parse("Հովել 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Հվլ. 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (hye)", () => {
		const samples = [
			"Հովել 1:1",
			"Հվլ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (hye)", () => {
		assert.equal(p.parse("Ամովս 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ամս. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (hye)", () => {
		const samples = [
			"Ամովս 1:1",
			"Ամս. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (hye)", () => {
		assert.equal(p.parse("Աբդիու 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Աբդիա 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Աբդ. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (hye)", () => {
		const samples = [
			"Աբդիու 1:1",
			"Աբդիա 1:1",
			"Աբդ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (hye)", () => {
		assert.equal(p.parse("Հովնան 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Հվն. 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (hye)", () => {
		const samples = [
			"Հովնան 1:1",
			"Հվն. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (hye)", () => {
		assert.equal(p.parse("Միքիա 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Միք. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (hye)", () => {
		const samples = [
			"Միքիա 1:1",
			"Միք. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (hye)", () => {
		assert.equal(p.parse("Նավում 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Նաում 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Նվմ. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Նմ. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (hye)", () => {
		const samples = [
			"Նավում 1:1",
			"Նաում 1:1",
			"Նվմ. 1:1",
			"Նմ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (hye)", () => {
		assert.equal(p.parse("Ամբակում 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Ամբ. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (hye)", () => {
		const samples = [
			"Ամբակում 1:1",
			"Ամբ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (hye)", () => {
		assert.equal(p.parse("Սոփոնիա 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Սոփ. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (hye)", () => {
		const samples = [
			"Սոփոնիա 1:1",
			"Սոփ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (hye)", () => {
		assert.equal(p.parse("Անգեոս 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Անգ. 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Անգե 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (hye)", () => {
		const samples = [
			"Անգեոս 1:1",
			"Անգ. 1:1",
			"Անգե 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (hye)", () => {
		assert.equal(p.parse("Զաքարիա 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Զաք. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (hye)", () => {
		const samples = [
			"Զաքարիա 1:1",
			"Զաք. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (hye)", () => {
		assert.equal(p.parse("Մաղաքիա 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Մղք. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (hye)", () => {
		const samples = [
			"Մաղաքիա 1:1",
			"Մղք. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (hye)", () => {
		assert.equal(p.parse("Մատթեոս 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Մտթ. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (hye)", () => {
		const samples = [
			"Մատթեոս 1:1",
			"Մտթ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (hye)", () => {
		assert.equal(p.parse("Մարկոս 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Մրկ. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (hye)", () => {
		const samples = [
			"Մարկոս 1:1",
			"Մրկ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (hye)", () => {
		assert.equal(p.parse("Ղուկաս 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Ղուկ. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (hye)", () => {
		const samples = [
			"Ղուկաս 1:1",
			"Ղուկ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (hye)", () => {
		assert.equal(p.parse("Ա Հովհաննես 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ա Հովհ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ա. Հովհաննես 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Ա. Հովհ. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (hye)", () => {
		const samples = [
			"Ա Հովհաննես 1:1",
			"Ա Հովհ. 1:1",
			"Ա. Հովհաննես 1:1",
			"Ա. Հովհ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (hye)", () => {
		assert.equal(p.parse("Բ Հովհաննես 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Բ Հովհ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Բ. Հովհաննես 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Բ. Հովհ. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (hye)", () => {
		const samples = [
			"Բ Հովհաննես 1:1",
			"Բ Հովհ. 1:1",
			"Բ. Հովհաննես 1:1",
			"Բ. Հովհ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (hye)", () => {
		assert.equal(p.parse("Գ Հովհաննես 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Գ Հովհ. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Գ. Հովհաննես 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Գ. Հովհ. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (hye)", () => {
		const samples = [
			"Գ Հովհաննես 1:1",
			"Գ Հովհ. 1:1",
			"Գ. Հովհաննես 1:1",
			"Գ. Հովհ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (hye)", () => {
		assert.equal(p.parse("Հովհաննես 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Հովհ. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (hye)", () => {
		const samples = [
			"Հովհաննես 1:1",
			"Հովհ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (hye)", () => {
		assert.equal(p.parse("Գործք Առաքելոց 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Գրծ. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (hye)", () => {
		const samples = [
			"Գործք Առաքելոց 1:1",
			"Գրծ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (hye)", () => {
		assert.equal(p.parse("Հռոմեացիներին 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Հռմ. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (hye)", () => {
		const samples = [
			"Հռոմեացիներին 1:1",
			"Հռմ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (hye)", () => {
		assert.equal(p.parse("Ա Կորնթացիներին 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ա Կրնթ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ա. Կորնթացիներին 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Ա. Կրնթ. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (hye)", () => {
		const samples = [
			"Ա Կորնթացիներին 1:1",
			"Ա Կրնթ. 1:1",
			"Ա. Կորնթացիներին 1:1",
			"Ա. Կրնթ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (hye)", () => {
		assert.equal(p.parse("Բ Կորնթացիներին 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Բ Կրնթ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Բ. Կորնթացիներին 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Բ. Կրնթ. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (hye)", () => {
		const samples = [
			"Բ Կորնթացիներին 1:1",
			"Բ Կրնթ. 1:1",
			"Բ. Կորնթացիներին 1:1",
			"Բ. Կրնթ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (hye)", () => {
		assert.equal(p.parse("Կողոսացիներին 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Կղս. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (hye)", () => {
		const samples = [
			"Կողոսացիներին 1:1",
			"Կղս. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (hye)", () => {
		assert.equal(p.parse("Գաղատացիներին 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Գղտ. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (hye)", () => {
		const samples = [
			"Գաղատացիներին 1:1",
			"Գղտ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (hye)", () => {
		assert.equal(p.parse("Եփեսացիներին 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Եփս. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (hye)", () => {
		const samples = [
			"Եփեսացիներին 1:1",
			"Եփս. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (hye)", () => {
		assert.equal(p.parse("Փիլիպպեցիներին 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Փլպ. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (hye)", () => {
		const samples = [
			"Փիլիպպեցիներին 1:1",
			"Փլպ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (hye)", () => {
		assert.equal(p.parse("Ա Թեսաղոնիկեցիներին 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ա Թսղ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ա. Թեսաղոնիկեցիներին 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Ա. Թսղ. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (hye)", () => {
		const samples = [
			"Ա Թեսաղոնիկեցիներին 1:1",
			"Ա Թսղ. 1:1",
			"Ա. Թեսաղոնիկեցիներին 1:1",
			"Ա. Թսղ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (hye)", () => {
		assert.equal(p.parse("Բ Թեսաղոնիկեցիներին 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Բ Թսղ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Բ. Թեսաղոնիկեցիներին 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Բ. Թսղ. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (hye)", () => {
		const samples = [
			"Բ Թեսաղոնիկեցիներին 1:1",
			"Բ Թսղ. 1:1",
			"Բ. Թեսաղոնիկեցիներին 1:1",
			"Բ. Թսղ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (hye)", () => {
		assert.equal(p.parse("Ա Տիմոթեոսին 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ա Տմթ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ա. Տիմոթեոսին 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ա. Տմթ. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (hye)", () => {
		const samples = [
			"Ա Տիմոթեոսին 1:1",
			"Ա Տմթ. 1:1",
			"Ա. Տիմոթեոսին 1:1",
			"Ա. Տմթ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (hye)", () => {
		assert.equal(p.parse("Բ Տիմոթեոսին 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Բ Տմթ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Բ. Տիմոթեոսին 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Բ. Տմթ. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (hye)", () => {
		const samples = [
			"Բ Տիմոթեոսին 1:1",
			"Բ Տմթ. 1:1",
			"Բ. Տիմոթեոսին 1:1",
			"Բ. Տմթ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (hye)", () => {
		assert.equal(p.parse("Տիտոսին 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Տիտ. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (hye)", () => {
		const samples = [
			"Տիտոսին 1:1",
			"Տիտ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (hye)", () => {
		assert.equal(p.parse("Փիլիմոնին 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Փլմ. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (hye)", () => {
		const samples = [
			"Փիլիմոնին 1:1",
			"Փլմ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (hye)", () => {
		assert.equal(p.parse("Եբրայեցիներին 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Եբր. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (hye)", () => {
		const samples = [
			"Եբրայեցիներին 1:1",
			"Եբր. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (hye)", () => {
		assert.equal(p.parse("Հակոբոս 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Հկբ. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (hye)", () => {
		const samples = [
			"Հակոբոս 1:1",
			"Հկբ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (hye)", () => {
		assert.equal(p.parse("Ա Պետրոս 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ա Պտ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ա. Պետրոս 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Ա. Պտ. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (hye)", () => {
		const samples = [
			"Ա Պետրոս 1:1",
			"Ա Պտ. 1:1",
			"Ա. Պետրոս 1:1",
			"Ա. Պտ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (hye)", () => {
		assert.equal(p.parse("Բ Պետրոս 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Բ Պտ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Բ. Պետրոս 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Բ. Պտ. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (hye)", () => {
		const samples = [
			"Բ Պետրոս 1:1",
			"Բ Պտ. 1:1",
			"Բ. Պետրոս 1:1",
			"Բ. Պտ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (hye)", () => {
		assert.equal(p.parse("Հուդ. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Հուդա 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (hye)", () => {
		const samples = [
			"Հուդ. 1:1",
			"Հուդա 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (hye)", () => {
		assert.equal(p.parse("Տովբիթ 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Տոբ. 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (hye)", () => {
		const samples = [
			"Տովբիթ 1:1",
			"Տոբ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (hye)", () => {
		assert.equal(p.parse("Հուդիթ 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Հդթ. 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (hye)", () => {
		const samples = [
			"Հուդիթ 1:1",
			"Հդթ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (hye)", () => {
		assert.equal(p.parse("Բարուք 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Բրք. 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (hye)", () => {
		const samples = [
			"Բարուք 1:1",
			"Բրք. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (hye)", () => {
		assert.equal(p.parse("Ա Մակաբայեցիներ 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Ա Մկբ. 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Ա. Մակաբայեցիներ 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Ա. Մկբ. 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (hye)", () => {
		const samples = [
			"Ա Մակաբայեցիներ 1:1",
			"Ա Մկբ. 1:1",
			"Ա. Մակաբայեցիներ 1:1",
			"Ա. Մկբ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (hye)", () => {
		assert.equal(p.parse("Բ Մակաբայեցիներ 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Բ Մկբ. 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Բ. Մակաբայեցիներ 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Բ. Մկբ. 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (hye)", () => {
		const samples = [
			"Բ Մակաբայեցիներ 1:1",
			"Բ Մկբ. 1:1",
			"Բ. Մակաբայեցիներ 1:1",
			"Բ. Մկբ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (hye)", () => {
		assert.equal(p.parse("Գ Մակաբայեցիներ 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Գ Մկբ. 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Գ. Մակաբայեցիներ 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("Գ. Մկբ. 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (hye)", () => {
		const samples = [
			"Գ Մակաբայեցիներ 1:1",
			"Գ Մկբ. 1:1",
			"Գ. Մակաբայեցիներ 1:1",
			"Գ. Մկբ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (hye)", () => {
		assert.equal(p.parse("Եսթերի գիրքը 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (hye)", () => {
		const samples = [
			"Եսթերի գիրքը 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth,GkEsth (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth,GkEsth (hye)", () => {
		assert.equal(p.parse("Եսթեր 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Եսթ. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth,GkEsth (hye)", () => {
		const samples = [
			"Եսթեր 1:1",
			"Եսթ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (hye)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (hye)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Ա Հովհաննես - Գ Հովհաննես").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Ա Հովհաննես – Գ Հովհաննես").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Ա Հովհաննես — Գ Հովհաննես").osis(), "1John.1-3John.1");
	});
});
