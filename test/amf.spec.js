import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/amf.js";

describe("Localized book Deut (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (amf)", () => {
		assert.equal(p.parse("Lansin Thaapadhoono Yiggino 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Yiggi 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (amf)", () => {
		const samples = [
			"Lansin Thaapadhoono Yiggino 1:1",
			"Yiggi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (amf)", () => {
		assert.equal(p.parse("Yittsadhaanasa Waadimano 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Yi Waa 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (amf)", () => {
		const samples = [
			"Yittsadhaanasa Waadimano 1:1",
			"Yi Waa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (amf)", () => {
		assert.equal(p.parse("Nashimmakkon Saadimeno 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Nashi Saad 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (amf)", () => {
		const samples = [
			"Nashimmakkon Saadimeno 1:1",
			"Nashi Saad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (amf)", () => {
		assert.equal(p.parse("Lansoa Haydhon Giyea 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Haydhon 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (amf)", () => {
		const samples = [
			"Lansoa Haydhon Giyea 1:1",
			"2 Haydhon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (amf)", () => {
		assert.equal(p.parse("Ecclesiastes Makibib 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (amf)", () => {
		const samples = [
			"Ecclesiastes Makibib 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (amf)", () => {
		assert.equal(p.parse("Lewi Eenasa Yiggino 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lewi 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (amf)", () => {
		const samples = [
			"Lewi Eenasa Yiggino 1:1",
			"Lewi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (amf)", () => {
		assert.equal(p.parse("Wannissa Shedintono 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Wa Shedi 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (amf)", () => {
		const samples = [
			"Wannissa Shedintono 1:1",
			"Wa Shedi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (amf)", () => {
		assert.equal(p.parse("Eenaam Paydadhoono 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Payda 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (amf)", () => {
		const samples = [
			"Eenaam Paydadhoono 1:1",
			"Payda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (amf)", () => {
		assert.equal(p.parse("Bira Haydhon Giyea 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Haydhon 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (amf)", () => {
		const samples = [
			"Bira Haydhon Giyea 1:1",
			"1 Haydhon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (amf)", () => {
		assert.equal(p.parse("Lansoa Thimaatoos 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Thima 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (amf)", () => {
		const samples = [
			"Lansoa Thimaatoos 1:1",
			"2 Thima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (amf)", () => {
		assert.equal(p.parse("Lansoa Bhethiroos 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Bhethi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (amf)", () => {
		const samples = [
			"Lansoa Bhethiroos 1:1",
			"2 Bhethi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (amf)", () => {
		assert.equal(p.parse("Ermeassa Qaytino 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Erme Qay 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (amf)", () => {
		const samples = [
			"Ermeassa Qaytino 1:1",
			"Erme Qay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (amf)", () => {
		assert.equal(p.parse("Lansoa Qorontoos 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Qoro 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (amf)", () => {
		const samples = [
			"Lansoa Qorontoos 1:1",
			"2 Qoro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (amf)", () => {
		assert.equal(p.parse("Lansoa Teselonqe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tese 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (amf)", () => {
		const samples = [
			"Lansoa Teselonqe 1:1",
			"2 Tese 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (amf)", () => {
		assert.equal(p.parse("Makkansoa Wannis 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Wannis 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (amf)", () => {
		const samples = [
			"Makkansoa Wannis 1:1",
			"3 Wannis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (amf)", () => {
		assert.equal(p.parse("Bira Thimaatoos 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Thima 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (amf)", () => {
		const samples = [
			"Bira Thimaatoos 1:1",
			"1 Thima 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (amf)", () => {
		assert.equal(p.parse("Bira Bhethiroos 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Bhethi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (amf)", () => {
		const samples = [
			"Bira Bhethiroos 1:1",
			"1 Bhethi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (amf)", () => {
		assert.equal(p.parse("Lansoa Saameel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Saam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (amf)", () => {
		const samples = [
			"Lansoa Saameel 1:1",
			"2 Saam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (amf)", () => {
		assert.equal(p.parse("Bira Qorontoos 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Qoro 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (amf)", () => {
		const samples = [
			"Bira Qorontoos 1:1",
			"1 Qoro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (amf)", () => {
		assert.equal(p.parse("Bira Teselonqe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tese 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (amf)", () => {
		const samples = [
			"Bira Teselonqe 1:1",
			"1 Tese 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (amf)", () => {
		assert.equal(p.parse("Pirdayna Eena 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Pirda 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (amf)", () => {
		const samples = [
			"Pirdayna Eena 1:1",
			"Pirda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (amf)", () => {
		assert.equal(p.parse("Lansoa Wannis 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Wannis 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (amf)", () => {
		const samples = [
			"Lansoa Wannis 1:1",
			"2 Wannis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (amf)", () => {
		assert.equal(p.parse("Bira Saameel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Saam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (amf)", () => {
		const samples = [
			"Bira Saameel 1:1",
			"1 Saam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (amf)", () => {
		assert.equal(p.parse("Lansoa Binna 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Binna 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (amf)", () => {
		const samples = [
			"Lansoa Binna 1:1",
			"2 Binna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (amf)", () => {
		assert.equal(p.parse("Bira Wannis 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Wannis 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (amf)", () => {
		const samples = [
			"Bira Wannis 1:1",
			"1 Wannis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (amf)", () => {
		assert.equal(p.parse("Bira Binna 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Binna 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (amf)", () => {
		const samples = [
			"Bira Binna 1:1",
			"1 Binna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (amf)", () => {
		assert.equal(p.parse("Pilbhisoos 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pilbhi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (amf)", () => {
		const samples = [
			"Pilbhisoos 1:1",
			"Pilbhi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (amf)", () => {
		assert.equal(p.parse("Zakkarias 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zakka 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (amf)", () => {
		const samples = [
			"Zakkarias 1:1",
			"Zakka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (amf)", () => {
		assert.equal(p.parse("Sopanias 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sopa 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (amf)", () => {
		const samples = [
			"Sopanias 1:1",
			"Sopa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (amf)", () => {
		assert.equal(p.parse("Qolasias 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Qola 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (amf)", () => {
		const samples = [
			"Qolasias 1:1",
			"Qola 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gen (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (amf)", () => {
		assert.equal(p.parse("Pijadhi 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Pija 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (amf)", () => {
		const samples = [
			"Pijadhi 1:1",
			"Pija 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (amf)", () => {
		assert.equal(p.parse("Yizqeel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Yiz 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (amf)", () => {
		const samples = [
			"Yizqeel 1:1",
			"Yiz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (amf)", () => {
		assert.equal(p.parse("Daaneel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Daan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (amf)", () => {
		const samples = [
			"Daaneel 1:1",
			"Daan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (amf)", () => {
		assert.equal(p.parse("Yoonaas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yoon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (amf)", () => {
		const samples = [
			"Yoonaas 1:1",
			"Yoon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (amf)", () => {
		assert.equal(p.parse("Imbaqom 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (amf)", () => {
		const samples = [
			"Imbaqom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (amf)", () => {
		assert.equal(p.parse("Milkias 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Milki 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (amf)", () => {
		const samples = [
			"Milkias 1:1",
			"Milki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (amf)", () => {
		assert.equal(p.parse("Maatoos 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Maat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (amf)", () => {
		const samples = [
			"Maatoos 1:1",
			"Maat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (amf)", () => {
		assert.equal(p.parse("Marqoos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marq 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (amf)", () => {
		const samples = [
			"Marqoos 1:1",
			"Marq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (amf)", () => {
		assert.equal(p.parse("Galatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gala 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (amf)", () => {
		const samples = [
			"Galatia 1:1",
			"Gala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (amf)", () => {
		assert.equal(p.parse("Pilmona 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pilmo 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (amf)", () => {
		const samples = [
			"Pilmona 1:1",
			"Pilmo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (amf)", () => {
		assert.equal(p.parse("Yayqoob 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (amf)", () => {
		const samples = [
			"Yayqoob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (amf)", () => {
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (amf)", () => {
		const samples = [
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (amf)", () => {
		assert.equal(p.parse("Utinta 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Uti 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (amf)", () => {
		const samples = [
			"Utinta 1:1",
			"Uti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (amf)", () => {
		assert.equal(p.parse("Iyaaso 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Iya 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (amf)", () => {
		const samples = [
			"Iyaaso 1:1",
			"Iya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (amf)", () => {
		assert.equal(p.parse("Neemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neem 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (amf)", () => {
		const samples = [
			"Neemia 1:1",
			"Neem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (amf)", () => {
		assert.equal(p.parse("Astire 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Asti 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (amf)", () => {
		const samples = [
			"Astire 1:1",
			"Asti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (amf)", () => {
		assert.equal(p.parse("Mazmur 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Maz 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (amf)", () => {
		const samples = [
			"Mazmur 1:1",
			"Maz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (amf)", () => {
		assert.equal(p.parse("Ermeas 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Erme 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (amf)", () => {
		const samples = [
			"Ermeas 1:1",
			"Erme 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (amf)", () => {
		assert.equal(p.parse("Yuveel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (amf)", () => {
		const samples = [
			"Yuveel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (amf)", () => {
		assert.equal(p.parse("Abdiyo 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abdi 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (amf)", () => {
		const samples = [
			"Abdiyo 1:1",
			"Abdi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (amf)", () => {
		assert.equal(p.parse("Mikias 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Miki 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (amf)", () => {
		const samples = [
			"Mikias 1:1",
			"Miki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (amf)", () => {
		assert.equal(p.parse("Nahoom 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (amf)", () => {
		const samples = [
			"Nahoom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (amf)", () => {
		assert.equal(p.parse("Luqaas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luq 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (amf)", () => {
		const samples = [
			"Luqaas 1:1",
			"Luq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (amf)", () => {
		assert.equal(p.parse("Wannis 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (amf)", () => {
		const samples = [
			"Wannis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (amf)", () => {
		assert.equal(p.parse("Epsoon 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epso 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (amf)", () => {
		const samples = [
			"Epsoon 1:1",
			"Epso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (amf)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (amf)", () => {
		const samples = [
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (amf)", () => {
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (amf)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (amf)", () => {
		assert.equal(p.parse("Urute 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Uru 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (amf)", () => {
		const samples = [
			"Urute 1:1",
			"Uru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (amf)", () => {
		assert.equal(p.parse("Iyoob 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (amf)", () => {
		const samples = [
			"Iyoob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (amf)", () => {
		assert.equal(p.parse("Kamsi 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Kam 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (amf)", () => {
		const samples = [
			"Kamsi 1:1",
			"Kam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (amf)", () => {
		assert.equal(p.parse("Isias 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isi 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (amf)", () => {
		const samples = [
			"Isias 1:1",
			"Isi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (amf)", () => {
		assert.equal(p.parse("Hosev 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (amf)", () => {
		const samples = [
			"Hosev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (amf)", () => {
		assert.equal(p.parse("Amoth 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (amf)", () => {
		const samples = [
			"Amoth 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (amf)", () => {
		assert.equal(p.parse("Hagge 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (amf)", () => {
		const samples = [
			"Hagge 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (amf)", () => {
		assert.equal(p.parse("Roome 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (amf)", () => {
		const samples = [
			"Roome 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (amf)", () => {
		assert.equal(p.parse("Tiito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (amf)", () => {
		const samples = [
			"Tiito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (amf)", () => {
		assert.equal(p.parse("Yiwda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (amf)", () => {
		const samples = [
			"Yiwda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (amf)", () => {
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (amf)", () => {
		const samples = [
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (amf)", () => {
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (amf)", () => {
		const samples = [
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (amf)", () => {
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (amf)", () => {
		const samples = [
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (amf)", () => {
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (amf)", () => {
		const samples = [
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (amf)", () => {
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (amf)", () => {
		const samples = [
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (amf)", () => {
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (amf)", () => {
		const samples = [
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (amf)", () => {
		assert.equal(p.parse("Izra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (amf)", () => {
		const samples = [
			"Izra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (amf)", () => {
		assert.equal(p.parse("Ibra 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (amf)", () => {
		const samples = [
			"Ibra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (amf)", () => {
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (amf)", () => {
		const samples = [
			"1Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (amf)", () => {
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (amf)", () => {
		const samples = [
			"2Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (amf)", () => {
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (amf)", () => {
		const samples = [
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (amf)", () => {
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (amf)", () => {
		const samples = [
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (amf)", () => {
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (amf)", () => {
		const samples = [
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (amf)", () => {
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (amf)", () => {
		const samples = [
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (amf)", () => {
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (amf)", () => {
		const samples = [
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (amf)", () => {
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (amf)", () => {
		const samples = [
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (amf)", () => {
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (amf)", () => {
		const samples = [
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (amf)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (amf)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Bira Wannis - Makkansoa Wannis").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Bira Wannis – Makkansoa Wannis").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Bira Wannis — Makkansoa Wannis").osis(), "1John.1-3John.1");
	});
});
