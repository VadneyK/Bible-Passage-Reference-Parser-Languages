import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/sin.js";

describe("Localized book Gen (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (sin)", () => {
		assert.equal(p.parse("උත්පත්ති 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("උත් 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (sin)", () => {
		const samples = [
			"උත්පත්ති 1:1",
			"උත් 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (sin)", () => {
		assert.equal(p.parse("නික්මයාම 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("නික්ම 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (sin)", () => {
		const samples = [
			"නික්මයාම 1:1",
			"නික්ම 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (sin)", () => {
		assert.equal(p.parse("ලෙවී ව්‍යවස්ථාව 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ලෙවී කථාව 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ලෙවී 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (sin)", () => {
		const samples = [
			"ලෙවී ව්‍යවස්ථාව 1:1",
			"ලෙවී කථාව 1:1",
			"ලෙවී 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (sin)", () => {
		assert.equal(p.parse("ගණන් කථාව 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ගණන් 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (sin)", () => {
		const samples = [
			"ගණන් කථාව 1:1",
			"ගණන් 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (sin)", () => {
		assert.equal(p.parse("උපදේශකයා හෙවත් සිරාක් 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("සිරාක් 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (sin)", () => {
		const samples = [
			"උපදේශකයා හෙවත් සිරාක් 1:1",
			"සිරාක් 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (sin)", () => {
		assert.equal(p.parse("සලමොන්ගේ ප්‍රඥාව 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("සලමො 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (sin)", () => {
		const samples = [
			"සලමොන්ගේ ප්‍රඥාව 1:1",
			"සලමො 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (sin)", () => {
		assert.equal(p.parse("විලාප ගී 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("විලාප 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (sin)", () => {
		const samples = [
			"විලාප ගී 1:1",
			"විලාප 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (sin)", () => {
		assert.equal(p.parse("එළිදරව්ව 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("එළිදරවු 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("එළිදරව් 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("එළිද 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("එළි 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (sin)", () => {
		const samples = [
			"එළිදරව්ව 1:1",
			"එළිදරවු 1:1",
			"එළිදරව් 1:1",
			"එළිද 1:1",
			"එළි 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (sin)", () => {
		assert.equal(p.parse("ද්විතීය නීති සංග්‍රහය 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ද්වීතීය කථාව 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ද්වි.නී. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ද්වී.නි. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (sin)", () => {
		const samples = [
			"ද්විතීය නීති සංග්‍රහය 1:1",
			"ද්වීතීය කථාව 1:1",
			"ද්වි.නී. 1:1",
			"ද්වී.නි. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (sin)", () => {
		assert.equal(p.parse("ජෝෂුවා 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("යෝෂුවා 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ජෝෂු 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("යෝෂු 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (sin)", () => {
		const samples = [
			"ජෝෂුවා 1:1",
			"යෝෂුවා 1:1",
			"ජෝෂු 1:1",
			"යෝෂු 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (sin)", () => {
		assert.equal(p.parse("විනිශ්චයකාරයන්ගේ පොත 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("වීරාවලිය 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("විනිශ් 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("වීරා 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (sin)", () => {
		const samples = [
			"විනිශ්චයකාරයන්ගේ පොත 1:1",
			"වීරාවලිය 1:1",
			"විනිශ් 1:1",
			"වීරා 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (sin)", () => {
		assert.equal(p.parse("රූත්ගේ කථාව 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("රූත් 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (sin)", () => {
		const samples = [
			"රූත්ගේ කථාව 1:1",
			"රූත් 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (sin)", () => {
		assert.equal(p.parse("යෙසායා 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("යෙසා 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (sin)", () => {
		const samples = [
			"යෙසායා 1:1",
			"යෙසා 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (sin)", () => {
		assert.equal(p.parse("1 සාමුවෙල් 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 සාමු 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. සාමුවෙල් 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. සාමු 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (sin)", () => {
		const samples = [
			"1 සාමුවෙල් 1:1",
			"1 සාමු 1:1",
			"1. සාමුවෙල් 1:1",
			"1. සාමු 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (sin)", () => {
		assert.equal(p.parse("2 සාමුවෙල් 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 සාමු 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. සාමුවෙල් 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. සාමු 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (sin)", () => {
		const samples = [
			"2 සාමුවෙල් 1:1",
			"2 සාමු 1:1",
			"2. සාමුවෙල් 1:1",
			"2. සාමු 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (sin)", () => {
		assert.equal(p.parse("1 රාජාවලියේ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 රාජාවලිය 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 රාජා 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. රාජාවලියේ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. රාජාවලිය 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. රාජා 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (sin)", () => {
		const samples = [
			"1 රාජාවලියේ 1:1",
			"1 රාජාවලිය 1:1",
			"1 රාජා 1:1",
			"1. රාජාවලියේ 1:1",
			"1. රාජාවලිය 1:1",
			"1. රාජා 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (sin)", () => {
		assert.equal(p.parse("2 රාජාවලියේ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 රාජාවලිය 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 රාජා 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. රාජාවලියේ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. රාජාවලිය 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. රාජා 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (sin)", () => {
		const samples = [
			"2 රාජාවලියේ 1:1",
			"2 රාජාවලිය 1:1",
			"2 රාජා 1:1",
			"2. රාජාවලියේ 1:1",
			"2. රාජාවලිය 1:1",
			"2. රාජා 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (sin)", () => {
		assert.equal(p.parse("2 1 වංශාවලිය 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 වංශාවලියේ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 වංශාවලිය 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 වංශා 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. 1 වංශාවලිය 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. වංශාවලියේ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. වංශාවලිය 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. වංශා 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (sin)", () => {
		const samples = [
			"2 1 වංශාවලිය 1:1",
			"2 වංශාවලියේ 1:1",
			"2 වංශාවලිය 1:1",
			"2 වංශා 1:1",
			"2. 1 වංශාවලිය 1:1",
			"2. වංශාවලියේ 1:1",
			"2. වංශාවලිය 1:1",
			"2. වංශා 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (sin)", () => {
		assert.equal(p.parse("1 වංශාවලියේ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 වංශාවලිය 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 වංශා 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. වංශාවලියේ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. වංශාවලිය 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. වංශා 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (sin)", () => {
		const samples = [
			"1 වංශාවලියේ 1:1",
			"1 වංශාවලිය 1:1",
			"1 වංශා 1:1",
			"1. වංශාවලියේ 1:1",
			"1. වංශාවලිය 1:1",
			"1. වංශා 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (sin)", () => {
		assert.equal(p.parse("එස්රා 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (sin)", () => {
		const samples = [
			"එස්රා 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (sin)", () => {
		assert.equal(p.parse("නෙහෙමියා 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("නෙහෙ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (sin)", () => {
		const samples = [
			"නෙහෙමියා 1:1",
			"නෙහෙ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (sin)", () => {
		assert.equal(p.parse("ජෝබ් 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (sin)", () => {
		const samples = [
			"ජෝබ් 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (sin)", () => {
		assert.equal(p.parse("ගීතාවලිය 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ගීතා 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (sin)", () => {
		const samples = [
			"ගීතාවලිය 1:1",
			"ගීතා 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (sin)", () => {
		assert.equal(p.parse("හිතෝපදේශ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("හිතෝ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (sin)", () => {
		const samples = [
			"හිතෝපදේශ 1:1",
			"හිතෝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (sin)", () => {
		assert.equal(p.parse("ධර්මදේශකයා 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ධර්ම 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (sin)", () => {
		const samples = [
			"ධර්මදේශකයා 1:1",
			"ධර්ම 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (sin)", () => {
		assert.equal(p.parse("ප්‍රේම ගී 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ප්‍රේම 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (sin)", () => {
		const samples = [
			"ප්‍රේම ගී 1:1",
			"ප්‍රේම 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (sin)", () => {
		assert.equal(p.parse("ජෙරෙමියා 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ජෙරමියා 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ජෙර 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (sin)", () => {
		const samples = [
			"ජෙරෙමියා 1:1",
			"ජෙරමියා 1:1",
			"ජෙර 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (sin)", () => {
		assert.equal(p.parse("එසකියෙල්ගේ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("එසකියෙල් 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("එසකි 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (sin)", () => {
		const samples = [
			"එසකියෙල්ගේ 1:1",
			"එසකියෙල් 1:1",
			"එසකි 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (sin)", () => {
		assert.equal(p.parse("දානියෙල් 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("දානි 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (sin)", () => {
		const samples = [
			"දානියෙල් 1:1",
			"දානි 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (sin)", () => {
		assert.equal(p.parse("හොසියා 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("හොසි 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (sin)", () => {
		const samples = [
			"හොසියා 1:1",
			"හොසි 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (sin)", () => {
		assert.equal(p.parse("ජෝවෙල් 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ජෝවෙ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (sin)", () => {
		const samples = [
			"ජෝවෙල් 1:1",
			"ජෝවෙ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (sin)", () => {
		assert.equal(p.parse("අාමොස් 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ආමොස් 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ආමො 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (sin)", () => {
		const samples = [
			"අාමොස් 1:1",
			"ආමොස් 1:1",
			"ආමො 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (sin)", () => {
		assert.equal(p.parse("ඔබදියා 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ඔබදි 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (sin)", () => {
		const samples = [
			"ඔබදියා 1:1",
			"ඔබදි 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (sin)", () => {
		assert.equal(p.parse("ජෝනා 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (sin)", () => {
		const samples = [
			"ජෝනා 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (sin)", () => {
		assert.equal(p.parse("මීකා 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (sin)", () => {
		const samples = [
			"මීකා 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (sin)", () => {
		assert.equal(p.parse("නාහුම් 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("නාහූම් 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (sin)", () => {
		const samples = [
			"නාහුම් 1:1",
			"නාහූම් 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (sin)", () => {
		assert.equal(p.parse("හබක්කුක් 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("හබ 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (sin)", () => {
		const samples = [
			"හබක්කුක් 1:1",
			"හබ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (sin)", () => {
		assert.equal(p.parse("ශෙපනියා 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ශෙප 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (sin)", () => {
		const samples = [
			"ශෙපනියා 1:1",
			"ශෙප 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (sin)", () => {
		assert.equal(p.parse("හග්ගයි 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("හග් 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (sin)", () => {
		const samples = [
			"හග්ගයි 1:1",
			"හග් 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (sin)", () => {
		assert.equal(p.parse("සෙකරියා 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("සෙකරි 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (sin)", () => {
		const samples = [
			"සෙකරියා 1:1",
			"සෙකරි 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (sin)", () => {
		assert.equal(p.parse("මලාකි 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("මලාකී 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (sin)", () => {
		const samples = [
			"මලාකි 1:1",
			"මලාකී 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (sin)", () => {
		assert.equal(p.parse("ශුද්ධවර මතෙව් 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ශු. මතෙව් 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("මතෙව් 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("මතෙ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (sin)", () => {
		const samples = [
			"ශුද්ධවර මතෙව් 1:1",
			"ශු. මතෙව් 1:1",
			"මතෙව් 1:1",
			"මතෙ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (sin)", () => {
		assert.equal(p.parse("ශුද්ධවර මාක් 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ශු. මාර්ක් 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("මාර්ක් 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("මාක් 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("මාර් 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (sin)", () => {
		const samples = [
			"ශුද්ධවර මාක් 1:1",
			"ශු. මාර්ක් 1:1",
			"මාර්ක් 1:1",
			"මාක් 1:1",
			"මාර් 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (sin)", () => {
		assert.equal(p.parse("ශුද්ධවර ලූක් 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ශු. ලූක් 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ලූක් 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (sin)", () => {
		const samples = [
			"ශුද්ධවර ලූක් 1:1",
			"ශු. ලූක් 1:1",
			"ලූක් 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (sin)", () => {
		assert.equal(p.parse("ශුද්ධවර ජොහන් 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ශු. යොහන් 1:1").osis(), "John.1.1");
		assert.equal(p.parse("යොහන් 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ජොහ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("යොහ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (sin)", () => {
		const samples = [
			"ශුද්ධවර ජොහන් 1:1",
			"ශු. යොහන් 1:1",
			"යොහන් 1:1",
			"ජොහ 1:1",
			"යොහ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (sin)", () => {
		assert.equal(p.parse("1 ජොහන් 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 යොහන් 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ජොහ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 යොහ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ජොහන් 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. යොහන් 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ජොහ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. යොහ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (sin)", () => {
		const samples = [
			"1 ජොහන් 1:1",
			"1 යොහන් 1:1",
			"1 ජොහ 1:1",
			"1 යොහ 1:1",
			"1. ජොහන් 1:1",
			"1. යොහන් 1:1",
			"1. ජොහ 1:1",
			"1. යොහ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (sin)", () => {
		assert.equal(p.parse("2 ජොහන් 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 යොහන් 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ජොහ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 යොහ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ජොහන් 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. යොහන් 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ජොහ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. යොහ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (sin)", () => {
		const samples = [
			"2 ජොහන් 1:1",
			"2 යොහන් 1:1",
			"2 ජොහ 1:1",
			"2 යොහ 1:1",
			"2. ජොහන් 1:1",
			"2. යොහන් 1:1",
			"2. ජොහ 1:1",
			"2. යොහ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (sin)", () => {
		assert.equal(p.parse("3 ජොහන් 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 යොහන් 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ජොහ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 යොහ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ජොහන් 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. යොහන් 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. ජොහ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. යොහ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (sin)", () => {
		const samples = [
			"3 ජොහන් 1:1",
			"3 යොහන් 1:1",
			"3 ජොහ 1:1",
			"3 යොහ 1:1",
			"3. ජොහන් 1:1",
			"3. යොහන් 1:1",
			"3. ජොහ 1:1",
			"3. යොහ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (sin)", () => {
		assert.equal(p.parse("අපෝස්තුලුවරුන්ගේ ක්‍රියා 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ක්‍රියා 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (sin)", () => {
		const samples = [
			"අපෝස්තුලුවරුන්ගේ ක්‍රියා 1:1",
			"ක්‍රියා 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (sin)", () => {
		assert.equal(p.parse("රෝම හසුන 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("රාේම 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("රෝම 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("රෝ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (sin)", () => {
		const samples = [
			"රෝම හසුන 1:1",
			"රාේම 1:1",
			"රෝම 1:1",
			"රෝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (sin)", () => {
		assert.equal(p.parse("1 කොරින්ති 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 කොරි 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. කොරින්ති 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. කොරි 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (sin)", () => {
		const samples = [
			"1 කොරින්ති 1:1",
			"1 කොරි 1:1",
			"1. කොරින්ති 1:1",
			"1. කොරි 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (sin)", () => {
		assert.equal(p.parse("2 කොරින්ති 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 කොරි 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. කොරින්ති 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. කොරි 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (sin)", () => {
		const samples = [
			"2 කොරින්ති 1:1",
			"2 කොරි 1:1",
			"2. කොරින්ති 1:1",
			"2. කොරි 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (sin)", () => {
		assert.equal(p.parse("කොලොස්සි 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("කොලො 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (sin)", () => {
		const samples = [
			"කොලොස්සි 1:1",
			"කොලො 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (sin)", () => {
		assert.equal(p.parse("ගලාති 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ගලා 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (sin)", () => {
		const samples = [
			"ගලාති 1:1",
			"ගලා 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (sin)", () => {
		assert.equal(p.parse("එපීස 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("එපී 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (sin)", () => {
		const samples = [
			"එපීස 1:1",
			"එපී 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (sin)", () => {
		assert.equal(p.parse("පිලිප්පි 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("පිලිප් 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (sin)", () => {
		const samples = [
			"පිලිප්පි 1:1",
			"පිලිප් 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (sin)", () => {
		assert.equal(p.parse("1 තෙසලෝනික 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 තෙස 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. තෙසලෝනික 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. තෙස 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (sin)", () => {
		const samples = [
			"1 තෙසලෝනික 1:1",
			"1 තෙස 1:1",
			"1. තෙසලෝනික 1:1",
			"1. තෙස 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (sin)", () => {
		assert.equal(p.parse("2 තෙසලෝනික 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 තෙස 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. තෙසලෝනික 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. තෙස 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (sin)", () => {
		const samples = [
			"2 තෙසලෝනික 1:1",
			"2 තෙස 1:1",
			"2. තෙසලෝනික 1:1",
			"2. තෙස 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (sin)", () => {
		assert.equal(p.parse("1 තිමෝති 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 තිමෝ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. තිමෝති 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. තිමෝ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (sin)", () => {
		const samples = [
			"1 තිමෝති 1:1",
			"1 තිමෝ 1:1",
			"1. තිමෝති 1:1",
			"1. තිමෝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (sin)", () => {
		assert.equal(p.parse("2 තිමෝති 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 තිමෝ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. තිමෝති 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. තිමෝ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (sin)", () => {
		const samples = [
			"2 තිමෝති 1:1",
			"2 තිමෝ 1:1",
			"2. තිමෝති 1:1",
			"2. තිමෝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (sin)", () => {
		assert.equal(p.parse("තීතස් 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (sin)", () => {
		const samples = [
			"තීතස් 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (sin)", () => {
		assert.equal(p.parse("පිලෙමොන් 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("පිලෙමො 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("පිලෙ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (sin)", () => {
		const samples = [
			"පිලෙමොන් 1:1",
			"පිලෙමො 1:1",
			"පිලෙ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (sin)", () => {
		assert.equal(p.parse("හෙබ්‍රෙව් 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("හෙබ්‍රෙ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (sin)", () => {
		const samples = [
			"හෙබ්‍රෙව් 1:1",
			"හෙබ්‍රෙ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (sin)", () => {
		assert.equal(p.parse("ජාකොබ් 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("යාකොබ් 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ජාකො 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("යාකො 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (sin)", () => {
		const samples = [
			"ජාකොබ් 1:1",
			"යාකොබ් 1:1",
			"ජාකො 1:1",
			"යාකො 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (sin)", () => {
		assert.equal(p.parse("1 පේතෘස් 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 පේදුරු 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 පේතෘ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 පේදු 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. පේතෘස් 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. පේදුරු 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. පේතෘ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. පේදු 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (sin)", () => {
		const samples = [
			"1 පේතෘස් 1:1",
			"1 පේදුරු 1:1",
			"1 පේතෘ 1:1",
			"1 පේදු 1:1",
			"1. පේතෘස් 1:1",
			"1. පේදුරු 1:1",
			"1. පේතෘ 1:1",
			"1. පේදු 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (sin)", () => {
		assert.equal(p.parse("2 පේතෘස් 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 පේදුරු 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 පේතෘ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 පේදු 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. පේතෘස් 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. පේදුරු 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. පේතෘ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. පේදු 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (sin)", () => {
		const samples = [
			"2 පේතෘස් 1:1",
			"2 පේදුරු 1:1",
			"2 පේතෘ 1:1",
			"2 පේදු 1:1",
			"2. පේතෘස් 1:1",
			"2. පේදුරු 1:1",
			"2. පේතෘ 1:1",
			"2. පේදු 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (sin)", () => {
		assert.equal(p.parse("යූදස් 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ජූද් 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("යූද් 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (sin)", () => {
		const samples = [
			"යූදස් 1:1",
			"ජූද් 1:1",
			"යූද් 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (sin)", () => {
		assert.equal(p.parse("තෝබිත් 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (sin)", () => {
		const samples = [
			"තෝබිත් 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (sin)", () => {
		assert.equal(p.parse("ජුදිත් 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (sin)", () => {
		const samples = [
			"ජුදිත් 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (sin)", () => {
		assert.equal(p.parse("බාරුක් 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (sin)", () => {
		const samples = [
			"බාරුක් 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (sin)", () => {
		assert.equal(p.parse("1 මකබිවරු 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 මකබි 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. මකබිවරු 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. මකබි 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (sin)", () => {
		const samples = [
			"1 මකබිවරු 1:1",
			"1 මකබි 1:1",
			"1. මකබිවරු 1:1",
			"1. මකබි 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (sin)", () => {
		assert.equal(p.parse("2 මකබිවරු 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 මකබි 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. මකබිවරු 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. මකබි 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (sin)", () => {
		const samples = [
			"2 මකබිවරු 1:1",
			"2 මකබි 1:1",
			"2. මකබිවරු 1:1",
			"2. මකබි 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (sin)", () => {
		assert.equal(p.parse("එස්තර් (ග්‍රීක් පිටපත) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("එස්ත (ග්‍රීක්) 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (sin)", () => {
		const samples = [
			"එස්තර් (ග්‍රීක් පිටපත) 1:1",
			"එස්ත (ග්‍රීක්) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (sin)", () => {
		assert.equal(p.parse("එස්තර් 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("එස්ත 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (sin)", () => {
		const samples = [
			"එස්තර් 1:1",
			"එස්ත 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (sin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (sin)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ජොහන් - 3 ජොහන්").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ජොහන් – 3 ජොහන්").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 ජොහන් — 3 ජොහන්").osis(), "1John.1-3John.1");
	});
});
