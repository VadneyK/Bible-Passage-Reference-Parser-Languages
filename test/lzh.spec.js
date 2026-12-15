import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lzh.js";

describe("Localized book Gen (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (lzh)", () => {
		assert.equal(p.parse("創世歷代傳或稱厄尼西書 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("摩西一書創世記 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("神造萬物書 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("創世記 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("創 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (lzh)", () => {
		const samples = [
			"創世歷代傳或稱厄尼西書 1:1",
			"摩西一書創世記 1:1",
			"神造萬物書 1:1",
			"創世記 1:1",
			"創 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (lzh)", () => {
		assert.equal(p.parse("以所多書即是出去以至比多傳 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("摩西二書出伊及記 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("出以至百多書 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("出埃及記 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("出 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (lzh)", () => {
		const samples = [
			"以所多書即是出去以至比多傳 1:1",
			"摩西二書出伊及記 1:1",
			"出以至百多書 1:1",
			"出埃及記 1:1",
			"出 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (lzh)", () => {
		assert.equal(p.parse("摩西三書利未記 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("利未氐古書傳 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("論利未輩之書 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("利未記 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("利 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (lzh)", () => {
		const samples = [
			"摩西三書利未記 1:1",
			"利未氐古書傳 1:1",
			"論利未輩之書 1:1",
			"利未記 1:1",
			"利 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (lzh)", () => {
		assert.equal(p.parse("數以色耳勒子輩之書 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("摩西四書民數記 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("算民數之書傳 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("民數紀畧 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("民數記 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("民 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (lzh)", () => {
		const samples = [
			"數以色耳勒子輩之書 1:1",
			"摩西四書民數記 1:1",
			"算民數之書傳 1:1",
			"民數紀畧 1:1",
			"民數記 1:1",
			"民 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (lzh)", () => {
		assert.equal(p.parse("先知者耶利未亞之哀詞 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("耶利米亞悲歎書傳 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("耶利米哀歌 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("哀 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (lzh)", () => {
		const samples = [
			"先知者耶利未亞之哀詞 1:1",
			"耶利米亞悲歎書傳 1:1",
			"耶利米哀歌 1:1",
			"哀 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lzh)", () => {
		assert.equal(p.parse("使徒約翰得啟示錄 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("使徒若翰顯示之書 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("使徒約翰默示錄 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("聖若翰現示之書 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("啟示錄 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("默示錄 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("啟錄 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("啟 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lzh)", () => {
		const samples = [
			"使徒約翰得啟示錄 1:1",
			"使徒若翰顯示之書 1:1",
			"使徒約翰默示錄 1:1",
			"聖若翰現示之書 1:1",
			"啟示錄 1:1",
			"默示錄 1:1",
			"啟錄 1:1",
			"啟 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (lzh)", () => {
		assert.equal(p.parse("摩西之第五書名曰吐嘚咡挼咪啞譯言復講法律傳 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("摩西五書申命記 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("摩西復示律書 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("復傳律例書 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("申命記 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("申 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (lzh)", () => {
		const samples = [
			"摩西之第五書名曰吐嘚咡挼咪啞譯言復講法律傳 1:1",
			"摩西五書申命記 1:1",
			"摩西復示律書 1:1",
			"復傳律例書 1:1",
			"申命記 1:1",
			"申 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (lzh)", () => {
		assert.equal(p.parse("舊約全書第六卷約書亞記 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("若書亞之傳 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("若書亞之書 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("約書亞記 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("約書亞 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("書 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (lzh)", () => {
		const samples = [
			"舊約全書第六卷約書亞記 1:1",
			"若書亞之傳 1:1",
			"若書亞之書 1:1",
			"約書亞記 1:1",
			"約書亞 1:1",
			"書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (lzh)", () => {
		assert.equal(p.parse("士師記第七卷 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("列審司之書 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("審司書傳 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("士師記 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("士師 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("士 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (lzh)", () => {
		const samples = [
			"士師記第七卷 1:1",
			"列審司之書 1:1",
			"審司書傳 1:1",
			"士師記 1:1",
			"士師 1:1",
			"士 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (lzh)", () => {
		assert.equal(p.parse("路得氏傳書 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("路得之書 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("路得記 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("路得 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("得 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (lzh)", () => {
		const samples = [
			"路得氏傳書 1:1",
			"路得之書 1:1",
			"路得記 1:1",
			"路得 1:1",
			"得 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (lzh)", () => {
		assert.equal(p.parse("先知以賽亞之書 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("以賽亞書 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("以賽亞 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("賽 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (lzh)", () => {
		const samples = [
			"先知以賽亞之書 1:1",
			"以賽亞書 1:1",
			"以賽亞 1:1",
			"賽 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (lzh)", () => {
		assert.equal(p.parse("撒母以勒書上卷或曰王輩書 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("撒母以勒之第一書 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("撒母耳記上 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("撒母耳前 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("撒上 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (lzh)", () => {
		const samples = [
			"撒母以勒書上卷或曰王輩書 1:1",
			"撒母以勒之第一書 1:1",
			"撒母耳記上 1:1",
			"撒母耳前 1:1",
			"撒上 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (lzh)", () => {
		assert.equal(p.parse("撒母以勒之第二書 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("撒母以勒書下卷 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("撒母耳記下 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("撒母耳後 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("撒下 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (lzh)", () => {
		const samples = [
			"撒母以勒之第二書 1:1",
			"撒母以勒書下卷 1:1",
			"撒母耳記下 1:1",
			"撒母耳後 1:1",
			"撒下 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (lzh)", () => {
		assert.equal(p.parse("王輩之第一書 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("列王傳上卷 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("列王紀畧上 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("列王紀上 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("列王上 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("王上 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (lzh)", () => {
		const samples = [
			"王輩之第一書 1:1",
			"列王傳上卷 1:1",
			"列王紀畧上 1:1",
			"列王紀上 1:1",
			"列王上 1:1",
			"王上 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (lzh)", () => {
		assert.equal(p.parse("王輩之第二書 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("列王傳下卷 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("列王紀畧下 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("列王紀下 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("列王下 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("王下 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (lzh)", () => {
		const samples = [
			"王輩之第二書 1:1",
			"列王傳下卷 1:1",
			"列王紀畧下 1:1",
			"列王紀下 1:1",
			"列王下 1:1",
			"王下 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (lzh)", () => {
		assert.equal(p.parse("列史官之第一書 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("歷代史紀書上卷 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("歷代志畧上 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("歷代志上 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("歷代上 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("代上 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (lzh)", () => {
		const samples = [
			"列史官之第一書 1:1",
			"歷代史紀書上卷 1:1",
			"歷代志畧上 1:1",
			"歷代志上 1:1",
			"歷代上 1:1",
			"代上 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (lzh)", () => {
		assert.equal(p.parse("列史官之第二書 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("歷代史紀下卷 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("歷代志畧下 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("歷代志下 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("歷代下 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("代下 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (lzh)", () => {
		const samples = [
			"列史官之第二書 1:1",
			"歷代史紀下卷 1:1",
			"歷代志畧下 1:1",
			"歷代志下 1:1",
			"歷代下 1:1",
			"代下 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (lzh)", () => {
		assert.equal(p.parse("以士拉之書 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("以士喇紀 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("以斯拉記 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("依沙耳亞 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("以斯拉 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("拉 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (lzh)", () => {
		const samples = [
			"以士拉之書 1:1",
			"以士喇紀 1:1",
			"以斯拉記 1:1",
			"依沙耳亞 1:1",
			"以斯拉 1:1",
			"拉 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (lzh)", () => {
		assert.equal(p.parse("尼希米亞之書 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("尼希米紀 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("尼希米記 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("尼希米 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("尼 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (lzh)", () => {
		const samples = [
			"尼希米亞之書 1:1",
			"尼希米紀 1:1",
			"尼希米記 1:1",
			"尼希米 1:1",
			"尼 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (lzh)", () => {
		assert.equal(p.parse("以士得耳之書 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("依士得耳之書 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("以士帖紀 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("以斯帖記 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("以斯帖 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("斯 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (lzh)", () => {
		const samples = [
			"以士得耳之書 1:1",
			"依士得耳之書 1:1",
			"以士帖紀 1:1",
			"以斯帖記 1:1",
			"以斯帖 1:1",
			"斯 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (lzh)", () => {
		assert.equal(p.parse("若百之書傳 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("約伯記 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("約百紀 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("若百書 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("約百 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("伯 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (lzh)", () => {
		const samples = [
			"若百之書傳 1:1",
			"約伯記 1:1",
			"約百紀 1:1",
			"若百書 1:1",
			"約百 1:1",
			"伯 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (lzh)", () => {
		assert.equal(p.parse("大五得詩 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("神詩書傳 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("詩篇 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("詩 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (lzh)", () => {
		const samples = [
			"大五得詩 1:1",
			"神詩書傳 1:1",
			"詩篇 1:1",
			"詩 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (lzh)", () => {
		assert.equal(p.parse("所羅們之俗語 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("諺語傳書 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("箴言 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("箴 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (lzh)", () => {
		const samples = [
			"所羅們之俗語 1:1",
			"諺語傳書 1:1",
			"箴言 1:1",
			"箴 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (lzh)", () => {
		assert.equal(p.parse("宣道傳或名倚基理西亞書 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("宣道者書 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("傳道書 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("傳道 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("傳 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (lzh)", () => {
		const samples = [
			"宣道傳或名倚基理西亞書 1:1",
			"宣道者書 1:1",
			"傳道書 1:1",
			"傳道 1:1",
			"傳 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (lzh)", () => {
		assert.equal(p.parse("所羅門歌又名雅歌 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("所羅們之詩歌 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("所羅門之歌 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("雅歌 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("歌 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (lzh)", () => {
		const samples = [
			"所羅門歌又名雅歌 1:1",
			"所羅們之詩歌 1:1",
			"所羅門之歌 1:1",
			"雅歌 1:1",
			"歌 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (lzh)", () => {
		assert.equal(p.parse("達未來者耶利米亞傳書 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("預知者耶利未亞之書 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("耶利米書 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("耶利米 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("耶 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (lzh)", () => {
		const samples = [
			"達未來者耶利米亞傳書 1:1",
			"預知者耶利未亞之書 1:1",
			"耶利米書 1:1",
			"耶利米 1:1",
			"耶 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (lzh)", () => {
		assert.equal(p.parse("預知者以西基路之書 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("先知依西其理書 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("以西結書 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("以西結 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("結 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (lzh)", () => {
		const samples = [
			"預知者以西基路之書 1:1",
			"先知依西其理書 1:1",
			"以西結書 1:1",
			"以西結 1:1",
			"結 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (lzh)", () => {
		assert.equal(p.parse("先知者但依勒之書 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("達未來者但依理書 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("但以理書 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("但以理 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("但 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (lzh)", () => {
		const samples = [
			"先知者但依勒之書 1:1",
			"達未來者但依理書 1:1",
			"但以理書 1:1",
			"但以理 1:1",
			"但 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (lzh)", () => {
		assert.equal(p.parse("預知者賀西亞之書 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("何西亞之書 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("何西阿書 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("何西書 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("何西阿 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("何 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (lzh)", () => {
		const samples = [
			"預知者賀西亞之書 1:1",
			"何西亞之書 1:1",
			"何西阿書 1:1",
			"何西書 1:1",
			"何西阿 1:1",
			"何 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (lzh)", () => {
		assert.equal(p.parse("先知者若以利之書 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("若以利之書 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("約珥書 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("約耳書 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("約珥 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("珥 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (lzh)", () => {
		const samples = [
			"先知者若以利之書 1:1",
			"若以利之書 1:1",
			"約珥書 1:1",
			"約耳書 1:1",
			"約珥 1:1",
			"珥 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (lzh)", () => {
		assert.equal(p.parse("預知者亞摩士之書 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("亞麼士書 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("亞麽士書 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("阿摩司書 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("亞摩斯 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("摩 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (lzh)", () => {
		const samples = [
			"預知者亞摩士之書 1:1",
			"亞麼士書 1:1",
			"亞麽士書 1:1",
			"阿摩司書 1:1",
			"亞摩斯 1:1",
			"摩 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (lzh)", () => {
		assert.equal(p.parse("先知者俄罷氐亞之書 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("俄巴底亞書 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("阿巴氐亞書 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("阿巴底亞 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("阿巴底書 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("俄 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (lzh)", () => {
		const samples = [
			"先知者俄罷氐亞之書 1:1",
			"俄巴底亞書 1:1",
			"阿巴氐亞書 1:1",
			"阿巴底亞 1:1",
			"阿巴底書 1:1",
			"俄 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (lzh)", () => {
		assert.equal(p.parse("預知者拿若之書 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("若拿傳書 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("約拿書 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("約拿 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("拿 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (lzh)", () => {
		const samples = [
			"預知者拿若之書 1:1",
			"若拿傳書 1:1",
			"約拿書 1:1",
			"約拿 1:1",
			"拿 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (lzh)", () => {
		assert.equal(p.parse("先知者米加之書 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("米加傳書 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("彌迦書 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("米迦書 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("彌迦 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("彌 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (lzh)", () => {
		const samples = [
			"先知者米加之書 1:1",
			"米加傳書 1:1",
			"彌迦書 1:1",
			"米迦書 1:1",
			"彌迦 1:1",
			"彌 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (lzh)", () => {
		assert.equal(p.parse("預知者那孚模之書 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("拿戶馬傳書 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("拿翁書 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("那鴻書 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("那鴻 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("鴻 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (lzh)", () => {
		const samples = [
			"預知者那孚模之書 1:1",
			"拿戶馬傳書 1:1",
			"拿翁書 1:1",
			"那鴻書 1:1",
			"那鴻 1:1",
			"鴻 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (lzh)", () => {
		assert.equal(p.parse("先知者夏巴革之書 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("夏巴古傳書 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("哈巴谷書 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("哈巴谷 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("哈 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (lzh)", () => {
		const samples = [
			"先知者夏巴革之書 1:1",
			"夏巴古傳書 1:1",
			"哈巴谷書 1:1",
			"哈巴谷 1:1",
			"哈 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (lzh)", () => {
		assert.equal(p.parse("預知者西法尼亞之書 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("洗法尼亞傳書 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("西番雅書 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("西番雅 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("番 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (lzh)", () => {
		const samples = [
			"預知者西法尼亞之書 1:1",
			"洗法尼亞傳書 1:1",
			"西番雅書 1:1",
			"西番雅 1:1",
			"番 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (lzh)", () => {
		assert.equal(p.parse("先知者夏佳之書 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("夏哀傳書 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("哈基書 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("哈該書 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("哈該 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("該 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (lzh)", () => {
		const samples = [
			"先知者夏佳之書 1:1",
			"夏哀傳書 1:1",
			"哈基書 1:1",
			"哈該書 1:1",
			"哈該 1:1",
			"該 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (lzh)", () => {
		assert.equal(p.parse("預知者西加利亞之書 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("撒加利亞書 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("撒迦利亞書 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("洗革利亞傳 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("撒迦利亞 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("亞 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (lzh)", () => {
		const samples = [
			"預知者西加利亞之書 1:1",
			"撒加利亞書 1:1",
			"撒迦利亞書 1:1",
			"洗革利亞傳 1:1",
			"撒迦利亞 1:1",
			"亞 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (lzh)", () => {
		assert.equal(p.parse("達未來者馬拉其傳書 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("先知者馬拉記之書 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("瑪拉基書 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("馬拉基書 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("瑪拉基 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("瑪 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (lzh)", () => {
		const samples = [
			"達未來者馬拉其傳書 1:1",
			"先知者馬拉記之書 1:1",
			"瑪拉基書 1:1",
			"馬拉基書 1:1",
			"瑪拉基 1:1",
			"瑪 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lzh)", () => {
		assert.equal(p.parse("瑪竇攸編耶穌基督聖福音 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("聖馬竇傳福音書卷一 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("使徒馬竇傳福音書 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("福音一依馬太 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("馬太傳福音書 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("聖馬太福音 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("馬太福音傳 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("馬太福音書 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("馬太福音 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("太 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lzh)", () => {
		const samples = [
			"瑪竇攸編耶穌基督聖福音 1:1",
			"聖馬竇傳福音書卷一 1:1",
			"使徒馬竇傳福音書 1:1",
			"福音一依馬太 1:1",
			"馬太傳福音書 1:1",
			"聖馬太福音 1:1",
			"馬太福音傳 1:1",
			"馬太福音書 1:1",
			"馬太福音 1:1",
			"太 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lzh)", () => {
		assert.equal(p.parse("麻耳谷攸編耶穌基督聖福音 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("聖馬耳可傳福音書卷二 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("馬耳可傳福音書 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("福音二依馬可 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("馬可傳福音書 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("聖馬可福音 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("馬可福音傳 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("馬可福音 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("可 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lzh)", () => {
		const samples = [
			"麻耳谷攸編耶穌基督聖福音 1:1",
			"聖馬耳可傳福音書卷二 1:1",
			"馬耳可傳福音書 1:1",
			"福音二依馬可 1:1",
			"馬可傳福音書 1:1",
			"聖馬可福音 1:1",
			"馬可福音傳 1:1",
			"馬可福音 1:1",
			"可 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lzh)", () => {
		assert.equal(p.parse("聖路加傳福音書卷三 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("聖路加傳福音之書 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("聖路加攸編之福音 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("福音三依路加 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("路加傳福音書 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("聖路加福音 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("路加福音傳 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("路加福音 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("路加 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("路 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lzh)", () => {
		const samples = [
			"聖路加傳福音書卷三 1:1",
			"聖路加傳福音之書 1:1",
			"聖路加攸編之福音 1:1",
			"福音三依路加 1:1",
			"路加傳福音書 1:1",
			"聖路加福音 1:1",
			"路加福音傳 1:1",
			"路加福音 1:1",
			"路加 1:1",
			"路 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lzh)", () => {
		assert.equal(p.parse("使徒若翰之第一公書 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("聖若翰之第一公書 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("使徒約翰第一書 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("約翰達眾第一書 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("約翰第一書 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("約翰一書 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("約壹 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lzh)", () => {
		const samples = [
			"使徒若翰之第一公書 1:1",
			"聖若翰之第一公書 1:1",
			"使徒約翰第一書 1:1",
			"約翰達眾第一書 1:1",
			"約翰第一書 1:1",
			"約翰一書 1:1",
			"約壹 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lzh)", () => {
		assert.equal(p.parse("使徒若翰之第二書 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("聖若翰之第二公書 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("使徒約翰第二書 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("約翰達眾第二書 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("約翰第二書 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("約翰二書 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("約贰 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lzh)", () => {
		const samples = [
			"使徒若翰之第二書 1:1",
			"聖若翰之第二公書 1:1",
			"使徒約翰第二書 1:1",
			"約翰達眾第二書 1:1",
			"約翰第二書 1:1",
			"約翰二書 1:1",
			"約贰 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lzh)", () => {
		assert.equal(p.parse("使徒若翰之第三書 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("聖若翰之第三公書 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("使徒約翰第三書 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("約翰達眾第三書 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("約翰第三書 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("約翰三書 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("約叁 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lzh)", () => {
		const samples = [
			"使徒若翰之第三書 1:1",
			"聖若翰之第三公書 1:1",
			"使徒約翰第三書 1:1",
			"約翰達眾第三書 1:1",
			"約翰第三書 1:1",
			"約翰三書 1:1",
			"約叁 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lzh)", () => {
		assert.equal(p.parse("聖若翰傳福音之書卷四 1:1").osis(), "John.1.1");
		assert.equal(p.parse("若翰攸編耶穌基督福音 1:1").osis(), "John.1.1");
		assert.equal(p.parse("若翰傳福音之書 1:1").osis(), "John.1.1");
		assert.equal(p.parse("福音四依約翰 1:1").osis(), "John.1.1");
		assert.equal(p.parse("約翰傳福音書 1:1").osis(), "John.1.1");
		assert.equal(p.parse("約翰福音傳 1:1").osis(), "John.1.1");
		assert.equal(p.parse("聖約翰福音 1:1").osis(), "John.1.1");
		assert.equal(p.parse("約翰福音 1:1").osis(), "John.1.1");
		assert.equal(p.parse("約 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lzh)", () => {
		const samples = [
			"聖若翰傳福音之書卷四 1:1",
			"若翰攸編耶穌基督福音 1:1",
			"若翰傳福音之書 1:1",
			"福音四依約翰 1:1",
			"約翰傳福音書 1:1",
			"約翰福音傳 1:1",
			"聖約翰福音 1:1",
			"約翰福音 1:1",
			"約 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lzh)", () => {
		assert.equal(p.parse("使徒行傳卷五 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("使徒行傳 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("使徒行 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("徒 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lzh)", () => {
		const samples = [
			"使徒行傳卷五 1:1",
			"使徒行傳 1:1",
			"使徒行 1:1",
			"徒 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lzh)", () => {
		assert.equal(p.parse("聖保羅使徒與羅馬輩書卷六 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("福保祿使徒與羅瑪軰書 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("使徒保羅與羅馬輩書 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("使徒保羅達羅馬人書 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("達羅馬人書 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("羅馬書 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("羅 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lzh)", () => {
		const samples = [
			"聖保羅使徒與羅馬輩書卷六 1:1",
			"福保祿使徒與羅瑪軰書 1:1",
			"使徒保羅與羅馬輩書 1:1",
			"使徒保羅達羅馬人書 1:1",
			"達羅馬人書 1:1",
			"羅馬書 1:1",
			"羅 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lzh)", () => {
		assert.equal(p.parse("福保祿使徒與戈林多軰第一書 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("使徒保羅達哥林多人前書 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("使徒保羅達歌林多人前書 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("聖保羅與可林多輩第一書 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("使徒保羅與可林多輩書 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("達哥林多人前書 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("哥林多前書 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("林前 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lzh)", () => {
		const samples = [
			"福保祿使徒與戈林多軰第一書 1:1",
			"使徒保羅達哥林多人前書 1:1",
			"使徒保羅達歌林多人前書 1:1",
			"聖保羅與可林多輩第一書 1:1",
			"使徒保羅與可林多輩書 1:1",
			"達哥林多人前書 1:1",
			"哥林多前書 1:1",
			"林前 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lzh)", () => {
		assert.equal(p.parse("福保祿使徒與戈林多軰第二書 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("使徒保羅與可林多輩第二書 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("使徒保羅達哥林多人後書 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("使徒保羅達歌林多人後書 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("聖保羅與可林多輩第二書 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("達哥林多人後書 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("哥林多後書 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("林後 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lzh)", () => {
		const samples = [
			"福保祿使徒與戈林多軰第二書 1:1",
			"使徒保羅與可林多輩第二書 1:1",
			"使徒保羅達哥林多人後書 1:1",
			"使徒保羅達歌林多人後書 1:1",
			"聖保羅與可林多輩第二書 1:1",
			"達哥林多人後書 1:1",
			"哥林多後書 1:1",
			"林後 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lzh)", () => {
		assert.equal(p.parse("福保祿使徒與戈洛所軰書 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("聖保羅使徒與可羅所輩書 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("使徒保羅與可羅所輩書 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("使徒保羅達哥羅西人書 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("使徒保羅達歌羅西人書 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("達哥羅西人書 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("歌羅西書 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("西 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lzh)", () => {
		const samples = [
			"福保祿使徒與戈洛所軰書 1:1",
			"聖保羅使徒與可羅所輩書 1:1",
			"使徒保羅與可羅所輩書 1:1",
			"使徒保羅達哥羅西人書 1:1",
			"使徒保羅達歌羅西人書 1:1",
			"達哥羅西人書 1:1",
			"歌羅西書 1:1",
			"西 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lzh)", () => {
		assert.equal(p.parse("聖保羅與厄拉氐亞輩書卷七 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("使徒保羅與厄拉氐亞輩書 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("使徒保羅達加拉太人書 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("使徒保羅達迦拉太人書 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("福保祿與雅辣逹軰書 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("保羅達加拉太人書 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("保羅達加拉太書 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("達加拉太人書 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("加拉太書 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("加 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lzh)", () => {
		const samples = [
			"聖保羅與厄拉氐亞輩書卷七 1:1",
			"使徒保羅與厄拉氐亞輩書 1:1",
			"使徒保羅達加拉太人書 1:1",
			"使徒保羅達迦拉太人書 1:1",
			"福保祿與雅辣逹軰書 1:1",
			"保羅達加拉太人書 1:1",
			"保羅達加拉太書 1:1",
			"達加拉太人書 1:1",
			"加拉太書 1:1",
			"加 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lzh)", () => {
		assert.equal(p.parse("聖保羅使徒與以弗所輩書 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("使徒保羅與以弗所輩書 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("使徒保羅達以弗所人書 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("使徙保羅達以弗所人書 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("福保祿與厄弗所軰書 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("保羅達以弗所人書 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("達以弗所人書 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("以弗所書 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("弗 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lzh)", () => {
		const samples = [
			"聖保羅使徒與以弗所輩書 1:1",
			"使徒保羅與以弗所輩書 1:1",
			"使徒保羅達以弗所人書 1:1",
			"使徙保羅達以弗所人書 1:1",
			"福保祿與厄弗所軰書 1:1",
			"保羅達以弗所人書 1:1",
			"達以弗所人書 1:1",
			"以弗所書 1:1",
			"弗 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lzh)", () => {
		assert.equal(p.parse("福保祿與［非邑］里比軰書 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("聖保羅使徒與腓利比輩書 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("使徒保羅與腓利比輩書 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("使徒保羅達腓力此人書 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("使徒保羅達腓力比人書 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("使徒保羅達腓立比人書 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("達腓立比人書 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("腓立比書 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("腓 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lzh)", () => {
		const samples = [
			"福保祿與［非邑］里比軰書 1:1",
			"聖保羅使徒與腓利比輩書 1:1",
			"使徒保羅與腓利比輩書 1:1",
			"使徒保羅達腓力此人書 1:1",
			"使徒保羅達腓力比人書 1:1",
			"使徒保羅達腓立比人書 1:1",
			"達腓立比人書 1:1",
			"腓立比書 1:1",
			"腓 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lzh)", () => {
		assert.equal(p.parse("使徒保羅達帖撒羅尼迦人前書 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("使徒保羅達提撒羅尼迦人前書 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("聖保羅使徒與弟撒羅尼亞輩書 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("使徒保羅與弟撒羅尼亞輩書 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("使徒保羅達帖撒羅尼加前書 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("福保祿與特撒羅軰第一書 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("達帖撒羅尼迦人前書 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("帖撒羅尼迦前書 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("帖前 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lzh)", () => {
		const samples = [
			"使徒保羅達帖撒羅尼迦人前書 1:1",
			"使徒保羅達提撒羅尼迦人前書 1:1",
			"聖保羅使徒與弟撒羅尼亞輩書 1:1",
			"使徒保羅與弟撒羅尼亞輩書 1:1",
			"使徒保羅達帖撒羅尼加前書 1:1",
			"福保祿與特撒羅軰第一書 1:1",
			"達帖撒羅尼迦人前書 1:1",
			"帖撒羅尼迦前書 1:1",
			"帖前 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lzh)", () => {
		assert.equal(p.parse("聖保羅使徒與弟撒羅尼亞輩第二書 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("使徒保羅與弟羅撒尼亞輩第二書 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("使徒保羅達帖撒羅尼迦人後書 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("使徒保羅達提撒羅尼迦人後書 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("使徒保羅達帖撒羅尼加後書 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("福保祿與特撒羅軰第二書 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("達帖撒羅尼迦人後書 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("帖撒羅尼迦後書 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("帖後 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lzh)", () => {
		const samples = [
			"聖保羅使徒與弟撒羅尼亞輩第二書 1:1",
			"使徒保羅與弟羅撒尼亞輩第二書 1:1",
			"使徒保羅達帖撒羅尼迦人後書 1:1",
			"使徒保羅達提撒羅尼迦人後書 1:1",
			"使徒保羅達帖撒羅尼加後書 1:1",
			"福保祿與特撒羅軰第二書 1:1",
			"達帖撒羅尼迦人後書 1:1",
			"帖撒羅尼迦後書 1:1",
			"帖後 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lzh)", () => {
		assert.equal(p.parse("福保祿使徒與氐末陡第一書 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("聖保羅使徒與弟摩氐第一書 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("使徒保羅與弟摩氐第一書 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("使徒保羅達底摩太前書 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("使徒保羅達提摩太前書 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("達提摩太前書 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("提摩太前書 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("提前 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lzh)", () => {
		const samples = [
			"福保祿使徒與氐末陡第一書 1:1",
			"聖保羅使徒與弟摩氐第一書 1:1",
			"使徒保羅與弟摩氐第一書 1:1",
			"使徒保羅達底摩太前書 1:1",
			"使徒保羅達提摩太前書 1:1",
			"達提摩太前書 1:1",
			"提摩太前書 1:1",
			"提前 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lzh)", () => {
		assert.equal(p.parse("福保祿使徒與氐末陡第二書 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("聖保羅使徒與弟摩氐第二書 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("使徒保羅與弟摩氐第二書 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("使徒保羅達底摩太後書 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("使徒保羅達提摩太後書 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("達提摩太後書 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("提摩太後書 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("提後 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lzh)", () => {
		const samples = [
			"福保祿使徒與氐末陡第二書 1:1",
			"聖保羅使徒與弟摩氐第二書 1:1",
			"使徒保羅與弟摩氐第二書 1:1",
			"使徒保羅達底摩太後書 1:1",
			"使徒保羅達提摩太後書 1:1",
			"達提摩太後書 1:1",
			"提摩太後書 1:1",
			"提後 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lzh)", () => {
		assert.equal(p.parse("福保祿使徒與的多書 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("聖保羅使徒與弟多書 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("使徒保羅與弟多書 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("使徒保羅達提多書 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("保羅達底多書 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("達提多書 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("提多書 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("多 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lzh)", () => {
		const samples = [
			"福保祿使徒與的多書 1:1",
			"聖保羅使徒與弟多書 1:1",
			"使徒保羅與弟多書 1:1",
			"使徒保羅達提多書 1:1",
			"保羅達底多書 1:1",
			"達提多書 1:1",
			"提多書 1:1",
			"多 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lzh)", () => {
		assert.equal(p.parse("福保祿使徒與斐肋莫書 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("聖保羅使徒與腓利們書 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("使徒保羅與腓利們書 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("使徒保羅達腓利門書 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("使徒保羅達腓立門書 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("保羅達腓利門書 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("達腓利門書 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("腓利門書 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("門 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lzh)", () => {
		const samples = [
			"福保祿使徒與斐肋莫書 1:1",
			"聖保羅使徒與腓利們書 1:1",
			"使徒保羅與腓利們書 1:1",
			"使徒保羅達腓利門書 1:1",
			"使徒保羅達腓立門書 1:1",
			"保羅達腓利門書 1:1",
			"達腓利門書 1:1",
			"腓利門書 1:1",
			"門 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lzh)", () => {
		assert.equal(p.parse("聖保羅使徒與希比留輩書卷八 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("使徒保羅與希百耳輩書 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("使徒保羅達希伯來人書 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("福保祿使徒與赫伯軰書 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("達希伯來人書 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("希伯來書 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("來 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lzh)", () => {
		const samples = [
			"聖保羅使徒與希比留輩書卷八 1:1",
			"使徒保羅與希百耳輩書 1:1",
			"使徒保羅達希伯來人書 1:1",
			"福保祿使徒與赫伯軰書 1:1",
			"達希伯來人書 1:1",
			"希伯來書 1:1",
			"來 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lzh)", () => {
		assert.equal(p.parse("者米士或稱牙可百之公書 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("者米士即牙可百之公書 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("使徒雅各書 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("雅佮達眾書 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("雅各書 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("雅 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lzh)", () => {
		const samples = [
			"者米士或稱牙可百之公書 1:1",
			"者米士即牙可百之公書 1:1",
			"使徒雅各書 1:1",
			"雅佮達眾書 1:1",
			"雅各書 1:1",
			"雅 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lzh)", () => {
		assert.equal(p.parse("使徒彼多羅之第一公書 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("聖彼多羅之第一公書 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("使徒彼得前書 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("彼得達眾前書 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("彼得前書 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("彼前 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lzh)", () => {
		const samples = [
			"使徒彼多羅之第一公書 1:1",
			"聖彼多羅之第一公書 1:1",
			"使徒彼得前書 1:1",
			"彼得達眾前書 1:1",
			"彼得前書 1:1",
			"彼前 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lzh)", () => {
		assert.equal(p.parse("使徒彼多羅之第二公書 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("聖彼多羅之第二公書 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("使徒彼得後書 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("彼得達眾後書 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("彼得後書 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("彼後 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lzh)", () => {
		const samples = [
			"使徒彼多羅之第二公書 1:1",
			"聖彼多羅之第二公書 1:1",
			"使徒彼得後書 1:1",
			"彼得達眾後書 1:1",
			"彼得後書 1:1",
			"彼後 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lzh)", () => {
		assert.equal(p.parse("聖如大或稱如大士之公書 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("使徒如大之公書 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("使徒猶大書 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("猶大達眾書 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("猶大書 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("猶 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lzh)", () => {
		const samples = [
			"聖如大或稱如大士之公書 1:1",
			"使徒如大之公書 1:1",
			"使徒猶大書 1:1",
			"猶大達眾書 1:1",
			"猶大書 1:1",
			"猶 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (lzh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lzh)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("使徒若翰之第一公書 至 使徒若翰之第三書").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("使徒若翰之第一公書 到 使徒若翰之第三書").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("使徒若翰之第一公書 ～ 使徒若翰之第三書").osis(), "1John.1-3John.1");
	});
});
