import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kor.js";

describe("Localized book John (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kor)", () => {
		assert.equal(p.parse("요한이 전하는 반가운 소식 1:1").osis(), "John.1.1");
		assert.equal(p.parse("요한 복음서 1:1").osis(), "John.1.1");
		assert.equal(p.parse("요한 복음 1:1").osis(), "John.1.1");
		assert.equal(p.parse("요한복음서 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("요한복음 1:1").osis(), "John.1.1");
		assert.equal(p.parse("요한 1:1").osis(), "John.1.1");
		assert.equal(p.parse("요 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kor)", () => {
		const samples = [
			"요한이 전하는 반가운 소식 1:1",
			"요한 복음서 1:1",
			"요한 복음 1:1",
			"요한복음서 1:1",
			"John 1:1",
			"요한복음 1:1",
			"요한 1:1",
			"요 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gen (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kor)", () => {
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("창세기 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("창세 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("창 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("창 세 기 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kor)", () => {
		const samples = [
			"Gen 1:1",
			"창세기 1:1",
			"창세 1:1",
			"창 1:1",
			"창 세 기 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (kor)", () => {
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("출애굽기 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("탈출기 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("탈출 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("출 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (kor)", () => {
		const samples = [
			"Exod 1:1",
			"출애굽기 1:1",
			"탈출기 1:1",
			"탈출 1:1",
			"출 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (kor)", () => {
		assert.equal(p.parse("벨과 뱀 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("벨과 용 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (kor)", () => {
		const samples = [
			"벨과 뱀 1:1",
			"벨과 용 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (kor)", () => {
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("민수기 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("민수 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("민 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (kor)", () => {
		const samples = [
			"Num 1:1",
			"민수기 1:1",
			"민수 1:1",
			"민 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (kor)", () => {
		assert.equal(p.parse("벤시라크의 지혜 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("벤시리크의 지혜 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("벤시라의 지혜 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("벤시라크 지혜 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("벤시라 지혜 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("집회서 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("집회 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (kor)", () => {
		const samples = [
			"벤시라크의 지혜 1:1",
			"벤시리크의 지혜 1:1",
			"벤시라의 지혜 1:1",
			"벤시라크 지혜 1:1",
			"벤시라 지혜 1:1",
			"Sir 1:1",
			"집회서 1:1",
			"집회 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (kor)", () => {
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("지혜서 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("지혜 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (kor)", () => {
		const samples = [
			"Wis 1:1",
			"지혜서 1:1",
			"지혜 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (kor)", () => {
		assert.equal(p.parse("예레미야 애가 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("예레미아애가 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("예레미야애가 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("애가 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("애 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (kor)", () => {
		const samples = [
			"예레미야 애가 1:1",
			"예레미아애가 1:1",
			"예레미야애가 1:1",
			"Lam 1:1",
			"애가 1:1",
			"애 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (kor)", () => {
		assert.equal(p.parse("예레미야의 편지 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (kor)", () => {
		const samples = [
			"예레미야의 편지 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kor)", () => {
		assert.equal(p.parse("요한 계시록 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("요한 묵시록 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("요한계시록 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("요한묵시록 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("묵시 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("계 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("요한에게 나타내 보여 주심 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kor)", () => {
		const samples = [
			"요한 계시록 1:1",
			"요한 묵시록 1:1",
			"요한계시록 1:1",
			"요한묵시록 1:1",
			"Rev 1:1",
			"묵시 1:1",
			"계 1:1",
			"요한에게 나타내 보여 주심 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (kor)", () => {
		assert.equal(p.parse("므나쎄의 기도 1:1").osis(), "PrMan.1.1");
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (kor)", () => {
		const samples = [
			"므나쎄의 기도 1:1",
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (kor)", () => {
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("신명기 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("신명 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("신 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("신 명 기 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (kor)", () => {
		const samples = [
			"Deut 1:1",
			"신명기 1:1",
			"신명 1:1",
			"신 1:1",
			"신 명 기 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (kor)", () => {
		assert.equal(p.parse("여호수아기 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("여호수아 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("여호 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("수 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (kor)", () => {
		const samples = [
			"여호수아기 1:1",
			"Josh 1:1",
			"여호수아 1:1",
			"여호 1:1",
			"수 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (kor)", () => {
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("사사기 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("판관기 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("판관 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("삿 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (kor)", () => {
		const samples = [
			"Judg 1:1",
			"사사기 1:1",
			"판관기 1:1",
			"판관 1:1",
			"삿 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (kor)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("룻기 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("룻 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (kor)", () => {
		const samples = [
			"Ruth 1:1",
			"룻기 1:1",
			"룻 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (kor)", () => {
		assert.equal(p.parse("에스드라 1서 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (kor)", () => {
		const samples = [
			"에스드라 1서 1:1",
			"1Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (kor)", () => {
		assert.equal(p.parse("에스드라 2서 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (kor)", () => {
		const samples = [
			"에스드라 2서 1:1",
			"2Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (kor)", () => {
		assert.equal(p.parse("이사야서 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("이사야 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("이사 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("사 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (kor)", () => {
		const samples = [
			"이사야서 1:1",
			"Isa 1:1",
			"이사야 1:1",
			"이사 1:1",
			"사 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (kor)", () => {
		assert.equal(p.parse("사무엘기 하권 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("사무엘 하 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("사무엘기하 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("사무엘하 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2사무 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("삼하 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (kor)", () => {
		const samples = [
			"사무엘기 하권 1:1",
			"사무엘 하 1:1",
			"사무엘기하 1:1",
			"2Sam 1:1",
			"사무엘하 1:1",
			"2사무 1:1",
			"삼하 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (kor)", () => {
		assert.equal(p.parse("사무엘기 상권 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("사무엘 상 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("사무엘기상 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("사무엘상 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1사무 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("삼상 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (kor)", () => {
		const samples = [
			"사무엘기 상권 1:1",
			"사무엘 상 1:1",
			"사무엘기상 1:1",
			"1Sam 1:1",
			"사무엘상 1:1",
			"1사무 1:1",
			"삼상 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (kor)", () => {
		assert.equal(p.parse("열왕기 하권 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("열왕기 하 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("열왕기하 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2열왕 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("왕하 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (kor)", () => {
		const samples = [
			"열왕기 하권 1:1",
			"열왕기 하 1:1",
			"2Kgs 1:1",
			"열왕기하 1:1",
			"2열왕 1:1",
			"왕하 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (kor)", () => {
		assert.equal(p.parse("열왕기 상권 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("열왕기 상 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("열왕기상 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1열왕 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("왕상 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (kor)", () => {
		const samples = [
			"열왕기 상권 1:1",
			"열왕기 상 1:1",
			"1Kgs 1:1",
			"열왕기상 1:1",
			"1열왕 1:1",
			"왕상 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (kor)", () => {
		assert.equal(p.parse("역대기 하권 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("역대기 하 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("역대지하 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2역대 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("역대하 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("대하 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (kor)", () => {
		const samples = [
			"역대기 하권 1:1",
			"역대기 하 1:1",
			"2Chr 1:1",
			"역대지하 1:1",
			"2역대 1:1",
			"역대하 1:1",
			"대하 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (kor)", () => {
		assert.equal(p.parse("역대기 상권 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("역대기 상 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("역대지상 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1역대 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("역대상 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("대상 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (kor)", () => {
		const samples = [
			"역대기 상권 1:1",
			"역대기 상 1:1",
			"1Chr 1:1",
			"역대지상 1:1",
			"1역대 1:1",
			"역대상 1:1",
			"대상 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (kor)", () => {
		assert.equal(p.parse("에스겔 추가본 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("에스텔 추가본 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (kor)", () => {
		const samples = [
			"에스겔 추가본 1:1",
			"에스텔 추가본 1:1",
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (kor)", () => {
		assert.equal(p.parse("에스테르기 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("에스더기 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("에스더서 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("에스더 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("에스텔 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("에스 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("에 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (kor)", () => {
		const samples = [
			"에스테르기 1:1",
			"Esth 1:1",
			"에스더기 1:1",
			"에스더서 1:1",
			"에스더 1:1",
			"에스텔 1:1",
			"에스 1:1",
			"에 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (kor)", () => {
		assert.equal(p.parse("느헤미야기 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("느헤미야서 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("느헤미아 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("느헤미야 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("느헤 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("느 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (kor)", () => {
		const samples = [
			"느헤미야기 1:1",
			"느헤미야서 1:1",
			"느헤미아 1:1",
			"느헤미야 1:1",
			"Neh 1:1",
			"느헤 1:1",
			"느 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (kor)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("욥기 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("욥 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (kor)", () => {
		const samples = [
			"Job 1:1",
			"욥기 1:1",
			"욥 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (kor)", () => {
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("시편 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("시 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (kor)", () => {
		const samples = [
			"Ps 1:1",
			"시편 1:1",
			"시 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (kor)", () => {
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (kor)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (kor)", () => {
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("잠언 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("잠 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (kor)", () => {
		const samples = [
			"Prov 1:1",
			"잠언 1:1",
			"잠 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kor)", () => {
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("사도행전 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("사도 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("행 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("선교활동 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kor)", () => {
		const samples = [
			"Acts 1:1",
			"사도행전 1:1",
			"사도 1:1",
			"행 1:1",
			"선교활동 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (kor)", () => {
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("전도서 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("코헬렛 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("코헬 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("전 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (kor)", () => {
		const samples = [
			"Eccl 1:1",
			"전도서 1:1",
			"코헬렛 1:1",
			"코헬 1:1",
			"전 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (kor)", () => {
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (kor)", () => {
		const samples = [
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (kor)", () => {
		assert.equal(p.parse("예레미야서 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("예레미아 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("예레미야 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("예레 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("렘 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (kor)", () => {
		const samples = [
			"예레미야서 1:1",
			"예레미아 1:1",
			"예레미야 1:1",
			"Jer 1:1",
			"예레 1:1",
			"렘 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kor)", () => {
		assert.equal(p.parse("필레몬에게 보낸 서간 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("빌레몬서 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("필레몬서 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("필레 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("본 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("빌레몬에게 보내는 편지 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kor)", () => {
		const samples = [
			"필레몬에게 보낸 서간 1:1",
			"Phlm 1:1",
			"빌레몬서 1:1",
			"필레몬서 1:1",
			"필레 1:1",
			"본 1:1",
			"빌레몬에게 보내는 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (kor)", () => {
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("레위기 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("레위 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("레 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (kor)", () => {
		const samples = [
			"Lev 1:1",
			"레위기 1:1",
			"레위 1:1",
			"레 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (kor)", () => {
		assert.equal(p.parse("에제키엘서 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("에스겔서 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("에제키엘 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("에스겔 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("에제 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("겔 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (kor)", () => {
		const samples = [
			"에제키엘서 1:1",
			"Ezek 1:1",
			"에스겔서 1:1",
			"에제키엘 1:1",
			"에스겔 1:1",
			"에제 1:1",
			"겔 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (kor)", () => {
		assert.equal(p.parse("다니엘서 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("다니엘 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("다니 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("단 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (kor)", () => {
		const samples = [
			"다니엘서 1:1",
			"Dan 1:1",
			"다니엘 1:1",
			"다니 1:1",
			"단 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (kor)", () => {
		assert.equal(p.parse("호세아서 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("호세아 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("호세 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("호 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (kor)", () => {
		const samples = [
			"호세아서 1:1",
			"Hos 1:1",
			"호세아 1:1",
			"호세 1:1",
			"호 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (kor)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("요엘서 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("요엘 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("욜 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (kor)", () => {
		const samples = [
			"Joel 1:1",
			"요엘서 1:1",
			"요엘 1:1",
			"욜 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (kor)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("아모스서 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("아모스 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("아모 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("암 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (kor)", () => {
		const samples = [
			"Amos 1:1",
			"아모스서 1:1",
			"아모스 1:1",
			"아모 1:1",
			"암 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (kor)", () => {
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("에스라기 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("에즈라기 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("에스라 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("에즈라 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("에즈 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("스 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (kor)", () => {
		const samples = [
			"Ezra 1:1",
			"에스라기 1:1",
			"에즈라기 1:1",
			"에스라 1:1",
			"에즈라 1:1",
			"에즈 1:1",
			"스 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (kor)", () => {
		assert.equal(p.parse("오바드야서 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("오바댜서 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("오바디야 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("오바댜 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("오바 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("옵 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (kor)", () => {
		const samples = [
			"오바드야서 1:1",
			"Obad 1:1",
			"오바댜서 1:1",
			"오바디야 1:1",
			"오바댜 1:1",
			"오바 1:1",
			"옵 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (kor)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("요나서 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("요나 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("욘 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("요 나 서 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (kor)", () => {
		const samples = [
			"Jonah 1:1",
			"요나서 1:1",
			"요나 1:1",
			"욘 1:1",
			"요 나 서 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (kor)", () => {
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("미가서 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("미카서 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("미가 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("미카 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("미 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (kor)", () => {
		const samples = [
			"Mic 1:1",
			"미가서 1:1",
			"미카서 1:1",
			"미가 1:1",
			"미카 1:1",
			"미 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (kor)", () => {
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("수산나 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (kor)", () => {
		const samples = [
			"Sus 1:1",
			"수산나 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (kor)", () => {
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("나훔서 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("나훔 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("나 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (kor)", () => {
		const samples = [
			"Nah 1:1",
			"나훔서 1:1",
			"나훔 1:1",
			"나 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (kor)", () => {
		assert.equal(p.parse("하바쿡서 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("하박국서 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("하바꾹 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("하박국 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("하바 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("합 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (kor)", () => {
		const samples = [
			"하바쿡서 1:1",
			"하박국서 1:1",
			"Hab 1:1",
			"하바꾹 1:1",
			"하박국 1:1",
			"하바 1:1",
			"합 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (kor)", () => {
		assert.equal(p.parse("스바니야서 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("스바냐서 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("스바니야 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("스바냐 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("스바 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("습 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (kor)", () => {
		const samples = [
			"스바니야서 1:1",
			"Zeph 1:1",
			"스바냐서 1:1",
			"스바니야 1:1",
			"스바냐 1:1",
			"스바 1:1",
			"습 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (kor)", () => {
		assert.equal(p.parse("하까이서 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("학개서 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("하까 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("하깨 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("학개 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("학 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (kor)", () => {
		const samples = [
			"하까이서 1:1",
			"Hag 1:1",
			"학개서 1:1",
			"하까 1:1",
			"하깨 1:1",
			"학개 1:1",
			"학 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (kor)", () => {
		assert.equal(p.parse("즈카르야서 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("스가랴서 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("즈가리야 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("스가랴 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("즈카 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("슥 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (kor)", () => {
		const samples = [
			"즈카르야서 1:1",
			"Zech 1:1",
			"스가랴서 1:1",
			"즈가리야 1:1",
			"스가랴 1:1",
			"즈카 1:1",
			"슥 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (kor)", () => {
		assert.equal(p.parse("말라기서 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("말라키서 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("말라기 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("말라 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("말 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (kor)", () => {
		const samples = [
			"말라기서 1:1",
			"말라키서 1:1",
			"Mal 1:1",
			"말라기 1:1",
			"말라 1:1",
			"말 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kor)", () => {
		assert.equal(p.parse("갈라티아 신자들에게 보낸 서간 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("갈라디아서 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("갈라 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("갈 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("갈라디아 사람들에게 보내는 편지 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kor)", () => {
		const samples = [
			"갈라티아 신자들에게 보낸 서간 1:1",
			"갈라디아서 1:1",
			"Gal 1:1",
			"갈라 1:1",
			"갈 1:1",
			"갈라디아 사람들에게 보내는 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (kor)", () => {
		assert.equal(p.parse("솔로몬의 노래 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("아가 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("아 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (kor)", () => {
		const samples = [
			"솔로몬의 노래 1:1",
			"Song 1:1",
			"아가 1:1",
			"아 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kor)", () => {
		assert.equal(p.parse("마태오 복음서 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("마태오 복음 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("마태복음서 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("마태복음 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("마태 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("마 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("마태가 전하는 반가운 소식 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kor)", () => {
		const samples = [
			"마태오 복음서 1:1",
			"마태오 복음 1:1",
			"마태복음서 1:1",
			"Matt 1:1",
			"마태복음 1:1",
			"마태 1:1",
			"마 1:1",
			"마태가 전하는 반가운 소식 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kor)", () => {
		assert.equal(p.parse("마르코 복음서 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("마르코 복음 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("마가복음서 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("마가복음 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("마가 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("마르 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("막 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("마가가 전하는 반가운 소식 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kor)", () => {
		const samples = [
			"마르코 복음서 1:1",
			"마르코 복음 1:1",
			"마가복음서 1:1",
			"Mark 1:1",
			"마가복음 1:1",
			"마가 1:1",
			"마르 1:1",
			"막 1:1",
			"마가가 전하는 반가운 소식 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kor)", () => {
		assert.equal(p.parse("루카 복음서 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("누가복음서 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("루카 복음 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("누가복음 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("누가 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("루카 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("눅 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("누가가 전하는 반가운 소식 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kor)", () => {
		const samples = [
			"루카 복음서 1:1",
			"누가복음서 1:1",
			"루카 복음 1:1",
			"Luke 1:1",
			"누가복음 1:1",
			"누가 1:1",
			"루카 1:1",
			"눅 1:1",
			"누가가 전하는 반가운 소식 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kor)", () => {
		assert.equal(p.parse("요한의 첫째 서간 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("요한1서 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("요한일서 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1요한 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("요일 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("요한의 첫 번째 편지 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kor)", () => {
		const samples = [
			"요한의 첫째 서간 1:1",
			"1John 1:1",
			"요한1서 1:1",
			"요한일서 1:1",
			"1요한 1:1",
			"요일 1:1",
			"요한의 첫 번째 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kor)", () => {
		assert.equal(p.parse("요한의 둘째 서간 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("요한2서 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("요한이서 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2요한 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("요이 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("요한의 두 번째 편지 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kor)", () => {
		const samples = [
			"요한의 둘째 서간 1:1",
			"2John 1:1",
			"요한2서 1:1",
			"요한이서 1:1",
			"2요한 1:1",
			"요이 1:1",
			"요한의 두 번째 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kor)", () => {
		assert.equal(p.parse("요한의 셋째 서간 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("요한3서 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("요한삼서 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3요한 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("요삼 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("요한의 세 번째 편지 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kor)", () => {
		const samples = [
			"요한의 셋째 서간 1:1",
			"3John 1:1",
			"요한3서 1:1",
			"요한삼서 1:1",
			"3요한 1:1",
			"요삼 1:1",
			"요한의 세 번째 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kor)", () => {
		assert.equal(p.parse("로마 신자들에게 보낸 서간 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("로마서 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("로마 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("롬 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("로마 사람들에게 보내는 편지 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kor)", () => {
		const samples = [
			"로마 신자들에게 보낸 서간 1:1",
			"Rom 1:1",
			"로마서 1:1",
			"로마 1:1",
			"롬 1:1",
			"로마 사람들에게 보내는 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kor)", () => {
		assert.equal(p.parse("코린토 신자들에게 보낸 둘째 서간 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("고린도2서 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("고린도후서 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("코린토2서 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2코린 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("고후 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("고린도 사람들에게 보내는 두 번째 편지 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kor)", () => {
		const samples = [
			"코린토 신자들에게 보낸 둘째 서간 1:1",
			"고린도2서 1:1",
			"고린도후서 1:1",
			"코린토2서 1:1",
			"2Cor 1:1",
			"2코린 1:1",
			"고후 1:1",
			"고린도 사람들에게 보내는 두 번째 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kor)", () => {
		assert.equal(p.parse("코린토 신자들에게 보낸 첫째 서간 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("고린도1서 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("고린도전서 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("코린토1서 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1코린 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("고전 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("고린도 사람들에게 보내는 첫 번째 편지 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kor)", () => {
		const samples = [
			"코린토 신자들에게 보낸 첫째 서간 1:1",
			"고린도1서 1:1",
			"고린도전서 1:1",
			"코린토1서 1:1",
			"1Cor 1:1",
			"1코린 1:1",
			"고전 1:1",
			"고린도 사람들에게 보내는 첫 번째 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kor)", () => {
		assert.equal(p.parse("에페소 신자들에게 보낸 서간 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("에베소서 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("에페소서 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("에페 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("엡 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("에베소 사람들에게 보내는 편지 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kor)", () => {
		const samples = [
			"에페소 신자들에게 보낸 서간 1:1",
			"에베소서 1:1",
			"에페소서 1:1",
			"Eph 1:1",
			"에페 1:1",
			"엡 1:1",
			"에베소 사람들에게 보내는 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kor)", () => {
		assert.equal(p.parse("필리피 신자들에게 보낸 서간 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("빌립보서 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("필리피서 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("필리 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("빌 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("빌립보 사람들에게 보내는 편지 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kor)", () => {
		const samples = [
			"필리피 신자들에게 보낸 서간 1:1",
			"Phil 1:1",
			"빌립보서 1:1",
			"필리피서 1:1",
			"필리 1:1",
			"빌 1:1",
			"빌립보 사람들에게 보내는 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kor)", () => {
		assert.equal(p.parse("콜로새 신자들에게 보낸 서간 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("골로새서 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("콜로새서 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("콜로 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("골 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("골로새 사람들에게 보내는 편지 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kor)", () => {
		const samples = [
			"콜로새 신자들에게 보낸 서간 1:1",
			"골로새서 1:1",
			"콜로새서 1:1",
			"Col 1:1",
			"콜로 1:1",
			"골 1:1",
			"골로새 사람들에게 보내는 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kor)", () => {
		assert.equal(p.parse("테살로니카 신자들에게 보낸 둘째 서간 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("데살로니가2서 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("데살로니가후서 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("테살로니카2서 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2테살 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("살후 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("데살로니가 사람들에게 보내는 두 번째 편지 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kor)", () => {
		const samples = [
			"테살로니카 신자들에게 보낸 둘째 서간 1:1",
			"데살로니가2서 1:1",
			"데살로니가후서 1:1",
			"테살로니카2서 1:1",
			"2Thess 1:1",
			"2테살 1:1",
			"살후 1:1",
			"데살로니가 사람들에게 보내는 두 번째 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kor)", () => {
		assert.equal(p.parse("테살로니카 신자들에게 보낸 첫째 서간 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("데살로니가1서 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("데살로니가전서 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("테살로니카1서 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1테살 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("살전 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("데살로니가 사람들에게 보내는 첫 번째 편지 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kor)", () => {
		const samples = [
			"테살로니카 신자들에게 보낸 첫째 서간 1:1",
			"데살로니가1서 1:1",
			"데살로니가전서 1:1",
			"테살로니카1서 1:1",
			"1Thess 1:1",
			"1테살 1:1",
			"살전 1:1",
			"데살로니가 사람들에게 보내는 첫 번째 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kor)", () => {
		assert.equal(p.parse("티모테오에게 보낸 둘째 서간 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("티모테오2서 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("디모데2서 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("디모데후서 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2티모 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("딤후 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("디모데에게 보내는 두 번째 편지 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kor)", () => {
		const samples = [
			"티모테오에게 보낸 둘째 서간 1:1",
			"티모테오2서 1:1",
			"디모데2서 1:1",
			"디모데후서 1:1",
			"2Tim 1:1",
			"2티모 1:1",
			"딤후 1:1",
			"디모데에게 보내는 두 번째 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kor)", () => {
		assert.equal(p.parse("티모테오에게 보낸 첫째 서간 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("티모테오1서 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("디모데1서 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("디모데전서 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1티모 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("딤전 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("디모데에게 보내는 첫 번째 편지 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kor)", () => {
		const samples = [
			"티모테오에게 보낸 첫째 서간 1:1",
			"티모테오1서 1:1",
			"디모데1서 1:1",
			"디모데전서 1:1",
			"1Tim 1:1",
			"1티모 1:1",
			"딤전 1:1",
			"디모데에게 보내는 첫 번째 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kor)", () => {
		assert.equal(p.parse("티토에게 보낸 서간 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("디도서 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("티토서 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("티토 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("딛 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("디도에게 보내는 편지 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kor)", () => {
		const samples = [
			"티토에게 보낸 서간 1:1",
			"Titus 1:1",
			"디도서 1:1",
			"티토서 1:1",
			"티토 1:1",
			"딛 1:1",
			"디도에게 보내는 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kor)", () => {
		assert.equal(p.parse("히브리인들에게 보낸 서간 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("히브리서 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("히브 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("히 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("히브리 사람들에게 보내는 편지 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kor)", () => {
		const samples = [
			"히브리인들에게 보낸 서간 1:1",
			"히브리서 1:1",
			"Heb 1:1",
			"히브 1:1",
			"히 1:1",
			"히브리 사람들에게 보내는 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kor)", () => {
		assert.equal(p.parse("야고보 서간 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("야고보서 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("야고 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("약 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("야고보의 편지 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kor)", () => {
		const samples = [
			"야고보 서간 1:1",
			"야고보서 1:1",
			"Jas 1:1",
			"야고 1:1",
			"약 1:1",
			"야고보의 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kor)", () => {
		assert.equal(p.parse("베드로의 둘째 서간 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("베드로2서 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("베드로후서 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2베드 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("벧후 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("베드로의 두 번째 편지 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kor)", () => {
		const samples = [
			"베드로의 둘째 서간 1:1",
			"베드로2서 1:1",
			"베드로후서 1:1",
			"2Pet 1:1",
			"2베드 1:1",
			"벧후 1:1",
			"베드로의 두 번째 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kor)", () => {
		assert.equal(p.parse("베드로의 첫째 서간 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("베드로1서 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("베드로전서 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1베드 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("벧전 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("베드로의 첫 번째 편지 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kor)", () => {
		const samples = [
			"베드로의 첫째 서간 1:1",
			"베드로1서 1:1",
			"베드로전서 1:1",
			"1Pet 1:1",
			"1베드 1:1",
			"벧전 1:1",
			"베드로의 첫 번째 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kor)", () => {
		assert.equal(p.parse("유다 서간 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("유다서 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("유다 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("유 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("유다의 편지 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kor)", () => {
		const samples = [
			"유다 서간 1:1",
			"Jude 1:1",
			"유다서 1:1",
			"유다 1:1",
			"유 1:1",
			"유다의 편지 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (kor)", () => {
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("토비트 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("토빗기 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("토빗 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (kor)", () => {
		const samples = [
			"Tob 1:1",
			"토비트 1:1",
			"토빗기 1:1",
			"토빗 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (kor)", () => {
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("유딧기 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("유딧 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (kor)", () => {
		const samples = [
			"Jdt 1:1",
			"유딧기 1:1",
			"유딧 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (kor)", () => {
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("바룩서 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("바룩 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (kor)", () => {
		const samples = [
			"Bar 1:1",
			"바룩서 1:1",
			"바룩 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (kor)", () => {
		assert.equal(p.parse("마카베오기 하권 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("마카베오하 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2마카 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (kor)", () => {
		const samples = [
			"마카베오기 하권 1:1",
			"2Macc 1:1",
			"마카베오하 1:1",
			"2마카 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (kor)", () => {
		assert.equal(p.parse("마카베오 3서 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3마카 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (kor)", () => {
		const samples = [
			"마카베오 3서 1:1",
			"3Macc 1:1",
			"3마카 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (kor)", () => {
		assert.equal(p.parse("마카베오 4서 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4마카 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (kor)", () => {
		const samples = [
			"마카베오 4서 1:1",
			"4Macc 1:1",
			"4마카 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (kor)", () => {
		assert.equal(p.parse("마카베오기 상권 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("마카베오상 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1마카 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (kor)", () => {
		const samples = [
			"마카베오기 상권 1:1",
			"1Macc 1:1",
			"마카베오상 1:1",
			"1마카 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (kor)", () => {
		assert.equal(p.parse("Titus 1:1 ～ 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1～2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 ～ 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 ~ 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1~2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 ~ 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 부터 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1부터2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 부터 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (kor)", () => {
		assert.equal(p.parse("Titus 1:1, 장 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 장 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (kor)", () => {
		assert.equal(p.parse("Exod 1:1 절 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 절 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (kor)", () => {
		assert.equal(p.parse("Exod 1:1 과 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 과 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 와 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 와 6").osis(), "Phlm.1.2,Phlm.1.6");
		assert.equal(p.parse("Exod 1:1 and 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 and 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (kor)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (kor)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (kor)", () => {
		assert.deepEqual(p.parse("Lev 1 (KLB)").osis_and_translations(), [["Lev.1","KLB"]]);
	});
});
describe("Parser helper should handle book ranges (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kor)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("요한의 첫째 서간 ～ 요한의 셋째 서간").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("요한의 첫째 서간 ~ 요한의 셋째 서간").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("요한의 첫째 서간 부터 요한의 셋째 서간").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (kor)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
describe("Custom tests (kor)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should include the verse after a Psalm number", () => {
		assert.equal(p.parse("시편 23편 1절").osis(), "Ps.23.1");
		assert.deepEqual(p.parse("시편 23편 1절").osis_and_indices().map((found) => found.indices), [[0,9]]);
	});
	it("should read ordinal prefixes on both chapter and verse", () => {
		assert.equal(p.parse("요한복음 제3장 제16절").osis(), "John.3.16");
		assert.deepEqual(p.parse("요한복음 제3장 제16절").osis_and_indices().map((found) => found.indices), [[0,13]]);
	});
});
