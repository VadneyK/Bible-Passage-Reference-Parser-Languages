import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/chr.js";

describe("Localized book Rev (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (chr)", () => {
		assert.equal(p.parse("Ꮳꮒ Ꮔꮝꮫ Ꭰꮵꮎꮔꭺꮻꮞꮈꭲ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (chr)", () => {
		const samples = [
			"Ꮳꮒ Ꮔꮝꮫ Ꭰꮵꮎꮔꭺꮻꮞꮈꭲ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (chr)", () => {
		assert.equal(p.parse("Ꭳꮝꮫ Ꭷꮓꭾꮫ Ꮉꮪ Ꭴꮼꮺꮃꮕꭿ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (chr)", () => {
		const samples = [
			"Ꭳꮝꮫ Ꭷꮓꭾꮫ Ꮉꮪ Ꭴꮼꮺꮃꮕꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (chr)", () => {
		assert.equal(p.parse("Ꭳꮝꮫ Ꭷꮓꭾꮫ Ꮉꭶ Ꭴꮼꮺꮃꮕꭿ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (chr)", () => {
		const samples = [
			"Ꭳꮝꮫ Ꭷꮓꭾꮫ Ꮉꭶ Ꭴꮼꮺꮃꮕꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (chr)", () => {
		assert.equal(p.parse("Ꭳꮝꮫ Ꭷꮓꭾꮫ Ꮇꭶ Ꭴꮼꮺꮃꮕꭿ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (chr)", () => {
		const samples = [
			"Ꭳꮝꮫ Ꭷꮓꭾꮫ Ꮇꭶ Ꭴꮼꮺꮃꮕꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (chr)", () => {
		assert.equal(p.parse("Ꮳꮒ Ꭲꭼᏹᏹ Ꭴꮼꮺꮃꮕꭿ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (chr)", () => {
		const samples = [
			"Ꮳꮒ Ꭲꭼᏹᏹ Ꭴꮼꮺꮃꮕꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (chr)", () => {
		assert.equal(p.parse("Ꮳꮒ Ꮤꮅꮑ Ꭴꮼꮺꮃꮕꭿ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (chr)", () => {
		const samples = [
			"Ꮳꮒ Ꮤꮅꮑ Ꭴꮼꮺꮃꮕꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (chr)", () => {
		assert.equal(p.parse("Ꮳꮒ Ꮶꭲꮑ Ꭴꮼꮺꮃꮕꭿ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (chr)", () => {
		const samples = [
			"Ꮳꮒ Ꮶꭲꮑ Ꭴꮼꮺꮃꮕꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (chr)", () => {
		assert.equal(p.parse("Ꭳꮝꮫ Ꭷꮓꭾꮫ Ꮳꮒ Ꭴꮼꮺꮃꮕꭿ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (chr)", () => {
		const samples = [
			"Ꭳꮝꮫ Ꭷꮓꭾꮫ Ꮳꮒ Ꭴꮼꮺꮃꮕꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (chr)", () => {
		assert.equal(p.parse("Ꭸꮵꮕꮟꮫ Ꮔꮎꮫꮑꮅꮩꮈꭲ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (chr)", () => {
		const samples = [
			"Ꭸꮵꮕꮟꮫ Ꮔꮎꮫꮑꮅꮩꮈꭲ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (chr)", () => {
		assert.equal(p.parse("Ꮙꮃ Ꮆꮋ Ꭰꮑꭿ Ꮷꮼꮺꮃꮑꮈꭿ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (chr)", () => {
		const samples = [
			"Ꮙꮃ Ꮆꮋ Ꭰꮑꭿ Ꮷꮼꮺꮃꮑꮈꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (chr)", () => {
		assert.equal(p.parse("Ꭺꮅꮒꮧᏹ Ꭰꮑꭿ Ꭲꭼᏹᏹ Ꭸꭺꮺꮃꮑꮈꭿ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (chr)", () => {
		const samples = [
			"Ꭺꮅꮒꮧᏹ Ꭰꮑꭿ Ꭲꭼᏹᏹ Ꭸꭺꮺꮃꮑꮈꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (chr)", () => {
		assert.equal(p.parse("Ꭺꮅꮒꮧᏹ Ꭰꮑꭿ Ꮤꮅꮑ Ꭸꭺꮺꮃꮑꮈꭿ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (chr)", () => {
		const samples = [
			"Ꭺꮅꮒꮧᏹ Ꭰꮑꭿ Ꮤꮅꮑ Ꭸꭺꮺꮃꮑꮈꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (chr)", () => {
		assert.equal(p.parse("Ꮙꮃ Ꭺꮆꮟ Ꭰꮑꭿ Ꮷꮼꮺꮃꮑꮈꭿ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (chr)", () => {
		const samples = [
			"Ꮙꮃ Ꭺꮆꮟ Ꭰꮑꭿ Ꮷꮼꮺꮃꮑꮈꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (chr)", () => {
		assert.equal(p.parse("Ꮙꮃ Ꭸꮄꮟᏹ Ꭰꮑꭿ Ꮷꮼꮺꮃꮑꮈꭿ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (chr)", () => {
		const samples = [
			"Ꮙꮃ Ꭸꮄꮟᏹ Ꭰꮑꭿ Ꮷꮼꮺꮃꮑꮈꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (chr)", () => {
		assert.equal(p.parse("Ꮙꮃ Ꭱꮘꮜ Ꭰꮑꭿ Ꮷꮼꮺꮃꮑꮈꭿ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (chr)", () => {
		const samples = [
			"Ꮙꮃ Ꭱꮘꮜ Ꭰꮑꭿ Ꮷꮼꮺꮃꮑꮈꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (chr)", () => {
		assert.equal(p.parse("Ꮙꮃ Ꮘꮅꭹᏹ Ꭰꮑꭿ Ꮷꮼꮺꮃꮑꮈꭿ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (chr)", () => {
		const samples = [
			"Ꮙꮃ Ꮘꮅꭹᏹ Ꭰꮑꭿ Ꮷꮼꮺꮃꮑꮈꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (chr)", () => {
		assert.equal(p.parse("Ꮙꮃ Ꮥꮟꮆꮒꭶ Ꭰꮑꭿ Ꭲꭼᏹᏹ Ꮷꮼꮺꮃꮑꮈꭿ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (chr)", () => {
		const samples = [
			"Ꮙꮃ Ꮥꮟꮆꮒꭶ Ꭰꮑꭿ Ꭲꭼᏹᏹ Ꮷꮼꮺꮃꮑꮈꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (chr)", () => {
		assert.equal(p.parse("Ꮙꮃ Ꮥꮟꮆꮒꭶ Ꭰꮑꭿ Ꮤꮅꮑ Ꮷꮼꮺꮃꮑꮈꭿ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (chr)", () => {
		const samples = [
			"Ꮙꮃ Ꮥꮟꮆꮒꭶ Ꭰꮑꭿ Ꮤꮅꮑ Ꮷꮼꮺꮃꮑꮈꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (chr)", () => {
		assert.equal(p.parse("Ꮙꮃ Ꮷꮼꮺꮃꮕꭿ Ꭲꭼᏹᏹ Ꮧꮉꮧ Ꮷꮼꮺꮃꮑꮈꭿ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (chr)", () => {
		const samples = [
			"Ꮙꮃ Ꮷꮼꮺꮃꮕꭿ Ꭲꭼᏹᏹ Ꮧꮉꮧ Ꮷꮼꮺꮃꮑꮈꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (chr)", () => {
		assert.equal(p.parse("Ꮙꮃ Ꮷꮼꮺꮃꮕꭿ Ꮤꮅꮑ Ꮧꮉꮧ Ꮷꮼꮺꮃꮑꮈꭿ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (chr)", () => {
		const samples = [
			"Ꮙꮃ Ꮷꮼꮺꮃꮕꭿ Ꮤꮅꮑ Ꮧꮉꮧ Ꮷꮼꮺꮃꮑꮈꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (chr)", () => {
		assert.equal(p.parse("Ꮙꮃ Ꮣꮣꮟ Ꭴꮼꮺꮃꮑꮈꭿ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (chr)", () => {
		const samples = [
			"Ꮙꮃ Ꮣꮣꮟ Ꭴꮼꮺꮃꮑꮈꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (chr)", () => {
		assert.equal(p.parse("Ꮙꮃ Ꮖꮅꮉꮒ Ꭴꮼꮺꮃꮑꮈꭿ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (chr)", () => {
		const samples = [
			"Ꮙꮃ Ꮖꮅꮉꮒ Ꭴꮼꮺꮃꮑꮈꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (chr)", () => {
		assert.equal(p.parse("Ꮙꮃ Ꭰꮒꮘꮇ Ꮷꮼꮺꮃꮑꮈꭿ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (chr)", () => {
		const samples = [
			"Ꮙꮃ Ꭰꮒꮘꮇ Ꮷꮼꮺꮃꮑꮈꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (chr)", () => {
		assert.equal(p.parse("Ꮵꮋ Ꭴꮼꮺꮃꮕꭿ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (chr)", () => {
		const samples = [
			"Ꮵꮋ Ꭴꮼꮺꮃꮕꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (chr)", () => {
		assert.equal(p.parse("Ꮘꮣ Ꭲꭼᏹᏹ Ꭴꮼꮺꮃꮕꭿ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (chr)", () => {
		const samples = [
			"Ꮘꮣ Ꭲꭼᏹᏹ Ꭴꮼꮺꮃꮕꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (chr)", () => {
		assert.equal(p.parse("Ꮘꮣ Ꮤꮅꮑ Ꭴꮼꮺꮃꮕꭿ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (chr)", () => {
		const samples = [
			"Ꮘꮣ Ꮤꮅꮑ Ꭴꮼꮺꮃꮕꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (chr)", () => {
		assert.equal(p.parse("Ꮷꮣꮟ Ꭴꮼꮺꮃꮕꭿ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (chr)", () => {
		const samples = [
			"Ꮷꮣꮟ Ꭴꮼꮺꮃꮕꭿ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (chr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (chr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Ꮳꮒ Ꭲꭼᏹᏹ Ꭴꮼꮺꮃꮕꭿ - Ꮳꮒ Ꮶꭲꮑ Ꭴꮼꮺꮃꮕꭿ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Ꮳꮒ Ꭲꭼᏹᏹ Ꭴꮼꮺꮃꮕꭿ – Ꮳꮒ Ꮶꭲꮑ Ꭴꮼꮺꮃꮕꭿ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Ꮳꮒ Ꭲꭼᏹᏹ Ꭴꮼꮺꮃꮕꭿ — Ꮳꮒ Ꮶꭲꮑ Ꭴꮼꮺꮃꮕꭿ").osis(), "1John.1-3John.1");
	});
});
