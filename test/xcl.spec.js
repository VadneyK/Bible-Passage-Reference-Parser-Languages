import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/xcl.js";

describe("Localized book Gen (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (xcl)", () => {
		assert.equal(p.parse("Ծնունդք 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (xcl)", () => {
		const samples = [
			"Ծնունդք 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (xcl)", () => {
		assert.equal(p.parse("Ելք 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (xcl)", () => {
		const samples = [
			"Ելք 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (xcl)", () => {
		assert.equal(p.parse("Ղեւտական 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (xcl)", () => {
		const samples = [
			"Ղեւտական 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (xcl)", () => {
		assert.equal(p.parse("Թիւք 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (xcl)", () => {
		const samples = [
			"Թիւք 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (xcl)", () => {
		assert.equal(p.parse("Ողբք 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (xcl)", () => {
		const samples = [
			"Ողբք 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (xcl)", () => {
		assert.equal(p.parse("Սրբոյն Յովհաննու Առաքելոյ Եւ Աստուածաբան Աւետարանչի՝՝ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (xcl)", () => {
		const samples = [
			"Սրբոյն Յովհաննու Առաքելոյ Եւ Աստուածաբան Աւետարանչի՝՝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (xcl)", () => {
		assert.equal(p.parse("Երկրորդումն Օրինաց 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (xcl)", () => {
		const samples = [
			"Երկրորդումն Օրինաց 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (xcl)", () => {
		assert.equal(p.parse("Գիրք Յեսուայ Որդւոյ Նաւեայ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (xcl)", () => {
		const samples = [
			"Գիրք Յեսուայ Որդւոյ Նաւեայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (xcl)", () => {
		assert.equal(p.parse("Դատաւորք 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (xcl)", () => {
		const samples = [
			"Դատաւորք 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (xcl)", () => {
		assert.equal(p.parse("Հռութ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (xcl)", () => {
		const samples = [
			"Հռութ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (xcl)", () => {
		assert.equal(p.parse("Մարգարէութիւն Եսայեայ 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (xcl)", () => {
		const samples = [
			"Մարգարէութիւն Եսայեայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (xcl)", () => {
		assert.equal(p.parse("Թագաւորութեանց Առաջին 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (xcl)", () => {
		const samples = [
			"Թագաւորութեանց Առաջին 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (xcl)", () => {
		assert.equal(p.parse("Թագաւորութեանց Երկրորդ 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (xcl)", () => {
		const samples = [
			"Թագաւորութեանց Երկրորդ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (xcl)", () => {
		assert.equal(p.parse("Թագաւորութեանց Երրորդ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (xcl)", () => {
		const samples = [
			"Թագաւորութեանց Երրորդ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (xcl)", () => {
		assert.equal(p.parse("Թագաւորութեանց Չորրորդ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (xcl)", () => {
		const samples = [
			"Թագաւորութեանց Չորրորդ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (xcl)", () => {
		assert.equal(p.parse("Մնացորդաց Առաջին 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (xcl)", () => {
		const samples = [
			"Մնացորդաց Առաջին 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (xcl)", () => {
		assert.equal(p.parse("Մնացորդաց Երկրորդ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (xcl)", () => {
		const samples = [
			"Մնացորդաց Երկրորդ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (xcl)", () => {
		assert.equal(p.parse("Եզր 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (xcl)", () => {
		const samples = [
			"Եզր 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (xcl)", () => {
		assert.equal(p.parse("Գիրք Նէեմեայ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (xcl)", () => {
		const samples = [
			"Գիրք Նէեմեայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (xcl)", () => {
		assert.equal(p.parse("Գիրք Յոբայ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (xcl)", () => {
		const samples = [
			"Գիրք Յոբայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (xcl)", () => {
		assert.equal(p.parse("Գիրք Սաղմոսաց 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (xcl)", () => {
		const samples = [
			"Գիրք Սաղմոսաց 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (xcl)", () => {
		assert.equal(p.parse("Առակք Սողոմոնի 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (xcl)", () => {
		const samples = [
			"Առակք Սողոմոնի 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (xcl)", () => {
		assert.equal(p.parse("Ժողովօղ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (xcl)", () => {
		const samples = [
			"Ժողովօղ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (xcl)", () => {
		assert.equal(p.parse("Երգ Երգոց Օրհնութիւն Օրհնութեանց 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (xcl)", () => {
		const samples = [
			"Երգ Երգոց Օրհնութիւն Օրհնութեանց 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (xcl)", () => {
		assert.equal(p.parse("Մարգարէութիւն Երեմեայ 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (xcl)", () => {
		const samples = [
			"Մարգարէութիւն Երեմեայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (xcl)", () => {
		assert.equal(p.parse("Մարգարէութիւն Եզեկիելի 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (xcl)", () => {
		const samples = [
			"Մարգարէութիւն Եզեկիելի 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (xcl)", () => {
		assert.equal(p.parse("Մարգարէութիւն Ովսեայ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (xcl)", () => {
		const samples = [
			"Մարգարէութիւն Ովսեայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (xcl)", () => {
		assert.equal(p.parse("Մարգարէութիւն Յովելայ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (xcl)", () => {
		const samples = [
			"Մարգարէութիւն Յովելայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (xcl)", () => {
		assert.equal(p.parse("Մարգարէութիւն Ամովսայ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (xcl)", () => {
		const samples = [
			"Մարգարէութիւն Ամովսայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (xcl)", () => {
		assert.equal(p.parse("Մարգարէութիւն Աբդիու 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (xcl)", () => {
		const samples = [
			"Մարգարէութիւն Աբդիու 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (xcl)", () => {
		assert.equal(p.parse("Մարգարէութիւն Յովնանու 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (xcl)", () => {
		const samples = [
			"Մարգարէութիւն Յովնանու 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (xcl)", () => {
		assert.equal(p.parse("Մարգարէութիւն Միքիայ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (xcl)", () => {
		const samples = [
			"Մարգարէութիւն Միքիայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (xcl)", () => {
		assert.equal(p.parse("Մարգարէութիւն Նաւումայ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (xcl)", () => {
		const samples = [
			"Մարգարէութիւն Նաւումայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (xcl)", () => {
		assert.equal(p.parse("Մարգարէութիւն Ամբակումայ 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (xcl)", () => {
		const samples = [
			"Մարգարէութիւն Ամբակումայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (xcl)", () => {
		assert.equal(p.parse("Մարգարէութիւն Սոփոնիայ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (xcl)", () => {
		const samples = [
			"Մարգարէութիւն Սոփոնիայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (xcl)", () => {
		assert.equal(p.parse("Մարգարէութիւն Անգեայ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (xcl)", () => {
		const samples = [
			"Մարգարէութիւն Անգեայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (xcl)", () => {
		assert.equal(p.parse("Մարգարէութիւն Զաքարեայ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (xcl)", () => {
		const samples = [
			"Մարգարէութիւն Զաքարեայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (xcl)", () => {
		assert.equal(p.parse("Մարգարէութիւն Մաղաքիայ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (xcl)", () => {
		const samples = [
			"Մարգարէութիւն Մաղաքիայ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (xcl)", () => {
		assert.equal(p.parse("Աւետարան Ըստ Մատթէոսի 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (xcl)", () => {
		const samples = [
			"Աւետարան Ըստ Մատթէոսի 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (xcl)", () => {
		assert.equal(p.parse("Աւետարան Ըստ Մարկոսի 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (xcl)", () => {
		const samples = [
			"Աւետարան Ըստ Մարկոսի 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (xcl)", () => {
		assert.equal(p.parse("Աւետարան Ըստ Ղուկասու 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (xcl)", () => {
		const samples = [
			"Աւետարան Ըստ Ղուկասու 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (xcl)", () => {
		assert.equal(p.parse("Յովհաննու Առաջին՝՝ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (xcl)", () => {
		const samples = [
			"Յովհաննու Առաջին՝՝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (xcl)", () => {
		assert.equal(p.parse("Յովհաննու Երկրորդ՝՝ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (xcl)", () => {
		const samples = [
			"Յովհաննու Երկրորդ՝՝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (xcl)", () => {
		assert.equal(p.parse("Յովհաննու Երրորդ՝՝ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (xcl)", () => {
		const samples = [
			"Յովհաննու Երրորդ՝՝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (xcl)", () => {
		assert.equal(p.parse("Աւետարան Ըստ Յովհաննու 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (xcl)", () => {
		const samples = [
			"Աւետարան Ըստ Յովհաննու 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (xcl)", () => {
		assert.equal(p.parse("Գործք Առաքելոց 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (xcl)", () => {
		const samples = [
			"Գործք Առաքելոց 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (xcl)", () => {
		assert.equal(p.parse("Պաւղոսի Առաքելոյ Առ Հռովմայեցիս Թուղթ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (xcl)", () => {
		const samples = [
			"Պաւղոսի Առաքելոյ Առ Հռովմայեցիս Թուղթ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (xcl)", () => {
		assert.equal(p.parse("Առ Կորնթացիս Առաջին Թուղթ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (xcl)", () => {
		const samples = [
			"Առ Կորնթացիս Առաջին Թուղթ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (xcl)", () => {
		assert.equal(p.parse("Առ Կորնթացիս Երկրորդ Թուղթ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (xcl)", () => {
		const samples = [
			"Առ Կորնթացիս Երկրորդ Թուղթ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (xcl)", () => {
		assert.equal(p.parse("Առ Կողոսացիս Թուղթ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (xcl)", () => {
		const samples = [
			"Առ Կողոսացիս Թուղթ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (xcl)", () => {
		assert.equal(p.parse("Առ Գաղատացիս Թուղթ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (xcl)", () => {
		const samples = [
			"Առ Գաղատացիս Թուղթ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (xcl)", () => {
		assert.equal(p.parse("Առ Եփեսացիս Թուղթ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (xcl)", () => {
		const samples = [
			"Առ Եփեսացիս Թուղթ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (xcl)", () => {
		assert.equal(p.parse("Առ Փիլիպեցիս Թուղթ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (xcl)", () => {
		const samples = [
			"Առ Փիլիպեցիս Թուղթ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (xcl)", () => {
		assert.equal(p.parse("Առ Թեսաղոնիկեցիս Առաջին Թուղթ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (xcl)", () => {
		const samples = [
			"Առ Թեսաղոնիկեցիս Առաջին Թուղթ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (xcl)", () => {
		assert.equal(p.parse("Առ Թեսաղոնիկեցիս Երկրորդ Թուղթ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (xcl)", () => {
		const samples = [
			"Առ Թեսաղոնիկեցիս Երկրորդ Թուղթ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (xcl)", () => {
		assert.equal(p.parse("Առ Տիմոթէոս Առաջին Թուղթ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (xcl)", () => {
		const samples = [
			"Առ Տիմոթէոս Առաջին Թուղթ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (xcl)", () => {
		assert.equal(p.parse("Առ Տիմոթէոս Երկրորդ Թուղթ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (xcl)", () => {
		const samples = [
			"Առ Տիմոթէոս Երկրորդ Թուղթ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (xcl)", () => {
		assert.equal(p.parse("Առ Տիտոս Թուղթ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (xcl)", () => {
		const samples = [
			"Առ Տիտոս Թուղթ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (xcl)", () => {
		assert.equal(p.parse("Եւ Առ Արքիպպոս Սարկաւագ Եւ Առ Ապփիա Թուղթ՝՝ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (xcl)", () => {
		const samples = [
			"Եւ Առ Արքիպպոս Սարկաւագ Եւ Առ Ապփիա Թուղթ՝՝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (xcl)", () => {
		assert.equal(p.parse("Առ Եբրայեցիս Թուղթ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (xcl)", () => {
		const samples = [
			"Առ Եբրայեցիս Թուղթ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (xcl)", () => {
		assert.equal(p.parse("Սրբոյ Առաքելոյն Յակովբայ Կաթողիկէ՝՝ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (xcl)", () => {
		const samples = [
			"Սրբոյ Առաքելոյն Յակովբայ Կաթողիկէ՝՝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (xcl)", () => {
		assert.equal(p.parse("Պետրոսի Առաջին՝՝ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (xcl)", () => {
		const samples = [
			"Պետրոսի Առաջին՝՝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (xcl)", () => {
		assert.equal(p.parse("Թուղթ Պետրոսի Երկրորդ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (xcl)", () => {
		const samples = [
			"Թուղթ Պետրոսի Երկրորդ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (xcl)", () => {
		assert.equal(p.parse("Թուղթ Յուդայի Առաքելոյ Կաթողիկէ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (xcl)", () => {
		const samples = [
			"Թուղթ Յուդայի Առաքելոյ Կաթողիկէ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (xcl)", () => {
		assert.equal(p.parse("Եսթեր 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (xcl)", () => {
		const samples = [
			"Եսթեր 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (xcl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (xcl)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Յովհաննու Առաջին՝՝ - Յովհաննու Երրորդ՝՝").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Յովհաննու Առաջին՝՝ – Յովհաննու Երրորդ՝՝").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Յովհաննու Առաջին՝՝ — Յովհաննու Երրորդ՝՝").osis(), "1John.1-3John.1");
	});
});
