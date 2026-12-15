import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/cmo.js";

describe("Localized book Gen (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (cmo)", () => {
		assert.equal(p.parse("Nau Ntơm 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("នាវ​នតើម 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("នាវនតើម 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ntơm 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Nnt 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("នន 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (cmo)", () => {
		const samples = [
			"Nau Ntơm 1:1",
			"នាវ​នតើម 1:1",
			"នាវនតើម 1:1",
			"Ntơm 1:1",
			"Nnt 1:1",
			"នន 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (cmo)", () => {
		assert.equal(p.parse("Nau Ngluh Êjipt 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ngluh 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (cmo)", () => {
		const samples = [
			"Nau Ngluh Êjipt 1:1",
			"Ngluh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (cmo)", () => {
		assert.equal(p.parse("Kan Lêvi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lêvi 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (cmo)", () => {
		const samples = [
			"Kan Lêvi 1:1",
			"Lêvi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (cmo)", () => {
		assert.equal(p.parse("Nau Kơp Bunuyh 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kơp 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (cmo)", () => {
		const samples = [
			"Nau Kơp Bunuyh 1:1",
			"Kơp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (cmo)", () => {
		assert.equal(p.parse("Nau Nhĭm Vơl 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Nhĭm Vơl 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (cmo)", () => {
		const samples = [
			"Nau Nhĭm Vơl 1:1",
			"Nhĭm Vơl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (cmo)", () => {
		assert.equal(p.parse("Nau Tâm Mpơl 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("នាវ​តឹម​មពើល 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("នាវតឹមមពើល 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Mpơl 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ntm 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("នតម 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (cmo)", () => {
		const samples = [
			"Nau Tâm Mpơl 1:1",
			"នាវ​តឹម​មពើល 1:1",
			"នាវតឹមមពើល 1:1",
			"Mpơl 1:1",
			"Ntm 1:1",
			"នតម 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (cmo)", () => {
		assert.equal(p.parse("Nau Vay Nkah Tay 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Nkah 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (cmo)", () => {
		const samples = [
			"Nau Vay Nkah Tay 1:1",
			"Nkah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (cmo)", () => {
		assert.equal(p.parse("Yôsuê 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yôs 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (cmo)", () => {
		const samples = [
			"Yôsuê 1:1",
			"Yôs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (cmo)", () => {
		assert.equal(p.parse("Phung Kôranh Phat Dôih 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Phat Dôih 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (cmo)", () => {
		const samples = [
			"Phung Kôranh Phat Dôih 1:1",
			"Phat Dôih 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (cmo)", () => {
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("រូត 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("រត 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (cmo)", () => {
		const samples = [
			"Rut 1:1",
			"រូត 1:1",
			"រត 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (cmo)", () => {
		assert.equal(p.parse("Êsai 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (cmo)", () => {
		const samples = [
			"Êsai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (cmo)", () => {
		assert.equal(p.parse("I Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sa 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sa 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (cmo)", () => {
		const samples = [
			"I Samuel 1:1",
			"I Sa 1:1",
			"I. Samuel 1:1",
			"I. Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (cmo)", () => {
		assert.equal(p.parse("II Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sa 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sa 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (cmo)", () => {
		const samples = [
			"II Samuel 1:1",
			"II Sa 1:1",
			"II. Samuel 1:1",
			"II. Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (cmo)", () => {
		assert.equal(p.parse("I Phung Hađăch 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Hađăch 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Phung Hađăch 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Hađăch 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (cmo)", () => {
		const samples = [
			"I Phung Hađăch 1:1",
			"I Hađăch 1:1",
			"I. Phung Hađăch 1:1",
			"I. Hađăch 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (cmo)", () => {
		assert.equal(p.parse("II Phung Hađăch 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Hađăch 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Phung Hađăch 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Hađăch 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (cmo)", () => {
		const samples = [
			"II Phung Hađăch 1:1",
			"II Hađăch 1:1",
			"II. Phung Hađăch 1:1",
			"II. Hađăch 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (cmo)", () => {
		assert.equal(p.parse("I Nau Rêh Jêng 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Rêh Jêng 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Nau Rêh Jêng 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Rêh Jêng 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (cmo)", () => {
		const samples = [
			"I Nau Rêh Jêng 1:1",
			"I Rêh Jêng 1:1",
			"I. Nau Rêh Jêng 1:1",
			"I. Rêh Jêng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (cmo)", () => {
		assert.equal(p.parse("II Nau Rêh Jêng 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Rêh Jêng 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Nau Rêh Jêng 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Rêh Jêng 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (cmo)", () => {
		const samples = [
			"II Nau Rêh Jêng 1:1",
			"II Rêh Jêng 1:1",
			"II. Nau Rêh Jêng 1:1",
			"II. Rêh Jêng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (cmo)", () => {
		assert.equal(p.parse("Êsra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Êsr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (cmo)", () => {
		const samples = [
			"Êsra 1:1",
			"Êsr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (cmo)", () => {
		assert.equal(p.parse("Nêhêmi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nêh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (cmo)", () => {
		const samples = [
			"Nêhêmi 1:1",
			"Nêh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (cmo)", () => {
		assert.equal(p.parse("Êsther 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Êst 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (cmo)", () => {
		const samples = [
			"Êsther 1:1",
			"Êst 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (cmo)", () => {
		assert.equal(p.parse("Yôp 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (cmo)", () => {
		const samples = [
			"Yôp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (cmo)", () => {
		assert.equal(p.parse("Nau Mprơ Ơm 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Mprơ Ơm 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (cmo)", () => {
		const samples = [
			"Nau Mprơ Ơm 1:1",
			"Mprơ Ơm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (cmo)", () => {
		assert.equal(p.parse("Nau Hôr 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Hôr 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (cmo)", () => {
		const samples = [
			"Nau Hôr 1:1",
			"Hôr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (cmo)", () => {
		assert.equal(p.parse("Nơm Nti 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Nti 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (cmo)", () => {
		const samples = [
			"Nơm Nti 1:1",
			"Nti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (cmo)", () => {
		assert.equal(p.parse("Nau Mprơ Ueh 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Mprơ Ueh 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (cmo)", () => {
		const samples = [
			"Nau Mprơ Ueh 1:1",
			"Mprơ Ueh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (cmo)", () => {
		assert.equal(p.parse("Yêrêmi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yêr 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (cmo)", () => {
		const samples = [
			"Yêrêmi 1:1",
			"Yêr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (cmo)", () => {
		assert.equal(p.parse("Êsêkiêl 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Êsê 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (cmo)", () => {
		const samples = [
			"Êsêkiêl 1:1",
			"Êsê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (cmo)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (cmo)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (cmo)", () => {
		assert.equal(p.parse("Ôsê 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (cmo)", () => {
		const samples = [
			"Ôsê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (cmo)", () => {
		assert.equal(p.parse("Yôel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (cmo)", () => {
		const samples = [
			"Yôel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (cmo)", () => {
		assert.equal(p.parse("Amôt 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (cmo)", () => {
		const samples = [
			"Amôt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (cmo)", () => {
		assert.equal(p.parse("Apdia 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (cmo)", () => {
		const samples = [
			"Apdia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (cmo)", () => {
		assert.equal(p.parse("យោនាយ្ស 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yônais 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yôna 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yôn 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("យោន 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (cmo)", () => {
		const samples = [
			"យោនាយ្ស 1:1",
			"Yônais 1:1",
			"Yôna 1:1",
			"Yôn 1:1",
			"យោន 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (cmo)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (cmo)", () => {
		const samples = [
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (cmo)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (cmo)", () => {
		const samples = [
			"Nahum 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (cmo)", () => {
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (cmo)", () => {
		const samples = [
			"Habakuk 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (cmo)", () => {
		assert.equal(p.parse("Sôphôni 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sôph 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (cmo)", () => {
		const samples = [
			"Sôphôni 1:1",
			"Sôph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (cmo)", () => {
		assert.equal(p.parse("Agê 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (cmo)", () => {
		const samples = [
			"Agê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (cmo)", () => {
		assert.equal(p.parse("Sakari 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (cmo)", () => {
		const samples = [
			"Sakari 1:1",
			"Sak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (cmo)", () => {
		assert.equal(p.parse("Malachi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (cmo)", () => {
		const samples = [
			"Malachi 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (cmo)", () => {
		assert.equal(p.parse("Mathay 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mathiơ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("មាថាយ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("មថ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (cmo)", () => {
		const samples = [
			"Mathay 1:1",
			"Mathiơ 1:1",
			"មាថាយ 1:1",
			"Mat 1:1",
			"មថ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (cmo)", () => {
		assert.equal(p.parse("Markôs 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("មារកោស 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("មក 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (cmo)", () => {
		const samples = [
			"Markôs 1:1",
			"មារកោស 1:1",
			"Mark 1:1",
			"Mar 1:1",
			"មក 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (cmo)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("លូកា 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("លក 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (cmo)", () => {
		const samples = [
			"Luka 1:1",
			"លូកា 1:1",
			"Luk 1:1",
			"លក 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (cmo)", () => {
		assert.equal(p.parse("Yôhan Rơh 1 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("យោហាន​រើស ១ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("យោហានរើស ១ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Yô 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("១យហ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Yôhan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Yôh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Yôhan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Yôh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (cmo)", () => {
		const samples = [
			"Yôhan Rơh 1 1:1",
			"យោហាន​រើស ១ 1:1",
			"យោហានរើស ១ 1:1",
			"1Yô 1:1",
			"១យហ 1:1",
			"I Yôhan 1:1",
			"I Yôh 1:1",
			"I. Yôhan 1:1",
			"I. Yôh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (cmo)", () => {
		assert.equal(p.parse("Yôhan Rơh 2 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("យោហាន​រើស ២ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("យោហានរើស ២ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Yô 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("២យហ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Yôhan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Yôh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Yôhan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Yôh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (cmo)", () => {
		const samples = [
			"Yôhan Rơh 2 1:1",
			"យោហាន​រើស ២ 1:1",
			"យោហានរើស ២ 1:1",
			"2Yô 1:1",
			"២យហ 1:1",
			"II Yôhan 1:1",
			"II Yôh 1:1",
			"II. Yôhan 1:1",
			"II. Yôh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (cmo)", () => {
		assert.equal(p.parse("Yôhan Rơh 3 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("យោហាន​រើស ៣ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("យោហានរើស ៣ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Yôhan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Yôh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yô 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("៣យហ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (cmo)", () => {
		const samples = [
			"Yôhan Rơh 3 1:1",
			"យោហាន​រើស ៣ 1:1",
			"យោហានរើស ៣ 1:1",
			"III Yôhan 1:1",
			"III Yôh 1:1",
			"3Yô 1:1",
			"៣យហ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (cmo)", () => {
		assert.equal(p.parse("Yôhan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("យោហាន 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yôh 1:1").osis(), "John.1.1");
		assert.equal(p.parse("យហ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (cmo)", () => {
		const samples = [
			"Yôhan 1:1",
			"យោហាន 1:1",
			"Yôh 1:1",
			"យហ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (cmo)", () => {
		assert.equal(p.parse("Kan Kôranh Oh Mon 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kôranh Oh Mon 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("កោរាញ​អ៝ស​ម៝ន 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("កោរាញអ៝សម៝ន 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kan 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kar 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ការ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (cmo)", () => {
		const samples = [
			"Kan Kôranh Oh Mon 1:1",
			"Kôranh Oh Mon 1:1",
			"កោរាញ​អ៝ស​ម៝ន 1:1",
			"កោរាញអ៝សម៝ន 1:1",
			"Kan 1:1",
			"Kar 1:1",
			"ការ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (cmo)", () => {
		assert.equal(p.parse("Rôm 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("រោម 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("រម 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (cmo)", () => {
		const samples = [
			"Rôm 1:1",
			"រោម 1:1",
			"រម 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (cmo)", () => {
		assert.equal(p.parse("I Kôrintô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kôrintô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kôrĭntô Rơh 1 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("កោរិនតោ​រើស ១ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("កោរិនតោរើស ១ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("១កោ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (cmo)", () => {
		const samples = [
			"I Kôrintô 1:1",
			"I Kô 1:1",
			"I. Kôrintô 1:1",
			"I. Kô 1:1",
			"Kôrĭntô Rơh 1 1:1",
			"កោរិនតោ​រើស ១ 1:1",
			"កោរិនតោរើស ១ 1:1",
			"1Kô 1:1",
			"១កោ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (cmo)", () => {
		assert.equal(p.parse("II Kôrintô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kôrintô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Kôrĭntô Rơh 2 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("កោរិនតោ​រើស ២ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("កោរិនតោរើស ២ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("២កោ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (cmo)", () => {
		const samples = [
			"II Kôrintô 1:1",
			"II Kô 1:1",
			"II. Kôrintô 1:1",
			"II. Kô 1:1",
			"Kôrĭntô Rơh 2 1:1",
			"កោរិនតោ​រើស ២ 1:1",
			"កោរិនតោរើស ២ 1:1",
			"2Kô 1:1",
			"២កោ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (cmo)", () => {
		assert.equal(p.parse("Kôlôh 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kôlôs 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("កោលោស 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kôl 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("កោល 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (cmo)", () => {
		const samples = [
			"Kôlôh 1:1",
			"Kôlôs 1:1",
			"កោលោស 1:1",
			"Kôl 1:1",
			"កោល 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (cmo)", () => {
		assert.equal(p.parse("Galati 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("កាលាតី 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("កាល 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (cmo)", () => {
		const samples = [
			"Galati 1:1",
			"កាលាតី 1:1",
			"Gal 1:1",
			"កាល 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (cmo)", () => {
		assert.equal(p.parse("Êphêsô 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("អេផេឆោ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Êph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("អេផ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (cmo)", () => {
		const samples = [
			"Êphêsô 1:1",
			"អេផេឆោ 1:1",
			"Êph 1:1",
			"អេផ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (cmo)", () => {
		assert.equal(p.parse("Philip 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ផីលីប 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ផល 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (cmo)", () => {
		const samples = [
			"Philip 1:1",
			"ផីលីប 1:1",
			"Phil 1:1",
			"Phi 1:1",
			"ផល 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (cmo)", () => {
		assert.equal(p.parse("Têsalônik Rơh 1 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("តេឆាលោនិក​រើស ១ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("តេឆាលោនិករើស ១ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tê 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("១តេ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Têsalônik 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tê 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Têsalônik 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tê 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (cmo)", () => {
		const samples = [
			"Têsalônik Rơh 1 1:1",
			"តេឆាលោនិក​រើស ១ 1:1",
			"តេឆាលោនិករើស ១ 1:1",
			"1Tê 1:1",
			"១តេ 1:1",
			"I Têsalônik 1:1",
			"I Tê 1:1",
			"I. Têsalônik 1:1",
			"I. Tê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (cmo)", () => {
		assert.equal(p.parse("Têsalônik Rơh 2 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("តេឆាលោនិក​រើស ២ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("តេឆាលោនិករើស ២ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tê 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("២តេ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Têsalônik 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tê 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Têsalônik 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tê 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (cmo)", () => {
		const samples = [
			"Têsalônik Rơh 2 1:1",
			"តេឆាលោនិក​រើស ២ 1:1",
			"តេឆាលោនិករើស ២ 1:1",
			"2Tê 1:1",
			"២តេ 1:1",
			"II Têsalônik 1:1",
			"II Tê 1:1",
			"II. Têsalônik 1:1",
			"II. Tê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (cmo)", () => {
		assert.equal(p.parse("Timôthê Rơh 1 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("តីមោថេ​រើស ១ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("តីមោថេរើស ១ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("១តម 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timôthê 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timôthê 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (cmo)", () => {
		const samples = [
			"Timôthê Rơh 1 1:1",
			"តីមោថេ​រើស ១ 1:1",
			"តីមោថេរើស ១ 1:1",
			"1Ti 1:1",
			"១តម 1:1",
			"I Timôthê 1:1",
			"I Ti 1:1",
			"I. Timôthê 1:1",
			"I. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (cmo)", () => {
		assert.equal(p.parse("Timôthê Rơh 2 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("តីមោថេ​រើស ២ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("តីមោថេរើស ២ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("២តម 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timôthê 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timôthê 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (cmo)", () => {
		const samples = [
			"Timôthê Rơh 2 1:1",
			"តីមោថេ​រើស ២ 1:1",
			"តីមោថេរើស ២ 1:1",
			"2Ti 1:1",
			"២តម 1:1",
			"II Timôthê 1:1",
			"II Ti 1:1",
			"II. Timôthê 1:1",
			"II. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (cmo)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("តីតុស 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("តត 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (cmo)", () => {
		const samples = [
			"Titus 1:1",
			"តីតុស 1:1",
			"Tit 1:1",
			"តត 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (cmo)", () => {
		assert.equal(p.parse("Philêmôn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ផីលេមោន 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ផលម 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (cmo)", () => {
		const samples = [
			"Philêmôn 1:1",
			"ផីលេមោន 1:1",
			"Phlm 1:1",
			"Phm 1:1",
			"ផលម 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (cmo)", () => {
		assert.equal(p.parse("ហេឞ្រើ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hêbrơ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hêb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ហេឞ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (cmo)", () => {
		const samples = [
			"ហេឞ្រើ 1:1",
			"Hêbrơ 1:1",
			"Hêb 1:1",
			"ហេឞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (cmo)", () => {
		assert.equal(p.parse("Yakơ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("យាកើ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("យាក 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (cmo)", () => {
		const samples = [
			"Yakơ 1:1",
			"យាកើ 1:1",
			"Yak 1:1",
			"យាក 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (cmo)", () => {
		assert.equal(p.parse("ពេត្រោស​រើស ១ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Pêtrôs Rơh 1 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ពេត្រោសរើស ១ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pê 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("១ពេ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pêtrôs 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pê 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pêtrôs 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pê 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (cmo)", () => {
		const samples = [
			"ពេត្រោស​រើស ១ 1:1",
			"Pêtrôs Rơh 1 1:1",
			"ពេត្រោសរើស ១ 1:1",
			"1Pê 1:1",
			"១ពេ 1:1",
			"I Pêtrôs 1:1",
			"I Pê 1:1",
			"I. Pêtrôs 1:1",
			"I. Pê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (cmo)", () => {
		assert.equal(p.parse("ពេត្រោស​រើស ២ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pêtrôs Rơh 2 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ពេត្រោសរើស ២ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pê 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("២ពេ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pêtrôs 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pê 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pêtrôs 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pê 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (cmo)", () => {
		const samples = [
			"ពេត្រោស​រើស ២ 1:1",
			"Pêtrôs Rơh 2 1:1",
			"ពេត្រោសរើស ២ 1:1",
			"2Pê 1:1",
			"២ពេ 1:1",
			"II Pêtrôs 1:1",
			"II Pê 1:1",
			"II. Pêtrôs 1:1",
			"II. Pê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (cmo)", () => {
		assert.equal(p.parse("Yuđas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("យូដាស 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuđ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yut 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("យដ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (cmo)", () => {
		const samples = [
			"Yuđas 1:1",
			"យូដាស 1:1",
			"Yuđ 1:1",
			"Yut 1:1",
			"យដ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (cmo)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Phlm 2 - 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Phlm 2 – 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Phlm 2 — 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (cmo)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle verses (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (cmo)", () => {
		assert.equal(p.parse("Phlm verse 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (cmo)", () => {
		assert.equal(p.parse("Phlm 2 & 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle book ranges (cmo)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (cmo)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yôhan Rơh 1 - Yôhan Rơh 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yôhan Rơh 1 – Yôhan Rơh 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yôhan Rơh 1 — Yôhan Rơh 3").osis(), "1John.1-3John.1");
	});
});
