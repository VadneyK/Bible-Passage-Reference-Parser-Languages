import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/zho.js";

describe("Localized book 1Esd (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (zho)", () => {
		assert.equal(p.parse("以斯拉續編 上卷 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (zho)", () => {
		const samples = [
			"以斯拉續編 上卷 1:1",
			"1Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (zho)", () => {
		assert.equal(p.parse("聖約翰福音 1:1").osis(), "John.1.1");
		assert.equal(p.parse("約翰傳福音書 1:1").osis(), "John.1.1");
		assert.equal(p.parse("聖若望福音 1:1").osis(), "John.1.1");
		assert.equal(p.parse("若望傳的福音 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("約翰福音 1:1").osis(), "John.1.1");
		assert.equal(p.parse("约翰福音 1:1").osis(), "John.1.1");
		assert.equal(p.parse("若望福音 1:1").osis(), "John.1.1");
		assert.equal(p.parse("伊望 1:1").osis(), "John.1.1");
		assert.equal(p.parse("約 1:1").osis(), "John.1.1");
		assert.equal(p.parse("约 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (zho)", () => {
		const samples = [
			"聖約翰福音 1:1",
			"約翰傳福音書 1:1",
			"聖若望福音 1:1",
			"若望傳的福音 1:1",
			"John 1:1",
			"約翰福音 1:1",
			"约翰福音 1:1",
			"若望福音 1:1",
			"伊望 1:1",
			"約 1:1",
			"约 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gen (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (zho)", () => {
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("创世记 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("创世纪 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("創世紀 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("創世記 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("创 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("創 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (zho)", () => {
		const samples = [
			"Gen 1:1",
			"创世记 1:1",
			"创世纪 1:1",
			"創世紀 1:1",
			"創世記 1:1",
			"创 1:1",
			"創 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (zho)", () => {
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("出埃及記 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("出埃及记 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("出埃及 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("出谷紀 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("出 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("出伊及記 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (zho)", () => {
		const samples = [
			"Exod 1:1",
			"出埃及記 1:1",
			"出埃及记 1:1",
			"出埃及 1:1",
			"出谷紀 1:1",
			"出 1:1",
			"出伊及記 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (zho)", () => {
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("彼勒與大龍 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (zho)", () => {
		const samples = [
			"Bel 1:1",
			"彼勒與大龍 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (zho)", () => {
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("利未記 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("利未记 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("利末记 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("肋未紀 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("利 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (zho)", () => {
		const samples = [
			"Lev 1:1",
			"利未記 1:1",
			"利未记 1:1",
			"利末记 1:1",
			"肋未紀 1:1",
			"利 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (zho)", () => {
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("戶籍紀 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("民数记 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("民數記 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("民 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("民數紀畧 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (zho)", () => {
		const samples = [
			"Num 1:1",
			"戶籍紀 1:1",
			"民数记 1:1",
			"民數記 1:1",
			"民 1:1",
			"民數紀畧 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (zho)", () => {
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("德訓篇 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("便西拉智訓 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (zho)", () => {
		const samples = [
			"Sir 1:1",
			"德訓篇 1:1",
			"便西拉智訓 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (zho)", () => {
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("智慧篇 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("所羅門智訓 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (zho)", () => {
		const samples = [
			"Wis 1:1",
			"智慧篇 1:1",
			"所羅門智訓 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (zho)", () => {
		assert.equal(p.parse("若望默示錄 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("启示录 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("啓示錄 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("啟示錄 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("默示錄 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("启 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("啟 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("使徒約翰默示錄 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("傳道約翰默示錄 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("聖若望默示錄 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (zho)", () => {
		const samples = [
			"若望默示錄 1:1",
			"Rev 1:1",
			"启示录 1:1",
			"啓示錄 1:1",
			"啟示錄 1:1",
			"默示錄 1:1",
			"启 1:1",
			"啟 1:1",
			"使徒約翰默示錄 1:1",
			"傳道約翰默示錄 1:1",
			"聖若望默示錄 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (zho)", () => {
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("瑪拿西禱言 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (zho)", () => {
		const samples = [
			"PrMan 1:1",
			"瑪拿西禱言 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (zho)", () => {
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("申命紀 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("申命記 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("申命记 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("申 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (zho)", () => {
		const samples = [
			"Deut 1:1",
			"申命紀 1:1",
			"申命記 1:1",
			"申命记 1:1",
			"申 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (zho)", () => {
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("士师记 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("士師記 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("民長紀 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("士 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (zho)", () => {
		const samples = [
			"Judg 1:1",
			"士师记 1:1",
			"士師記 1:1",
			"民長紀 1:1",
			"士 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (zho)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("盧德傳 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("路得記 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("路得记 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("得 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (zho)", () => {
		const samples = [
			"Ruth 1:1",
			"盧德傳 1:1",
			"路得記 1:1",
			"路得记 1:1",
			"得 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (zho)", () => {
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("以斯拉續編 下卷 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (zho)", () => {
		const samples = [
			"2Esd 1:1",
			"以斯拉續編 下卷 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (zho)", () => {
		assert.equal(p.parse("以賽亚书 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("以賽亞書 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("以赛亚书 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("依撒意亞 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("賽 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("赛 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (zho)", () => {
		const samples = [
			"以賽亚书 1:1",
			"以賽亞書 1:1",
			"以赛亚书 1:1",
			"依撒意亞 1:1",
			"Isa 1:1",
			"賽 1:1",
			"赛 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (zho)", () => {
		assert.equal(p.parse("撒慕爾紀下 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("撒母耳記下 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("撒母耳记下 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("撒下 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("撒母耳後書 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (zho)", () => {
		const samples = [
			"撒慕爾紀下 1:1",
			"撒母耳記下 1:1",
			"撒母耳记下 1:1",
			"2Sam 1:1",
			"撒下 1:1",
			"撒母耳後書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (zho)", () => {
		assert.equal(p.parse("撒慕爾紀上 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("撒母耳記上 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("撒母耳记上 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("撒上 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("撒母耳前書 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (zho)", () => {
		const samples = [
			"撒慕爾紀上 1:1",
			"撒母耳記上 1:1",
			"撒母耳记上 1:1",
			"1Sam 1:1",
			"撒上 1:1",
			"撒母耳前書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (zho)", () => {
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("列王紀下 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("列王纪下 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("列王记下 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("王下 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("列王紀畧下 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (zho)", () => {
		const samples = [
			"2Kgs 1:1",
			"列王紀下 1:1",
			"列王纪下 1:1",
			"列王记下 1:1",
			"王下 1:1",
			"列王紀畧下 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (zho)", () => {
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("列王紀上 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("列王纪上 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("列王记上 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("王上 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("列王紀畧上 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (zho)", () => {
		const samples = [
			"1Kgs 1:1",
			"列王紀上 1:1",
			"列王纪上 1:1",
			"列王记上 1:1",
			"王上 1:1",
			"列王紀畧上 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (zho)", () => {
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("历代志下 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("歷代志下 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("編年紀下 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("代下 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("歷下 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("歷代志畧下 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (zho)", () => {
		const samples = [
			"2Chr 1:1",
			"历代志下 1:1",
			"歷代志下 1:1",
			"編年紀下 1:1",
			"代下 1:1",
			"歷下 1:1",
			"歷代志畧下 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (zho)", () => {
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("历代志上 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("歷代志上 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("編年紀上 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("代上 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("歷上 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("歷代志畧上 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (zho)", () => {
		const samples = [
			"1Chr 1:1",
			"历代志上 1:1",
			"歷代志上 1:1",
			"編年紀上 1:1",
			"代上 1:1",
			"歷上 1:1",
			"歷代志畧上 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (zho)", () => {
		assert.equal(p.parse("厄斯德拉上 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("以斯拉記 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("以斯拉记 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("拉 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("以斯喇書 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (zho)", () => {
		const samples = [
			"厄斯德拉上 1:1",
			"Ezra 1:1",
			"以斯拉記 1:1",
			"以斯拉记 1:1",
			"拉 1:1",
			"以斯喇書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (zho)", () => {
		assert.equal(p.parse("厄斯德拉下 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("尼希米記 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("尼希米记 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("尼 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("尼希米书 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (zho)", () => {
		const samples = [
			"厄斯德拉下 1:1",
			"尼希米記 1:1",
			"尼希米记 1:1",
			"Neh 1:1",
			"尼 1:1",
			"尼希米书 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (zho)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("阿摩司书 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("阿摩司書 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("亞毛斯 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("摩 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("亞麼斯書 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (zho)", () => {
		const samples = [
			"Amos 1:1",
			"阿摩司书 1:1",
			"阿摩司書 1:1",
			"亞毛斯 1:1",
			"摩 1:1",
			"亞麼斯書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (zho)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("約伯傳 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("約伯記 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("约伯记 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("伯 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("約百記 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (zho)", () => {
		const samples = [
			"Job 1:1",
			"約伯傳 1:1",
			"約伯記 1:1",
			"约伯记 1:1",
			"伯 1:1",
			"約百記 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (zho)", () => {
		assert.equal(p.parse("聖詠集 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("詩篇 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("诗篇 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("詩 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("诗 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (zho)", () => {
		const samples = [
			"聖詠集 1:1",
			"Ps 1:1",
			"詩篇 1:1",
			"诗篇 1:1",
			"詩 1:1",
			"诗 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (zho)", () => {
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (zho)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (zho)", () => {
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("箴言 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("箴 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (zho)", () => {
		const samples = [
			"Prov 1:1",
			"箴言 1:1",
			"箴 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (zho)", () => {
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("三童歌 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (zho)", () => {
		const samples = [
			"SgThree 1:1",
			"三童歌 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (zho)", () => {
		assert.equal(p.parse("耶利米哀歌 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("連同哀歌 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("哀 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (zho)", () => {
		const samples = [
			"耶利米哀歌 1:1",
			"連同哀歌 1:1",
			"Lam 1:1",
			"哀 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (zho)", () => {
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("雅歌 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("歌 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (zho)", () => {
		const samples = [
			"Song 1:1",
			"雅歌 1:1",
			"歌 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (zho)", () => {
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("耶利米書信 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (zho)", () => {
		const samples = [
			"EpJer 1:1",
			"耶利米書信 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (zho)", () => {
		assert.equal(p.parse("耶利米书 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("耶利米書 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("耶肋米亞 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("耶 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("耶利米記 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (zho)", () => {
		const samples = [
			"耶利米书 1:1",
			"耶利米書 1:1",
			"耶肋米亞 1:1",
			"Jer 1:1",
			"耶 1:1",
			"耶利米記 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (zho)", () => {
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("以西結书 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("以西結書 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("以西结书 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("厄則克耳 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("結 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("结 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (zho)", () => {
		const samples = [
			"Ezek 1:1",
			"以西結书 1:1",
			"以西結書 1:1",
			"以西结书 1:1",
			"厄則克耳 1:1",
			"結 1:1",
			"结 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (zho)", () => {
		assert.equal(p.parse("但以理书 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("但以理書 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("達尼爾 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("但 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (zho)", () => {
		const samples = [
			"但以理书 1:1",
			"但以理書 1:1",
			"Dan 1:1",
			"達尼爾 1:1",
			"但 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (zho)", () => {
		assert.equal(p.parse("何西阿书 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("何西阿書 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("歐瑟亞 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("何 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (zho)", () => {
		const samples = [
			"何西阿书 1:1",
			"何西阿書 1:1",
			"Hos 1:1",
			"歐瑟亞 1:1",
			"何 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (zho)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("岳厄爾 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("約珥書 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("约珥书 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("约饵书 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("珥 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (zho)", () => {
		const samples = [
			"Joel 1:1",
			"岳厄爾 1:1",
			"約珥書 1:1",
			"约珥书 1:1",
			"约饵书 1:1",
			"珥 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (zho)", () => {
		assert.equal(p.parse("俄巴底亚书 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("俄巴底亞書 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("亞北底亞 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("俄 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("阿巴底亞書 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (zho)", () => {
		const samples = [
			"俄巴底亚书 1:1",
			"俄巴底亞書 1:1",
			"Obad 1:1",
			"亞北底亞 1:1",
			"俄 1:1",
			"阿巴底亞書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (zho)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("約拿書 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("约拿书 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("約納 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("拿 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (zho)", () => {
		const samples = [
			"Jonah 1:1",
			"約拿書 1:1",
			"约拿书 1:1",
			"約納 1:1",
			"拿 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (zho)", () => {
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("弥迦书 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("彌迦書 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("米該亞 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("弥 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("彌 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (zho)", () => {
		const samples = [
			"Mic 1:1",
			"弥迦书 1:1",
			"彌迦書 1:1",
			"米該亞 1:1",
			"弥 1:1",
			"彌 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (zho)", () => {
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("那鴻书 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("那鴻書 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("那鸿书 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("納鴻 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("鴻 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("鸿 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (zho)", () => {
		const samples = [
			"Nah 1:1",
			"那鴻书 1:1",
			"那鴻書 1:1",
			"那鸿书 1:1",
			"納鴻 1:1",
			"鴻 1:1",
			"鸿 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (zho)", () => {
		assert.equal(p.parse("哈巴谷书 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("哈巴谷書 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("哈巴谷 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("哈 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (zho)", () => {
		const samples = [
			"哈巴谷书 1:1",
			"哈巴谷書 1:1",
			"Hab 1:1",
			"哈巴谷 1:1",
			"哈 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (zho)", () => {
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("索福尼亞 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("西番雅书 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("西番雅書 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("番 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (zho)", () => {
		const samples = [
			"Zeph 1:1",
			"索福尼亞 1:1",
			"西番雅书 1:1",
			"西番雅書 1:1",
			"番 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (zho)", () => {
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("哈該书 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("哈該書 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("哈该书 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("哈蓋 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("該 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("该 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (zho)", () => {
		const samples = [
			"Hag 1:1",
			"哈該书 1:1",
			"哈該書 1:1",
			"哈该书 1:1",
			"哈蓋 1:1",
			"該 1:1",
			"该 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (zho)", () => {
		assert.equal(p.parse("玛拉基书 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("瑪拉基亞 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("瑪拉基書 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("玛拉基 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("玛 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("瑪 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("馬拉基書 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (zho)", () => {
		const samples = [
			"玛拉基书 1:1",
			"瑪拉基亞 1:1",
			"瑪拉基書 1:1",
			"Mal 1:1",
			"玛拉基 1:1",
			"玛 1:1",
			"瑪 1:1",
			"馬拉基書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (zho)", () => {
		assert.equal(p.parse("加拉太书 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("加拉太書 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("戛拉提亞 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("迦拉達書 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("加 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("使徒保羅達加拉太人書 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("加拉太 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("聖保羅致加拉太教會書 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("聖保祿加拉達書 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("致加拉達人書信 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (zho)", () => {
		const samples = [
			"加拉太书 1:1",
			"加拉太書 1:1",
			"戛拉提亞 1:1",
			"迦拉達書 1:1",
			"Gal 1:1",
			"加 1:1",
			"使徒保羅達加拉太人書 1:1",
			"加拉太 1:1",
			"聖保羅致加拉太教會書 1:1",
			"聖保祿加拉達書 1:1",
			"致加拉達人書信 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (zho)", () => {
		assert.equal(p.parse("撒加利亞書 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("撒迦利亚书 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("撒迦利亞書 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("匝加利亞 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("撒迦利亞 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("亚 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("亞 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (zho)", () => {
		const samples = [
			"撒加利亞書 1:1",
			"撒迦利亚书 1:1",
			"撒迦利亞書 1:1",
			"Zech 1:1",
			"匝加利亞 1:1",
			"撒迦利亞 1:1",
			"亚 1:1",
			"亞 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (zho)", () => {
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("瑪竇福音 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("馬太福音 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("马太福音 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("瑪特斐 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("太 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("聖馬太福音書 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("馬太傳福音書 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("聖瑪竇福音 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("瑪竇傳的福音 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (zho)", () => {
		const samples = [
			"Matt 1:1",
			"瑪竇福音 1:1",
			"馬太福音 1:1",
			"马太福音 1:1",
			"瑪特斐 1:1",
			"太 1:1",
			"聖馬太福音書 1:1",
			"馬太傳福音書 1:1",
			"聖瑪竇福音 1:1",
			"瑪竇傳的福音 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (zho)", () => {
		assert.equal(p.parse("馬爾谷福音 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("馬可福音 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("马可福音 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("瑪爾克 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("可 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("聖馬可福音書 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("馬可傳福音書 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("聖瑪爾谷福音 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("瑪爾谷傳的福音 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (zho)", () => {
		const samples = [
			"馬爾谷福音 1:1",
			"Mark 1:1",
			"馬可福音 1:1",
			"马可福音 1:1",
			"瑪爾克 1:1",
			"可 1:1",
			"聖馬可福音書 1:1",
			"馬可傳福音書 1:1",
			"聖瑪爾谷福音 1:1",
			"瑪爾谷傳的福音 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (zho)", () => {
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("路加福音 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("魯喀 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("路 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("聖路加福音 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("路加傳福音書 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("路加傳的福音 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (zho)", () => {
		const samples = [
			"Luke 1:1",
			"路加福音 1:1",
			"魯喀 1:1",
			"路 1:1",
			"聖路加福音 1:1",
			"路加傳福音書 1:1",
			"路加傳的福音 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (zho)", () => {
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("伊望第一 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("約翰一書 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("約翰壹書 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("约翰一书 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("约翰壹书 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("若望一書 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("約壹 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("约壹 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("約一 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("约一 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("使徒約翰第一書 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("聖約翰一書 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("聖若望第一書 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("聖若望一書 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (zho)", () => {
		const samples = [
			"1John 1:1",
			"伊望第一 1:1",
			"約翰一書 1:1",
			"約翰壹書 1:1",
			"约翰一书 1:1",
			"约翰壹书 1:1",
			"若望一書 1:1",
			"約壹 1:1",
			"约壹 1:1",
			"約一 1:1",
			"约一 1:1",
			"使徒約翰第一書 1:1",
			"聖約翰一書 1:1",
			"聖若望第一書 1:1",
			"聖若望一書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (zho)", () => {
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("伊望第二 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("約翰二書 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("約翰貳書 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("约翰二书 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("约翰贰书 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("若望二書 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("約貳 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("約贰 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("约贰 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("約二 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("约二 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("使徒約翰第二書 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("聖約翰二書 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("聖若望第二書 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("聖若望二書 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (zho)", () => {
		const samples = [
			"2John 1:1",
			"伊望第二 1:1",
			"約翰二書 1:1",
			"約翰貳書 1:1",
			"约翰二书 1:1",
			"约翰贰书 1:1",
			"若望二書 1:1",
			"約貳 1:1",
			"約贰 1:1",
			"约贰 1:1",
			"約二 1:1",
			"约二 1:1",
			"使徒約翰第二書 1:1",
			"聖約翰二書 1:1",
			"聖若望第二書 1:1",
			"聖若望二書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (zho)", () => {
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("伊望第三 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("約翰三書 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("約翰參書 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("约翰三书 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("约翰叁书 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("若望三書 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("約三 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("約叁 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("约三 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("约叁 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("約翰叁書 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("使徒約翰第三書 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("聖約翰三書 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("聖若望第三書 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("聖若望三書 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (zho)", () => {
		const samples = [
			"3John 1:1",
			"伊望第三 1:1",
			"約翰三書 1:1",
			"約翰參書 1:1",
			"约翰三书 1:1",
			"约翰叁书 1:1",
			"若望三書 1:1",
			"約三 1:1",
			"約叁 1:1",
			"约三 1:1",
			"约叁 1:1",
			"約翰叁書 1:1",
			"使徒約翰第三書 1:1",
			"聖約翰三書 1:1",
			"聖若望第三書 1:1",
			"聖若望三書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (zho)", () => {
		assert.equal(p.parse("羅爾瑪書 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("罗马书 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("羅馬書 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("罗 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("羅 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("使徒保羅達羅馬人書 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("聖保羅致羅馬信徒書 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("聖保祿達羅馬書 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("致羅瑪人書信 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("羅馬人書 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (zho)", () => {
		const samples = [
			"羅爾瑪書 1:1",
			"Rom 1:1",
			"罗马书 1:1",
			"羅馬書 1:1",
			"罗 1:1",
			"羅 1:1",
			"使徒保羅達羅馬人書 1:1",
			"聖保羅致羅馬信徒書 1:1",
			"聖保祿達羅馬書 1:1",
			"致羅瑪人書信 1:1",
			"羅馬人書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (zho)", () => {
		assert.equal(p.parse("哥林多后书 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("哥林多後書 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("格林多後書 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("歌林多後書 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("适凌爾福後 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("林后 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("林後 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("使徒保羅達歌林多人後書 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("哥林多後 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("聖保羅致哥林多教會書二 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("使徒保羅達哥林多人後書 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("聖保祿格林多第二書 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("致格林多人後書 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (zho)", () => {
		const samples = [
			"哥林多后书 1:1",
			"哥林多後書 1:1",
			"格林多後書 1:1",
			"歌林多後書 1:1",
			"适凌爾福後 1:1",
			"2Cor 1:1",
			"林后 1:1",
			"林後 1:1",
			"使徒保羅達歌林多人後書 1:1",
			"哥林多後 1:1",
			"聖保羅致哥林多教會書二 1:1",
			"使徒保羅達哥林多人後書 1:1",
			"聖保祿格林多第二書 1:1",
			"致格林多人後書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (zho)", () => {
		assert.equal(p.parse("哥林多前书 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("哥林多前書 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("格林多前書 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("歌林多前書 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("适凌爾福前 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("林前 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("使徒保羅達歌林多人前書 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("哥林多前 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("聖保羅致哥林多教會書一 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("使徒保羅達哥林多人前書 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("聖保祿格林多第一書 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("致格林多人前書 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (zho)", () => {
		const samples = [
			"哥林多前书 1:1",
			"哥林多前書 1:1",
			"格林多前書 1:1",
			"歌林多前書 1:1",
			"适凌爾福前 1:1",
			"1Cor 1:1",
			"林前 1:1",
			"使徒保羅達歌林多人前書 1:1",
			"哥林多前 1:1",
			"聖保羅致哥林多教會書一 1:1",
			"使徒保羅達哥林多人前書 1:1",
			"聖保祿格林多第一書 1:1",
			"致格林多人前書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (zho)", () => {
		assert.equal(p.parse("以弗所书 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("以弗所書 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("厄弗所書 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("耶斐斯 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("弗 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("使徒保羅達以弗所人書 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("以弗所 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("聖保羅致以弗所教會書 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("聖保祿厄弗所書 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("致厄弗所人書信 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (zho)", () => {
		const samples = [
			"以弗所书 1:1",
			"以弗所書 1:1",
			"厄弗所書 1:1",
			"Eph 1:1",
			"耶斐斯 1:1",
			"弗 1:1",
			"使徒保羅達以弗所人書 1:1",
			"以弗所 1:1",
			"聖保羅致以弗所教會書 1:1",
			"聖保祿厄弗所書 1:1",
			"致厄弗所人書信 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (zho)", () => {
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("斐理伯書 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("腓立比书 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("腓立比書 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("肥利批 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("腓 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("使徒保羅達腓立比人書 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("腓立比 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("聖保羅致腓立比教會書 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("聖保祿斐理伯府書 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("致斐理伯人書信 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("使徒保羅達腓力比人書 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("腓力比書 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (zho)", () => {
		const samples = [
			"Phil 1:1",
			"斐理伯書 1:1",
			"腓立比书 1:1",
			"腓立比書 1:1",
			"肥利批 1:1",
			"腓 1:1",
			"使徒保羅達腓立比人書 1:1",
			"腓立比 1:1",
			"聖保羅致腓立比教會書 1:1",
			"聖保祿斐理伯府書 1:1",
			"致斐理伯人書信 1:1",
			"使徒保羅達腓力比人書 1:1",
			"腓力比書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (zho)", () => {
		assert.equal(p.parse("哥羅森書 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("歌罗西书 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("歌羅西書 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("适羅斯 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("西 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("保羅達歌羅西人書 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("歌羅西 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("聖保羅致歌羅西教會書 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("使徒保羅達哥羅西人書 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("聖保祿哥羅森書 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("致哥羅森人書信 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (zho)", () => {
		const samples = [
			"哥羅森書 1:1",
			"歌罗西书 1:1",
			"歌羅西書 1:1",
			"Col 1:1",
			"适羅斯 1:1",
			"西 1:1",
			"保羅達歌羅西人書 1:1",
			"歌羅西 1:1",
			"聖保羅致歌羅西教會書 1:1",
			"使徒保羅達哥羅西人書 1:1",
			"聖保祿哥羅森書 1:1",
			"致哥羅森人書信 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (zho)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("以斯帖補編 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (zho)", () => {
		const samples = [
			"GkEsth 1:1",
			"以斯帖補編 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (zho)", () => {
		assert.equal(p.parse("艾斯德爾傳 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("以斯帖記 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("以斯帖记 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("斯 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (zho)", () => {
		const samples = [
			"艾斯德爾傳 1:1",
			"Esth 1:1",
			"以斯帖記 1:1",
			"以斯帖记 1:1",
			"斯 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (zho)", () => {
		assert.equal(p.parse("宗徒大事錄 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("使徒行传 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("使徒行傳 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("宗徒行實 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("徒 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (zho)", () => {
		const samples = [
			"宗徒大事錄 1:1",
			"Acts 1:1",
			"使徒行传 1:1",
			"使徒行傳 1:1",
			"宗徒行實 1:1",
			"徒 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (zho)", () => {
		assert.equal(p.parse("多俾亞傳 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("多比傳 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (zho)", () => {
		const samples = [
			"多俾亞傳 1:1",
			"Tob 1:1",
			"多比傳 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (zho)", () => {
		assert.equal(p.parse("友弟德傳 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("猶滴傳 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (zho)", () => {
		const samples = [
			"友弟德傳 1:1",
			"Jdt 1:1",
			"猶滴傳 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (zho)", () => {
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("传道书 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("傳道書 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("訓道篇 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("传 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("傳 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("傳道之書 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (zho)", () => {
		const samples = [
			"Eccl 1:1",
			"传道书 1:1",
			"傳道書 1:1",
			"訓道篇 1:1",
			"传 1:1",
			"傳 1:1",
			"傳道之書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (zho)", () => {
		assert.equal(p.parse("帖撒罗尼迦后书 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("帖撒羅尼迦後書 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("得撒洛尼後書 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("莎倫後 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("帖后 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("帖後 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("使徒保羅達帖撒羅尼迦人後書 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("聖保羅致帖撒羅尼迦教會後書 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("聖保祿德撒洛尼第二書 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("致德撒洛尼人後書 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (zho)", () => {
		const samples = [
			"帖撒罗尼迦后书 1:1",
			"帖撒羅尼迦後書 1:1",
			"2Thess 1:1",
			"得撒洛尼後書 1:1",
			"莎倫後 1:1",
			"帖后 1:1",
			"帖後 1:1",
			"使徒保羅達帖撒羅尼迦人後書 1:1",
			"聖保羅致帖撒羅尼迦教會後書 1:1",
			"聖保祿德撒洛尼第二書 1:1",
			"致德撒洛尼人後書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (zho)", () => {
		assert.equal(p.parse("帖撒罗尼迦前书 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("帖撒羅尼迦前書 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("得撒洛尼前書 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("莎倫前 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("帖前 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("保羅達帖撒羅尼迦人前書 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("聖保羅致帖撒羅尼迦教會前書 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("使徒保羅達帖撒羅尼迦人前書 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("聖保祿德撒洛尼第一書 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("致德撒洛尼人前書 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (zho)", () => {
		const samples = [
			"帖撒罗尼迦前书 1:1",
			"帖撒羅尼迦前書 1:1",
			"1Thess 1:1",
			"得撒洛尼前書 1:1",
			"莎倫前 1:1",
			"帖前 1:1",
			"保羅達帖撒羅尼迦人前書 1:1",
			"聖保羅致帖撒羅尼迦教會前書 1:1",
			"使徒保羅達帖撒羅尼迦人前書 1:1",
			"聖保祿德撒洛尼第一書 1:1",
			"致德撒洛尼人前書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (zho)", () => {
		assert.equal(p.parse("弟茂德後書 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("提摩太后书 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("提摩太後書 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("提摩斐後 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("提后 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("提後 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("使徒保羅達提摩太後書 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("提摩太後 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("聖保羅致提摩太後書 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("聖保祿致第茂德第二書 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("致第茂德後書 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (zho)", () => {
		const samples = [
			"弟茂德後書 1:1",
			"提摩太后书 1:1",
			"提摩太後書 1:1",
			"2Tim 1:1",
			"提摩斐後 1:1",
			"提后 1:1",
			"提後 1:1",
			"使徒保羅達提摩太後書 1:1",
			"提摩太後 1:1",
			"聖保羅致提摩太後書 1:1",
			"聖保祿致第茂德第二書 1:1",
			"致第茂德後書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (zho)", () => {
		assert.equal(p.parse("弟茂德前書 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("提摩太前书 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("提摩太前書 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("提摩斐前 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("提前 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("使徒保羅達提摩太人前書 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("提摩太前 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("聖保羅致提摩太前書 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("使徒保羅達提摩太前書 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("聖保祿致第茂德第一書 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("致第茂德前書 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (zho)", () => {
		const samples = [
			"弟茂德前書 1:1",
			"提摩太前书 1:1",
			"提摩太前書 1:1",
			"1Tim 1:1",
			"提摩斐前 1:1",
			"提前 1:1",
			"使徒保羅達提摩太人前書 1:1",
			"提摩太前 1:1",
			"聖保羅致提摩太前書 1:1",
			"使徒保羅達提摩太前書 1:1",
			"聖保祿致第茂德第一書 1:1",
			"致第茂德前書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (zho)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("弟鐸書 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("提多书 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("提多書 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("提特書 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("多 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("使徒保羅達提多書 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("聖保羅致提多書 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("聖保祿致第鐸書 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("致第鐸書信 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (zho)", () => {
		const samples = [
			"Titus 1:1",
			"弟鐸書 1:1",
			"提多书 1:1",
			"提多書 1:1",
			"提特書 1:1",
			"多 1:1",
			"使徒保羅達提多書 1:1",
			"聖保羅致提多書 1:1",
			"聖保祿致第鐸書 1:1",
			"致第鐸書信 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (zho)", () => {
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("腓利門書 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("腓利门书 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("費肋孟書 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("肥利孟 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("門 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("门 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("使徒保羅達腓利門書 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("腓利門 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("聖保羅致腓利門書 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("聖保祿致費賴孟書 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("致費賴孟書信 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (zho)", () => {
		const samples = [
			"Phlm 1:1",
			"腓利門書 1:1",
			"腓利门书 1:1",
			"費肋孟書 1:1",
			"肥利孟 1:1",
			"門 1:1",
			"门 1:1",
			"使徒保羅達腓利門書 1:1",
			"腓利門 1:1",
			"聖保羅致腓利門書 1:1",
			"聖保祿致費賴孟書 1:1",
			"致費賴孟書信 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (zho)", () => {
		assert.equal(p.parse("希伯來书 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("希伯來書 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("希伯来书 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("耶烏雷爾 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("來 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("来 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("使徒保羅達希伯來人書 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("希伯來 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("告希伯來人書 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("使徒保羅達希百來人書 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("聖保祿致希伯來人書 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("致希伯來人書信 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (zho)", () => {
		const samples = [
			"希伯來书 1:1",
			"希伯來書 1:1",
			"希伯来书 1:1",
			"耶烏雷爾 1:1",
			"Heb 1:1",
			"來 1:1",
			"来 1:1",
			"使徒保羅達希伯來人書 1:1",
			"希伯來 1:1",
			"告希伯來人書 1:1",
			"使徒保羅達希百來人書 1:1",
			"聖保祿致希伯來人書 1:1",
			"致希伯來人書信 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (zho)", () => {
		assert.equal(p.parse("雅各伯書 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("亞适烏 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("雅各书 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("雅各書 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("雅 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("使徒雅各書 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("聖雅各書 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("聖雅各伯書 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("致聖雅各伯書信 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (zho)", () => {
		const samples = [
			"雅各伯書 1:1",
			"Jas 1:1",
			"亞适烏 1:1",
			"雅各书 1:1",
			"雅各書 1:1",
			"雅 1:1",
			"使徒雅各書 1:1",
			"聖雅各書 1:1",
			"聖雅各伯書 1:1",
			"致聖雅各伯書信 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (zho)", () => {
		assert.equal(p.parse("伯多祿後書 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("彼得后书 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("彼得後書 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("撇特爾後 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("彼后 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("彼後 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("使徒彼得後書 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("聖彼得後書 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("聖伯多祿第二書 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("聖伯多祿後書 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (zho)", () => {
		const samples = [
			"伯多祿後書 1:1",
			"2Pet 1:1",
			"彼得后书 1:1",
			"彼得後書 1:1",
			"撇特爾後 1:1",
			"彼后 1:1",
			"彼後 1:1",
			"使徒彼得後書 1:1",
			"聖彼得後書 1:1",
			"聖伯多祿第二書 1:1",
			"聖伯多祿後書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (zho)", () => {
		assert.equal(p.parse("伯多祿前書 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("彼得前书 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("彼得前書 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("撇特爾前 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("彼前 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("使徒彼得前書 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("聖彼得前書 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("聖伯多祿第一書 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("聖伯多祿前書 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (zho)", () => {
		const samples = [
			"伯多祿前書 1:1",
			"1Pet 1:1",
			"彼得前书 1:1",
			"彼得前書 1:1",
			"撇特爾前 1:1",
			"彼前 1:1",
			"使徒彼得前書 1:1",
			"聖彼得前書 1:1",
			"聖伯多祿第一書 1:1",
			"聖伯多祿前書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (zho)", () => {
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("伊屋達 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("犹大书 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("猶大書 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("猶達書 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("犹 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("猶 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("使徒猶大書 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("聖猶大書 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("聖猶達書 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("聖猶達書信 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (zho)", () => {
		const samples = [
			"Jude 1:1",
			"伊屋達 1:1",
			"犹大书 1:1",
			"猶大書 1:1",
			"猶達書 1:1",
			"犹 1:1",
			"猶 1:1",
			"使徒猶大書 1:1",
			"聖猶大書 1:1",
			"聖猶達書 1:1",
			"聖猶達書信 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (zho)", () => {
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("巴路克 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("巴錄書 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (zho)", () => {
		const samples = [
			"Bar 1:1",
			"巴路克 1:1",
			"巴錄書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (zho)", () => {
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("蘇撒拿傳 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (zho)", () => {
		const samples = [
			"Sus 1:1",
			"蘇撒拿傳 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (zho)", () => {
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("瑪加伯下 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("馬加比二書 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (zho)", () => {
		const samples = [
			"2Macc 1:1",
			"瑪加伯下 1:1",
			"馬加比二書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (zho)", () => {
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (zho)", () => {
		const samples = [
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (zho)", () => {
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (zho)", () => {
		const samples = [
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (zho)", () => {
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("瑪加伯上 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("馬加比一書 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (zho)", () => {
		const samples = [
			"1Macc 1:1",
			"瑪加伯上 1:1",
			"馬加比一書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (zho)", () => {
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("約書亞記 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("约书亚记 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("若蘇厄書 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("书 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("書 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (zho)", () => {
		const samples = [
			"Josh 1:1",
			"約書亞記 1:1",
			"约书亚记 1:1",
			"若蘇厄書 1:1",
			"书 1:1",
			"書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (zho)", () => {
		assert.equal(p.parse("Titus 1:1 ～ 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1～2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 ～ 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 ~ 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1~2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 ~ 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 － 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1－2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 － 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 至 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1至2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 至 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 到 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1到2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 到 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (zho)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 chapter 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (zho)", () => {
		assert.equal(p.parse("Exod 1:1 verse 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm verse 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (zho)", () => {
		assert.equal(p.parse("Exod 1:1 和 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 和 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 及 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 及 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 ； 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 ； 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 ， 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 ， 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 參 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 參 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 、 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 、 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (zho)", () => {
		assert.equal(p.parse("Ps 3 篇, 4:2, 5:篇").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (zho)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (zho)", () => {
		assert.deepEqual(p.parse("Lev 1 (CUV)").osis_and_translations(), [["Lev.1","CUV"]]);
		assert.deepEqual(p.parse("Lev 1 (CNV)").osis_and_translations(), [["Lev.1","CNV"]]);
		assert.deepEqual(p.parse("Lev 1 (CUVMP)").osis_and_translations(), [["Lev.1","CUVMP"]]);
	});
});
describe("Parser helper should handle book ranges (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (zho)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1John ～ 3John").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1John ~ 3John").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1John － 3John").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (zho)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
describe("Custom tests (zho)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should find references that directly follow a Chinese character", () => {
		assert.equal(p.parse("见马太福音9:17").osis(), "Matt.9.17");
		assert.equal(p.parse("参林后5:19").osis(), "2Cor.5.19");
		assert.equal(p.parse("耶稣在马太福音5:3说").osis(), "Matt.5.3");
		assert.equal(p.parse("见约一4:19").osis(), "1John.4.19");
	});
	it("should not find references that directly follow a Latin letter", () => {
		assert.equal(p.parse("abc马太福音9:17").osis(), "");
	});
	it("should handle a full-width colon between chapter and verse", () => {
		assert.equal(p.parse("马太福音25：31").osis(), "Matt.25.31");
		assert.equal(p.parse("太5：3，6：9").osis(), "Matt.5.3,Matt.6.9");
		assert.equal(p.parse("他说：5个").osis(), "");
	});
	it("should handle a full-width hyphen as a range", () => {
		assert.equal(p.parse("马太福音25：31－46").osis(), "Matt.25.31-Matt.25.46");
	});
	it("should handle numbered John abbreviations", () => {
		assert.equal(p.parse("约一4:19").osis(), "1John.4.19");
		assert.equal(p.parse("约二1:1").osis(), "2John.1.1");
		assert.equal(p.parse("约三1:4").osis(), "3John.1.4");
		assert.equal(p.parse("约3:16").osis(), "John.3.16");
	});
	it("should handle the common misspelling of Genesis", () => {
		assert.equal(p.parse("创世纪1:1").osis(), "Gen.1.1");
	});
	it("should match known false positives (single-character abbreviations in ordinary words)", () => {
		assert.equal(p.parse("大约3:16").osis(), "John.3.16");
		assert.equal(p.parse("他来3次").osis(), "Heb.3");
		assert.equal(p.parse("加5元").osis(), "Gal.5");
		assert.equal(p.parse("有多1个").osis(), "Titus.1");
	});
	it("should report positions that include title marks", () => {
		assert.equal(p.parse("《创世记》1:1").osis(), "Gen.1.1");
		assert.deepEqual(p.parse("《创世记》1:1").osis_and_indices().map((found) => found.indices), [[0,8]]);
		assert.equal(p.parse("见《创世记》1:1").osis(), "Gen.1.1");
		assert.deepEqual(p.parse("见《创世记》1:1").osis_and_indices().map((found) => found.indices), [[1,9]]);
	});
	it("should match a title mark right after Latin text", () => {
		assert.equal(p.parse("NIV《创世记》1:1").osis(), "Gen.1.1");
		assert.deepEqual(p.parse("NIV《创世记》1:1").osis_and_indices().map((found) => found.indices), [[4,11]]);
	});
});
