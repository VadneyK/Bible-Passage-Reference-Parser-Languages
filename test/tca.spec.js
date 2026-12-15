import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tca.js";

describe("Localized book Gen (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (tca)", () => {
		assert.equal(p.parse("Naanearü ügüchiga 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gn. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (tca)", () => {
		const samples = [
			"Naanearü ügüchiga 1:1",
			"Gn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (tca)", () => {
		assert.equal(p.parse("Ínachoxü̃xü̃chiga 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Éx. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (tca)", () => {
		const samples = [
			"Ínachoxü̃xü̃chiga 1:1",
			"Éx. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (tca)", () => {
		assert.equal(p.parse("Lebítanüxü̃arü puracüchiga 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lv. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (tca)", () => {
		const samples = [
			"Lebítanüxü̃arü puracüchiga 1:1",
			"Lv. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (tca)", () => {
		assert.equal(p.parse("Iraétanüxü̃arü muxchiga 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nm. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (tca)", () => {
		const samples = [
			"Iraétanüxü̃arü muxchiga 1:1",
			"Nm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (tca)", () => {
		assert.equal(p.parse("Auxexü̃chiga 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lm. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (tca)", () => {
		const samples = [
			"Auxexü̃chiga 1:1",
			"Lm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tca)", () => {
		assert.equal(p.parse("Yema Cuáü̃ nüxü̃ dauxü̃ i yixcüra tá ngupetüxü̃chiga 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ap. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tca)", () => {
		const samples = [
			"Yema Cuáü̃ nüxü̃ dauxü̃ i yixcüra tá ngupetüxü̃chiga 1:1",
			"Ap. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (tca)", () => {
		assert.equal(p.parse("Wenaxarü naxümatü ga Tupanaarü mugü 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dt. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (tca)", () => {
		const samples = [
			"Wenaxarü naxümatü ga Tupanaarü mugü 1:1",
			"Dt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (tca)", () => {
		assert.equal(p.parse("Yochué 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (tca)", () => {
		const samples = [
			"Yochué 1:1",
			"Jos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (tca)", () => {
		assert.equal(p.parse("Ãẽ̱xgacügü ga guxchaxü̃güarü mexẽxẽruü̃gü 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jue. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (tca)", () => {
		const samples = [
			"Ãẽ̱xgacügü ga guxchaxü̃güarü mexẽxẽruü̃gü 1:1",
			"Jue. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (tca)", () => {
		assert.equal(p.parse("Rt. 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rux 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (tca)", () => {
		const samples = [
			"Rt. 1:1",
			"Rux 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (tca)", () => {
		assert.equal(p.parse("Ichaía 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Is. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (tca)", () => {
		const samples = [
			"Ichaía 1:1",
			"Is. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (tca)", () => {
		assert.equal(p.parse("1 Chamué 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 S. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Chamué 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. S. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃ Chamué 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃ S. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃. Chamué 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃. S. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (tca)", () => {
		const samples = [
			"1 Chamué 1:1",
			"1 S. 1:1",
			"1. Chamué 1:1",
			"1. S. 1:1",
			"Nüxíraxü̃xü̃ Chamué 1:1",
			"Nüxíraxü̃xü̃ S. 1:1",
			"Nüxíraxü̃xü̃. Chamué 1:1",
			"Nüxíraxü̃xü̃. S. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (tca)", () => {
		assert.equal(p.parse("2 Chamué 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 S. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Chamué 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. S. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Norü Chamué 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Norü S. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Norü. Chamué 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Norü. S. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (tca)", () => {
		const samples = [
			"2 Chamué 1:1",
			"2 S. 1:1",
			"2. Chamué 1:1",
			"2. S. 1:1",
			"Norü Chamué 1:1",
			"Norü S. 1:1",
			"Norü. Chamué 1:1",
			"Norü. S. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (tca)", () => {
		assert.equal(p.parse("2 taxre ga popera ga ãẽ̱xgacügüchiga 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 R. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. taxre ga popera ga ãẽ̱xgacügüchiga 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. R. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Norü taxre ga popera ga ãẽ̱xgacügüchiga 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Norü R. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Norü. taxre ga popera ga ãẽ̱xgacügüchiga 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Norü. R. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (tca)", () => {
		const samples = [
			"2 taxre ga popera ga ãẽ̱xgacügüchiga 1:1",
			"2 R. 1:1",
			"2. taxre ga popera ga ãẽ̱xgacügüchiga 1:1",
			"2. R. 1:1",
			"Norü taxre ga popera ga ãẽ̱xgacügüchiga 1:1",
			"Norü R. 1:1",
			"Norü. taxre ga popera ga ãẽ̱xgacügüchiga 1:1",
			"Norü. R. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (tca)", () => {
		assert.equal(p.parse("2 taxre ga to ga popera ga ãẽ̱xgacügüchiga ümatüxü̃ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Cr. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. taxre ga to ga popera ga ãẽ̱xgacügüchiga ümatüxü̃ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Cr. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Norü taxre ga to ga popera ga ãẽ̱xgacügüchiga ümatüxü̃ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Norü Cr. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Norü. taxre ga to ga popera ga ãẽ̱xgacügüchiga ümatüxü̃ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Norü. Cr. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (tca)", () => {
		const samples = [
			"2 taxre ga to ga popera ga ãẽ̱xgacügüchiga ümatüxü̃ 1:1",
			"2 Cr. 1:1",
			"2. taxre ga to ga popera ga ãẽ̱xgacügüchiga ümatüxü̃ 1:1",
			"2. Cr. 1:1",
			"Norü taxre ga to ga popera ga ãẽ̱xgacügüchiga ümatüxü̃ 1:1",
			"Norü Cr. 1:1",
			"Norü. taxre ga to ga popera ga ãẽ̱xgacügüchiga ümatüxü̃ 1:1",
			"Norü. Cr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (tca)", () => {
		assert.equal(p.parse("1 ga to ga popera ga ãẽ̱xgacügüchiga ümatüxü̃ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Cr. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ga to ga popera ga ãẽ̱xgacügüchiga ümatüxü̃ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Cr. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃ ga to ga popera ga ãẽ̱xgacügüchiga ümatüxü̃ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃ Cr. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃. ga to ga popera ga ãẽ̱xgacügüchiga ümatüxü̃ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃. Cr. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (tca)", () => {
		const samples = [
			"1 ga to ga popera ga ãẽ̱xgacügüchiga ümatüxü̃ 1:1",
			"1 Cr. 1:1",
			"1. ga to ga popera ga ãẽ̱xgacügüchiga ümatüxü̃ 1:1",
			"1. Cr. 1:1",
			"Nüxíraxü̃xü̃ ga to ga popera ga ãẽ̱xgacügüchiga ümatüxü̃ 1:1",
			"Nüxíraxü̃xü̃ Cr. 1:1",
			"Nüxíraxü̃xü̃. ga to ga popera ga ãẽ̱xgacügüchiga ümatüxü̃ 1:1",
			"Nüxíraxü̃xü̃. Cr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (tca)", () => {
		assert.equal(p.parse("1 ga popera ga ãẽ̱xgacügüchiga 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 R. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ga popera ga ãẽ̱xgacügüchiga 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. R. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃ ga popera ga ãẽ̱xgacügüchiga 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃ R. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃. ga popera ga ãẽ̱xgacügüchiga 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃. R. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (tca)", () => {
		const samples = [
			"1 ga popera ga ãẽ̱xgacügüchiga 1:1",
			"1 R. 1:1",
			"1. ga popera ga ãẽ̱xgacügüchiga 1:1",
			"1. R. 1:1",
			"Nüxíraxü̃xü̃ ga popera ga ãẽ̱xgacügüchiga 1:1",
			"Nüxíraxü̃xü̃ R. 1:1",
			"Nüxíraxü̃xü̃. ga popera ga ãẽ̱xgacügüchiga 1:1",
			"Nüxíraxü̃xü̃. R. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (tca)", () => {
		assert.equal(p.parse("Édra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esd. 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (tca)", () => {
		const samples = [
			"Édra 1:1",
			"Esd. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (tca)", () => {
		assert.equal(p.parse("Neemía 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (tca)", () => {
		const samples = [
			"Neemía 1:1",
			"Neh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (tca)", () => {
		assert.equal(p.parse("Est. 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ité 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (tca)", () => {
		const samples = [
			"Est. 1:1",
			"Ité 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (tca)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Yox 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (tca)", () => {
		const samples = [
			"Job 1:1",
			"Yox 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (tca)", () => {
		assert.equal(p.parse("Wiyaegü 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sal. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (tca)", () => {
		const samples = [
			"Wiyaegü 1:1",
			"Sal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (tca)", () => {
		assert.equal(p.parse("Ucu̱xẽgüchiga 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pr. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (tca)", () => {
		const samples = [
			"Ucu̱xẽgüchiga 1:1",
			"Pr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (tca)", () => {
		assert.equal(p.parse("Ngu̱xẽẽtaeruü̃arü ore 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ec. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (tca)", () => {
		const samples = [
			"Ngu̱xẽẽtaeruü̃arü ore 1:1",
			"Ec. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (tca)", () => {
		assert.equal(p.parse("Charumóü̃arü wiyae 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Cnt. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (tca)", () => {
		const samples = [
			"Charumóü̃arü wiyae 1:1",
			"Cnt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (tca)", () => {
		assert.equal(p.parse("Yeremía 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jr. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (tca)", () => {
		const samples = [
			"Yeremía 1:1",
			"Jr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (tca)", () => {
		assert.equal(p.parse("Echequié 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (tca)", () => {
		const samples = [
			"Echequié 1:1",
			"Ez. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (tca)", () => {
		assert.equal(p.parse("Danié 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dn. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (tca)", () => {
		const samples = [
			"Danié 1:1",
			"Dn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (tca)", () => {
		assert.equal(p.parse("Ochéa 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Os. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (tca)", () => {
		const samples = [
			"Ochéa 1:1",
			"Os. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (tca)", () => {
		assert.equal(p.parse("Jl. 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yoé 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (tca)", () => {
		const samples = [
			"Jl. 1:1",
			"Yoé 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (tca)", () => {
		assert.equal(p.parse("Amúx 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (tca)", () => {
		const samples = [
			"Amúx 1:1",
			"Am. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (tca)", () => {
		assert.equal(p.parse("Abdía 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (tca)", () => {
		const samples = [
			"Abdía 1:1",
			"Abd. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (tca)", () => {
		assert.equal(p.parse("Jon. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yoná 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (tca)", () => {
		const samples = [
			"Jon. 1:1",
			"Yoná 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (tca)", () => {
		assert.equal(p.parse("Miquéa 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mi. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (tca)", () => {
		const samples = [
			"Miquéa 1:1",
			"Mi. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (tca)", () => {
		assert.equal(p.parse("Naúü̃ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (tca)", () => {
		const samples = [
			"Naúü̃ 1:1",
			"Nah. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (tca)", () => {
		assert.equal(p.parse("Abacú 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (tca)", () => {
		const samples = [
			"Abacú 1:1",
			"Hab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (tca)", () => {
		assert.equal(p.parse("Chofonía 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (tca)", () => {
		const samples = [
			"Chofonía 1:1",
			"Sof. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (tca)", () => {
		assert.equal(p.parse("Aguéu 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (tca)", () => {
		const samples = [
			"Aguéu 1:1",
			"Hag. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (tca)", () => {
		assert.equal(p.parse("Chacaría 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zac. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (tca)", () => {
		const samples = [
			"Chacaría 1:1",
			"Zac. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (tca)", () => {
		assert.equal(p.parse("Maraquía 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (tca)", () => {
		const samples = [
			"Maraquía 1:1",
			"Mal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tca)", () => {
		assert.equal(p.parse("Ore i mexü̃ ga Matéu ümatüxü̃ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tca)", () => {
		const samples = [
			"Ore i mexü̃ ga Matéu ümatüxü̃ 1:1",
			"Mt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tca)", () => {
		assert.equal(p.parse("Ore i mexü̃ ga Márcu ümatüxü̃ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mr. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tca)", () => {
		const samples = [
			"Ore i mexü̃ ga Márcu ümatüxü̃ 1:1",
			"Mr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tca)", () => {
		assert.equal(p.parse("Ore i mexü̃ ga Luca ümatüxü̃ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lc. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tca)", () => {
		const samples = [
			"Ore i mexü̃ ga Luca ümatüxü̃ 1:1",
			"Lc. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tca)", () => {
		assert.equal(p.parse("Norü tomaepü̱x ga popera ga Cuáü̃ ümatüxü̃ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tca)", () => {
		const samples = [
			"Norü tomaepü̱x ga popera ga Cuáü̃ ümatüxü̃ 1:1",
			"3 Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tca)", () => {
		assert.equal(p.parse("2 taxre ga popera ga Cuáü̃ ümatüxü̃ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. taxre ga popera ga Cuáü̃ ümatüxü̃ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jn. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Norü taxre ga popera ga Cuáü̃ ümatüxü̃ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Norü Jn. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Norü. taxre ga popera ga Cuáü̃ ümatüxü̃ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Norü. Jn. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tca)", () => {
		const samples = [
			"2 taxre ga popera ga Cuáü̃ ümatüxü̃ 1:1",
			"2 Jn. 1:1",
			"2. taxre ga popera ga Cuáü̃ ümatüxü̃ 1:1",
			"2. Jn. 1:1",
			"Norü taxre ga popera ga Cuáü̃ ümatüxü̃ 1:1",
			"Norü Jn. 1:1",
			"Norü. taxre ga popera ga Cuáü̃ ümatüxü̃ 1:1",
			"Norü. Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tca)", () => {
		assert.equal(p.parse("1 ga popera ga Cuáü̃ ümatüxü̃ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ga popera ga Cuáü̃ ümatüxü̃ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jn. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃ ga popera ga Cuáü̃ ümatüxü̃ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃ Jn. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃. ga popera ga Cuáü̃ ümatüxü̃ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃. Jn. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tca)", () => {
		const samples = [
			"1 ga popera ga Cuáü̃ ümatüxü̃ 1:1",
			"1 Jn. 1:1",
			"1. ga popera ga Cuáü̃ ümatüxü̃ 1:1",
			"1. Jn. 1:1",
			"Nüxíraxü̃xü̃ ga popera ga Cuáü̃ ümatüxü̃ 1:1",
			"Nüxíraxü̃xü̃ Jn. 1:1",
			"Nüxíraxü̃xü̃. ga popera ga Cuáü̃ ümatüxü̃ 1:1",
			"Nüxíraxü̃xü̃. Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tca)", () => {
		assert.equal(p.parse("Ore i mexü̃ ga Cuáü̃ ümatüxü̃ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tca)", () => {
		const samples = [
			"Ore i mexü̃ ga Cuáü̃ ümatüxü̃ 1:1",
			"Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tca)", () => {
		assert.equal(p.parse("Ngechuchuarü ngúexü̃gü ga yamugüxü̃arü puracüchiga 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hch. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tca)", () => {
		const samples = [
			"Ngechuchuarü ngúexü̃gü ga yamugüxü̃arü puracüchiga 1:1",
			"Hch. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tca)", () => {
		assert.equal(p.parse("Popera ga Rómawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ro. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tca)", () => {
		const samples = [
			"Popera ga Rómawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"Ro. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tca)", () => {
		assert.equal(p.parse("2 taxre ga popera ga Coríntiuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Co. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. taxre ga popera ga Coríntiuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Co. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Norü taxre ga popera ga Coríntiuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Norü Co. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Norü. taxre ga popera ga Coríntiuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Norü. Co. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tca)", () => {
		const samples = [
			"2 taxre ga popera ga Coríntiuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"2 Co. 1:1",
			"2. taxre ga popera ga Coríntiuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"2. Co. 1:1",
			"Norü taxre ga popera ga Coríntiuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"Norü Co. 1:1",
			"Norü. taxre ga popera ga Coríntiuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"Norü. Co. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tca)", () => {
		assert.equal(p.parse("1 ga popera ga Coríntiuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Co. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ga popera ga Coríntiuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Co. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃ ga popera ga Coríntiuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃ Co. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃. ga popera ga Coríntiuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃. Co. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tca)", () => {
		const samples = [
			"1 ga popera ga Coríntiuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"1 Co. 1:1",
			"1. ga popera ga Coríntiuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"1. Co. 1:1",
			"Nüxíraxü̃xü̃ ga popera ga Coríntiuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"Nüxíraxü̃xü̃ Co. 1:1",
			"Nüxíraxü̃xü̃. ga popera ga Coríntiuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"Nüxíraxü̃xü̃. Co. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tca)", () => {
		assert.equal(p.parse("Popera ga Coróchawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tca)", () => {
		const samples = [
			"Popera ga Coróchawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"Col. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tca)", () => {
		assert.equal(p.parse("Popera ga Gárataanewa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gá. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tca)", () => {
		const samples = [
			"Popera ga Gárataanewa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"Gá. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tca)", () => {
		assert.equal(p.parse("Popera ga Epéchiuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tca)", () => {
		const samples = [
			"Popera ga Epéchiuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"Ef. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tca)", () => {
		assert.equal(p.parse("Popera ga Pirípuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tca)", () => {
		const samples = [
			"Popera ga Pirípuwa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"Fil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tca)", () => {
		assert.equal(p.parse("2 taxre ga popera ga Techarónicawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ts. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. taxre ga popera ga Techarónicawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ts. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Norü taxre ga popera ga Techarónicawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Norü Ts. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Norü. taxre ga popera ga Techarónicawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Norü. Ts. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tca)", () => {
		const samples = [
			"2 taxre ga popera ga Techarónicawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"2 Ts. 1:1",
			"2. taxre ga popera ga Techarónicawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"2. Ts. 1:1",
			"Norü taxre ga popera ga Techarónicawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"Norü Ts. 1:1",
			"Norü. taxre ga popera ga Techarónicawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"Norü. Ts. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tca)", () => {
		assert.equal(p.parse("1 ga popera ga Techarónicawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ts. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ga popera ga Techarónicawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ts. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃ ga popera ga Techarónicawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃ Ts. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃. ga popera ga Techarónicawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃. Ts. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tca)", () => {
		const samples = [
			"1 ga popera ga Techarónicawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"1 Ts. 1:1",
			"1. ga popera ga Techarónicawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"1. Ts. 1:1",
			"Nüxíraxü̃xü̃ ga popera ga Techarónicawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"Nüxíraxü̃xü̃ Ts. 1:1",
			"Nüxíraxü̃xü̃. ga popera ga Techarónicawa yexmagüxü̃ ga yaxõgüxü̃tanüwa namuxü̃ ga Pauru 1:1",
			"Nüxíraxü̃xü̃. Ts. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tca)", () => {
		assert.equal(p.parse("2 taxre ga popera ga Timutéuca̱x naxümatüxü̃ ga Pauru 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. taxre ga popera ga Timutéuca̱x naxümatüxü̃ ga Pauru 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Norü taxre ga popera ga Timutéuca̱x naxümatüxü̃ ga Pauru 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Norü Ti. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Norü. taxre ga popera ga Timutéuca̱x naxümatüxü̃ ga Pauru 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Norü. Ti. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tca)", () => {
		const samples = [
			"2 taxre ga popera ga Timutéuca̱x naxümatüxü̃ ga Pauru 1:1",
			"2 Ti. 1:1",
			"2. taxre ga popera ga Timutéuca̱x naxümatüxü̃ ga Pauru 1:1",
			"2. Ti. 1:1",
			"Norü taxre ga popera ga Timutéuca̱x naxümatüxü̃ ga Pauru 1:1",
			"Norü Ti. 1:1",
			"Norü. taxre ga popera ga Timutéuca̱x naxümatüxü̃ ga Pauru 1:1",
			"Norü. Ti. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tca)", () => {
		assert.equal(p.parse("1 ga popera ga Timutéuca̱x naxümatüxü̃ ga Pauru 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ga popera ga Timutéuca̱x naxümatüxü̃ ga Pauru 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃ ga popera ga Timutéuca̱x naxümatüxü̃ ga Pauru 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃ Ti. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃. ga popera ga Timutéuca̱x naxümatüxü̃ ga Pauru 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃. Ti. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tca)", () => {
		const samples = [
			"1 ga popera ga Timutéuca̱x naxümatüxü̃ ga Pauru 1:1",
			"1 Ti. 1:1",
			"1. ga popera ga Timutéuca̱x naxümatüxü̃ ga Pauru 1:1",
			"1. Ti. 1:1",
			"Nüxíraxü̃xü̃ ga popera ga Timutéuca̱x naxümatüxü̃ ga Pauru 1:1",
			"Nüxíraxü̃xü̃ Ti. 1:1",
			"Nüxíraxü̃xü̃. ga popera ga Timutéuca̱x naxümatüxü̃ ga Pauru 1:1",
			"Nüxíraxü̃xü̃. Ti. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tca)", () => {
		assert.equal(p.parse("Popera ga Títoca̱x naxümatüxü̃ ga Pauru 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tca)", () => {
		const samples = [
			"Popera ga Títoca̱x naxümatüxü̃ ga Pauru 1:1",
			"Tit. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tca)", () => {
		assert.equal(p.parse("Popera ga Filemúü̃ca̱x naxümatüxü̃ ga Pauru 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tca)", () => {
		const samples = [
			"Popera ga Filemúü̃ca̱x naxümatüxü̃ ga Pauru 1:1",
			"Flm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tca)", () => {
		assert.equal(p.parse("Popera ga Yudíugü ga yaxõgüxü̃ca̱x ümatüxü̃ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("He. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tca)", () => {
		const samples = [
			"Popera ga Yudíugü ga yaxõgüxü̃ca̱x ümatüxü̃ 1:1",
			"He. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tca)", () => {
		assert.equal(p.parse("Popera ga Chantiágu ümatüxü̃ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Stg. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tca)", () => {
		const samples = [
			"Popera ga Chantiágu ümatüxü̃ 1:1",
			"Stg. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tca)", () => {
		assert.equal(p.parse("2 taxre ga popera ga Pedru ümatüxü̃ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pe. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. taxre ga popera ga Pedru ümatüxü̃ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pe. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Norü taxre ga popera ga Pedru ümatüxü̃ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Norü Pe. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Norü. taxre ga popera ga Pedru ümatüxü̃ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Norü. Pe. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tca)", () => {
		const samples = [
			"2 taxre ga popera ga Pedru ümatüxü̃ 1:1",
			"2 Pe. 1:1",
			"2. taxre ga popera ga Pedru ümatüxü̃ 1:1",
			"2. Pe. 1:1",
			"Norü taxre ga popera ga Pedru ümatüxü̃ 1:1",
			"Norü Pe. 1:1",
			"Norü. taxre ga popera ga Pedru ümatüxü̃ 1:1",
			"Norü. Pe. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tca)", () => {
		assert.equal(p.parse("1 ga popera ga Pedru ümatüxü̃ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pe. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ga popera ga Pedru ümatüxü̃ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pe. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃ ga popera ga Pedru ümatüxü̃ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃ Pe. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃. ga popera ga Pedru ümatüxü̃ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Nüxíraxü̃xü̃. Pe. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tca)", () => {
		const samples = [
			"1 ga popera ga Pedru ümatüxü̃ 1:1",
			"1 Pe. 1:1",
			"1. ga popera ga Pedru ümatüxü̃ 1:1",
			"1. Pe. 1:1",
			"Nüxíraxü̃xü̃ ga popera ga Pedru ümatüxü̃ 1:1",
			"Nüxíraxü̃xü̃ Pe. 1:1",
			"Nüxíraxü̃xü̃. ga popera ga Pedru ümatüxü̃ 1:1",
			"Nüxíraxü̃xü̃. Pe. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tca)", () => {
		assert.equal(p.parse("Popera ga Yúda ümatüxü̃ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tca)", () => {
		const samples = [
			"Popera ga Yúda ümatüxü̃ 1:1",
			"Jud. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tca)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tca)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ga popera ga Cuáü̃ ümatüxü̃ - Norü tomaepü̱x ga popera ga Cuáü̃ ümatüxü̃").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ga popera ga Cuáü̃ ümatüxü̃ – Norü tomaepü̱x ga popera ga Cuáü̃ ümatüxü̃").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ga popera ga Cuáü̃ ümatüxü̃ — Norü tomaepü̱x ga popera ga Cuáü̃ ümatüxü̃").osis(), "1John.1-3John.1");
	});
});
