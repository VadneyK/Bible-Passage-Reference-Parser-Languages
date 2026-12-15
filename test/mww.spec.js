import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mww.js";

describe("Localized book Gen (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (mww)", () => {
		assert.equal(p.parse("Chiv Keeb 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Chivkeeb 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ch.K. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Chk 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (mww)", () => {
		const samples = [
			"Chiv Keeb 1:1",
			"Chivkeeb 1:1",
			"Ch.K. 1:1",
			"Chk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (mww)", () => {
		assert.equal(p.parse("Khiav Dim 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kh.D. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Khd 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (mww)", () => {
		const samples = [
			"Khiav Dim 1:1",
			"Kh.D. 1:1",
			"Khd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (mww)", () => {
		assert.equal(p.parse("Levi Tej Kevcai 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levis Kevcai 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("L.Kc. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lek 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (mww)", () => {
		const samples = [
			"Levi Tej Kevcai 1:1",
			"Levis Kevcai 1:1",
			"L.Kc. 1:1",
			"Lek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (mww)", () => {
		assert.equal(p.parse("Xwm Txheej Taug Kev 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Teev Npe 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("X.Txh. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Tnp 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (mww)", () => {
		const samples = [
			"Xwm Txheej Taug Kev 1:1",
			"Teev Npe 1:1",
			"X.Txh. 1:1",
			"Tnp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (mww)", () => {
		assert.equal(p.parse("Nkauj Quaj Ntsuag 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Zaj Nkauj Ntsuag 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Nk.Nts. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Nqn 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (mww)", () => {
		const samples = [
			"Nkauj Quaj Ntsuag 1:1",
			"Zaj Nkauj Ntsuag 1:1",
			"Nk.Nts. 1:1",
			"Nqn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mww)", () => {
		assert.equal(p.parse("Qhia Tshwm 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Tshwmsim 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Qtsh. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Tsm 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mww)", () => {
		const samples = [
			"Qhia Tshwm 1:1",
			"Tshwmsim 1:1",
			"Qtsh. 1:1",
			"Tsm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (mww)", () => {
		assert.equal(p.parse("2 Kevcai 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Kevcai 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("2 Kev 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Kc. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (mww)", () => {
		const samples = [
			"2 Kevcai 1:1",
			"Kevcai 1:1",
			"2 Kev 1:1",
			"Kc. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (mww)", () => {
		assert.equal(p.parse("Yausuas 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yausua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yas 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Ys. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (mww)", () => {
		const samples = [
			"Yausuas 1:1",
			"Yausua 1:1",
			"Yas 1:1",
			"Ys. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (mww)", () => {
		assert.equal(p.parse("Cov Thawjtswj 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Cov Thawj 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("C.Th. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ctt 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (mww)", () => {
		const samples = [
			"Cov Thawjtswj 1:1",
			"Cov Thawj 1:1",
			"C.Th. 1:1",
			"Ctt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (mww)", () => {
		assert.equal(p.parse("Luv 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (mww)", () => {
		const samples = [
			"Luv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (mww)", () => {
		assert.equal(p.parse("Yaxayas 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yaxaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yxy. 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yay 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (mww)", () => {
		const samples = [
			"Yaxayas 1:1",
			"Yaxaya 1:1",
			"Yxy. 1:1",
			"Yay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (mww)", () => {
		assert.equal(p.parse("1 Xamuyees 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Xamuyee 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Xam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Xamuyees 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Xamuyee 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Xam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Xmy. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (mww)", () => {
		const samples = [
			"1 Xamuyees 1:1",
			"1 Xamuyee 1:1",
			"1 Xam 1:1",
			"1. Xamuyees 1:1",
			"1. Xamuyee 1:1",
			"1. Xam 1:1",
			"1Xmy. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (mww)", () => {
		assert.equal(p.parse("2 Xamuyees 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Xamuyee 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Xam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Xamuyees 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Xamuyee 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Xam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Xmy. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (mww)", () => {
		const samples = [
			"2 Xamuyees 1:1",
			"2 Xamuyee 1:1",
			"2 Xam 1:1",
			"2. Xamuyees 1:1",
			"2. Xamuyee 1:1",
			"2. Xam 1:1",
			"2Xmy. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (mww)", () => {
		assert.equal(p.parse("1Vntx. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Vajntxwv 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Vnt 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Vajntxwv 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Vnt 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (mww)", () => {
		const samples = [
			"1Vntx. 1:1",
			"1 Vajntxwv 1:1",
			"1 Vnt 1:1",
			"1. Vajntxwv 1:1",
			"1. Vnt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (mww)", () => {
		assert.equal(p.parse("2Vntx. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Vajntxwv 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Vnt 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Vajntxwv 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Vnt 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (mww)", () => {
		const samples = [
			"2Vntx. 1:1",
			"2 Vajntxwv 1:1",
			"2 Vnt 1:1",
			"2. Vajntxwv 1:1",
			"2. Vnt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (mww)", () => {
		assert.equal(p.parse("1 Xwmtxheej Vajntxwv 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Vaj Keeb Kwm 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Xvn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Xwmtxheej Vajntxwv 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Vaj Keeb Kwm 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Xvn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Vkk. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (mww)", () => {
		const samples = [
			"1 Xwmtxheej Vajntxwv 1:1",
			"1 Vaj Keeb Kwm 1:1",
			"1 Xvn 1:1",
			"1. Xwmtxheej Vajntxwv 1:1",
			"1. Vaj Keeb Kwm 1:1",
			"1. Xvn 1:1",
			"1Vkk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (mww)", () => {
		assert.equal(p.parse("2 Xwmtxheej Vajntxwv 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Vaj Keeb Kwm 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Xvn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Xwmtxheej Vajntxwv 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Vaj Keeb Kwm 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Xvn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Vkk. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (mww)", () => {
		const samples = [
			"2 Xwmtxheej Vajntxwv 1:1",
			"2 Vaj Keeb Kwm 1:1",
			"2 Xvn 1:1",
			"2. Xwmtxheej Vajntxwv 1:1",
			"2. Vaj Keeb Kwm 1:1",
			"2. Xvn 1:1",
			"2Vkk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (mww)", () => {
		assert.equal(p.parse("Exalas 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Exala 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Exl. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Exa 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (mww)", () => {
		const samples = [
			"Exalas 1:1",
			"Exala 1:1",
			"Exl. 1:1",
			"Exa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (mww)", () => {
		assert.equal(p.parse("Nehemis 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nhm. 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (mww)", () => {
		const samples = [
			"Nehemis 1:1",
			"Nehemi 1:1",
			"Nhm. 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (mww)", () => {
		assert.equal(p.parse("Exethaws 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Exathaw 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Exth. 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ext 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (mww)", () => {
		const samples = [
			"Exethaws 1:1",
			"Exathaw 1:1",
			"Exth. 1:1",
			"Ext 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (mww)", () => {
		assert.equal(p.parse("Yauj 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Yaj 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (mww)", () => {
		const samples = [
			"Yauj 1:1",
			"Yaj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (mww)", () => {
		assert.equal(p.parse("Phau Ntawv Nkauj 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ntawv Nkauj 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Nt.Nk. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Pnk 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (mww)", () => {
		const samples = [
			"Phau Ntawv Nkauj 1:1",
			"Ntawv Nkauj 1:1",
			"Nt.Nk. 1:1",
			"Pnk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (mww)", () => {
		assert.equal(p.parse("Paj Lug 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pajlug 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("P.L. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Paj 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (mww)", () => {
		const samples = [
			"Paj Lug 1:1",
			"Pajlug 1:1",
			"P.L. 1:1",
			"Paj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (mww)", () => {
		assert.equal(p.parse("Laj Lim Tswvyim 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Tej Lus Qhia 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("L.Tsy. 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Tlq 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (mww)", () => {
		const samples = [
			"Laj Lim Tswvyim 1:1",
			"Tej Lus Qhia 1:1",
			"L.Tsy. 1:1",
			"Tlq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (mww)", () => {
		assert.equal(p.parse("Xalaumoo Zaj Nkauj 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Xalumoos Tej Nkauj 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Xlm. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Xtn 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (mww)", () => {
		const samples = [
			"Xalaumoo Zaj Nkauj 1:1",
			"Xalumoos Tej Nkauj 1:1",
			"Xlm. 1:1",
			"Xtn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (mww)", () => {
		assert.equal(p.parse("Yelemis 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yelemi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ylm. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yel 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (mww)", () => {
		const samples = [
			"Yelemis 1:1",
			"Yelemi 1:1",
			"Ylm. 1:1",
			"Yel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (mww)", () => {
		assert.equal(p.parse("Exekees 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Exekhee 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Exkh. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Exk 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (mww)", () => {
		const samples = [
			"Exekees 1:1",
			"Exekhee 1:1",
			"Exkh. 1:1",
			"Exk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (mww)", () => {
		assert.equal(p.parse("Daniyees 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Daniyee 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dny. 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (mww)", () => {
		const samples = [
			"Daniyees 1:1",
			"Daniyee 1:1",
			"Dny. 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (mww)", () => {
		assert.equal(p.parse("Hauxeyas 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hauxeya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hxy. 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hau 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (mww)", () => {
		const samples = [
			"Hauxeyas 1:1",
			"Hauxeya 1:1",
			"Hxy. 1:1",
			"Hau 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (mww)", () => {
		assert.equal(p.parse("Yau-Ees 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yau‑ee 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Y‑ee 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yau 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (mww)", () => {
		const samples = [
			"Yau-Ees 1:1",
			"Yau‑ee 1:1",
			"Y‑ee 1:1",
			"Yau 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (mww)", () => {
		assert.equal(p.parse("Amaus 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amau 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am. 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ama 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (mww)", () => {
		const samples = [
			"Amaus 1:1",
			"Amau 1:1",
			"Am. 1:1",
			"Ama 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (mww)", () => {
		assert.equal(p.parse("Aunpadiyas 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Aunpadiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Aunpy. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Aun 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (mww)", () => {
		const samples = [
			"Aunpadiyas 1:1",
			"Aunpadiya 1:1",
			"Aunpy. 1:1",
			"Aun 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (mww)", () => {
		assert.equal(p.parse("Yaunas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yauna 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yan 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yn. 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (mww)", () => {
		const samples = [
			"Yaunas 1:1",
			"Yauna 1:1",
			"Yan 1:1",
			"Yn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (mww)", () => {
		assert.equal(p.parse("Mikhas 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mikha 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mkh. 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (mww)", () => {
		const samples = [
			"Mikhas 1:1",
			"Mikha 1:1",
			"Mkh. 1:1",
			"MiK 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (mww)", () => {
		assert.equal(p.parse("Nahus 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nh. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (mww)", () => {
		const samples = [
			"Nahus 1:1",
			"Nahu 1:1",
			"Nah 1:1",
			"Nh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (mww)", () => {
		assert.equal(p.parse("Hanpakus 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hanpaku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hnpk. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Han 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (mww)", () => {
		const samples = [
			"Hanpakus 1:1",
			"Hanpaku 1:1",
			"Hnpk. 1:1",
			"Han 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (mww)", () => {
		assert.equal(p.parse("Xefaniyas 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Xefaniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Xfny. 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Xef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (mww)", () => {
		const samples = [
			"Xefaniyas 1:1",
			"Xefaniya 1:1",
			"Xfny. 1:1",
			"Xef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (mww)", () => {
		assert.equal(p.parse("Hakais 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hakai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hak 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hk. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (mww)", () => {
		const samples = [
			"Hakais 1:1",
			"Hakai 1:1",
			"Hak 1:1",
			"Hk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (mww)", () => {
		assert.equal(p.parse("Xakhaliyas 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Xekhaliya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Xkhy. 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Xak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (mww)", () => {
		const samples = [
			"Xakhaliyas 1:1",
			"Xekhaliya 1:1",
			"Xkhy. 1:1",
			"Xak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (mww)", () => {
		assert.equal(p.parse("Malakhi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malakis 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mlkh. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (mww)", () => {
		const samples = [
			"Malakhi 1:1",
			"Malakis 1:1",
			"Mlkh. 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mww)", () => {
		assert.equal(p.parse("Mathais 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mathai 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mth. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mww)", () => {
		const samples = [
			"Mathais 1:1",
			"Mathai 1:1",
			"Mth. 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mww)", () => {
		assert.equal(p.parse("Malakaus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Malakau 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mww)", () => {
		const samples = [
			"Malakaus 1:1",
			"Malakau 1:1",
			"Mak 1:1",
			"Mk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mww)", () => {
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mww)", () => {
		const samples = [
			"Lukas 1:1",
			"Luka 1:1",
			"Lk. 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mww)", () => {
		assert.equal(p.parse("1Yh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yauhas 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yhs 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yauhas 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yhs 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mww)", () => {
		const samples = [
			"1Yh. 1:1",
			"1 Yauhas 1:1",
			"1 Yhs 1:1",
			"1. Yauhas 1:1",
			"1. Yhs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mww)", () => {
		assert.equal(p.parse("2Yh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yauhas 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yhs 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yauhas 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yhs 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mww)", () => {
		const samples = [
			"2Yh. 1:1",
			"2 Yauhas 1:1",
			"2 Yhs 1:1",
			"2. Yauhas 1:1",
			"2. Yhs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mww)", () => {
		assert.equal(p.parse("3 Yauhas 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yhs 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yh. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mww)", () => {
		const samples = [
			"3 Yauhas 1:1",
			"3 Yhs 1:1",
			"3Yh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mww)", () => {
		assert.equal(p.parse("Yauhas 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yh. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yhs 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mww)", () => {
		const samples = [
			"Yauhas 1:1",
			"Yh. 1:1",
			"Yhs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mww)", () => {
		assert.equal(p.parse("Tubtxib Tes Haujlwm 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tes Haujlwm 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ttx. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Teh 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mww)", () => {
		const samples = [
			"Tubtxib Tes Haujlwm 1:1",
			"Tes Haujlwm 1:1",
			"Ttx. 1:1",
			"Teh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mww)", () => {
		assert.equal(p.parse("Loos 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Loo 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mww)", () => {
		const samples = [
			"Loos 1:1",
			"Loo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mww)", () => {
		assert.equal(p.parse("1 Kauleethaus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Khaulee 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Klt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kauleethaus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Khaulee 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Klt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Khl. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mww)", () => {
		const samples = [
			"1 Kauleethaus 1:1",
			"1 Khaulee 1:1",
			"1 Klt 1:1",
			"1. Kauleethaus 1:1",
			"1. Khaulee 1:1",
			"1. Klt 1:1",
			"1Khl. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mww)", () => {
		assert.equal(p.parse("2 Kauleethaus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Khaulee 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Klt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kauleethaus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Khaulee 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Klt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Khl. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mww)", () => {
		const samples = [
			"2 Kauleethaus 1:1",
			"2 Khaulee 1:1",
			"2 Klt 1:1",
			"2. Kauleethaus 1:1",
			"2. Khaulee 1:1",
			"2. Klt 1:1",
			"2Khl. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mww)", () => {
		assert.equal(p.parse("Kaulauxais 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Khaulauxi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Khx. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Klx 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mww)", () => {
		const samples = [
			"Kaulauxais 1:1",
			"Khaulauxi 1:1",
			"Khx. 1:1",
			"Klx 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mww)", () => {
		assert.equal(p.parse("Kalatias 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Klt. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mww)", () => {
		const samples = [
			"Kalatias 1:1",
			"Kalatia 1:1",
			"Klt. 1:1",
			"Kal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mww)", () => {
		assert.equal(p.parse("Efexau 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efexus 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efx. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mww)", () => {
		const samples = [
			"Efexau 1:1",
			"Efexus 1:1",
			"Efx. 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mww)", () => {
		assert.equal(p.parse("Filipis 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mww)", () => {
		const samples = [
			"Filipis 1:1",
			"Filipi 1:1",
			"Flp. 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mww)", () => {
		assert.equal(p.parse("1 Thexalaunikes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thexalaunika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 The 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thexalaunikes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thexalaunika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. The 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thxk. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mww)", () => {
		const samples = [
			"1 Thexalaunikes 1:1",
			"1 Thexalaunika 1:1",
			"1 The 1:1",
			"1. Thexalaunikes 1:1",
			"1. Thexalaunika 1:1",
			"1. The 1:1",
			"1Thxk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mww)", () => {
		assert.equal(p.parse("2 Thexalaunikes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thexalaunika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 The 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thexalaunikes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thexalaunika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. The 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thxk. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mww)", () => {
		const samples = [
			"2 Thexalaunikes 1:1",
			"2 Thexalaunika 1:1",
			"2 The 1:1",
			"2. Thexalaunikes 1:1",
			"2. Thexalaunika 1:1",
			"2. The 1:1",
			"2Thxk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mww)", () => {
		assert.equal(p.parse("1 Timautes 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timaute 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timautes 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timaute 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tmt. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mww)", () => {
		const samples = [
			"1 Timautes 1:1",
			"1 Timaute 1:1",
			"1 Tim 1:1",
			"1. Timautes 1:1",
			"1. Timaute 1:1",
			"1. Tim 1:1",
			"1Tmt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mww)", () => {
		assert.equal(p.parse("2 Timautes 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timaute 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timautes 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timaute 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tmt. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mww)", () => {
		const samples = [
			"2 Timautes 1:1",
			"2 Timaute 1:1",
			"2 Tim 1:1",
			"2. Timautes 1:1",
			"2. Timaute 1:1",
			"2. Tim 1:1",
			"2Tmt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mww)", () => {
		assert.equal(p.parse("Titau 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mww)", () => {
		const samples = [
			"Titau 1:1",
			"Titus 1:1",
			"Tit. 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mww)", () => {
		assert.equal(p.parse("Filemoos 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemoo 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mww)", () => {
		const samples = [
			"Filemoos 1:1",
			"Filemoo 1:1",
			"Flm. 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mww)", () => {
		assert.equal(p.parse("Henplais 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hnpl. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hen 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mww)", () => {
		const samples = [
			"Henplais 1:1",
			"Hnpl. 1:1",
			"Hen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mww)", () => {
		assert.equal(p.parse("Yakaunpaus 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yakaunpau 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yknp. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mww)", () => {
		const samples = [
			"Yakaunpaus 1:1",
			"Yakaunpau 1:1",
			"Yknp. 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mww)", () => {
		assert.equal(p.parse("1 Petus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pt. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mww)", () => {
		const samples = [
			"1 Petus 1:1",
			"1 Pet 1:1",
			"1. Petus 1:1",
			"1. Pet 1:1",
			"1Pt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mww)", () => {
		assert.equal(p.parse("2 Petus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pt. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mww)", () => {
		const samples = [
			"2 Petus 1:1",
			"2 Pet 1:1",
			"2. Petus 1:1",
			"2. Pet 1:1",
			"2Pt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mww)", () => {
		assert.equal(p.parse("Yudas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yd. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mww)", () => {
		const samples = [
			"Yudas 1:1",
			"Yuda 1:1",
			"Yd. 1:1",
			"Yud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (mww)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (mww)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (mww)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mww)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yh. - 3 Yauhas").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yh. – 3 Yauhas").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yh. — 3 Yauhas").osis(), "1John.1-3John.1");
	});
});
