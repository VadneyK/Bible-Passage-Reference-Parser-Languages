import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tyz.js";

describe("Localized book Gen (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (tyz)", () => {
		assert.equal(p.parse("Tặt Có Bôn Đin 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Tặt 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (tyz)", () => {
		const samples = [
			"Tặt Có Bôn Đin 1:1",
			"Tặt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (tyz)", () => {
		assert.equal(p.parse("Lê-vi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lê 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (tyz)", () => {
		const samples = [
			"Lê-vi 1:1",
			"Lê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (tyz)", () => {
		assert.equal(p.parse("Dân Slố 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Dân 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (tyz)", () => {
		const samples = [
			"Dân Slố 1:1",
			"Dân 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (tyz)", () => {
		assert.equal(p.parse("Bài Sli Slương Slép 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Slương 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (tyz)", () => {
		const samples = [
			"Bài Sli Slương Slép 1:1",
			"Slương 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tyz)", () => {
		assert.equal(p.parse("Khay Oóc 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Khay 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tyz)", () => {
		const samples = [
			"Khay Oóc 1:1",
			"Khay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (tyz)", () => {
		assert.equal(p.parse("Oóc Khói Ai Cập 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Oóc 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (tyz)", () => {
		const samples = [
			"Oóc Khói Ai Cập 1:1",
			"Oóc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (tyz)", () => {
		assert.equal(p.parse("Chuyền Te̱o Lệ Lài 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Chuyền 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (tyz)", () => {
		const samples = [
			"Chuyền Te̱o Lệ Lài 1:1",
			"Chuyền 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (tyz)", () => {
		assert.equal(p.parse("Dô-xuê 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Dôx 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (tyz)", () => {
		const samples = [
			"Dô-xuê 1:1",
			"Dôx 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (tyz)", () => {
		assert.equal(p.parse("Bại Quan Xét 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Quan 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (tyz)", () => {
		const samples = [
			"Bại Quan Xét 1:1",
			"Quan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (tyz)", () => {
		assert.equal(p.parse("Ru-tơ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ru 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (tyz)", () => {
		const samples = [
			"Ru-tơ 1:1",
			"Ru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (tyz)", () => {
		assert.equal(p.parse("Ê-xai 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Êxai 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (tyz)", () => {
		const samples = [
			"Ê-xai 1:1",
			"Êxai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (tyz)", () => {
		assert.equal(p.parse("I Xa-mu-ên 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Xam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Xa-mu-ên 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Xam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (tyz)", () => {
		const samples = [
			"I Xa-mu-ên 1:1",
			"I Xam 1:1",
			"I. Xa-mu-ên 1:1",
			"I. Xam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (tyz)", () => {
		assert.equal(p.parse("II Xa-mu-ên 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Xam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Xa-mu-ên 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Xam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (tyz)", () => {
		const samples = [
			"II Xa-mu-ên 1:1",
			"II Xam 1:1",
			"II. Xa-mu-ên 1:1",
			"II. Xam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (tyz)", () => {
		assert.equal(p.parse("I Bại Vuồng 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Vuồng 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Bại Vuồng 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Vuồng 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (tyz)", () => {
		const samples = [
			"I Bại Vuồng 1:1",
			"I Vuồng 1:1",
			"I. Bại Vuồng 1:1",
			"I. Vuồng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (tyz)", () => {
		assert.equal(p.parse("II Bại Vuồng 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Vuồng 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Bại Vuồng 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Vuồng 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (tyz)", () => {
		const samples = [
			"II Bại Vuồng 1:1",
			"II Vuồng 1:1",
			"II. Bại Vuồng 1:1",
			"II. Vuồng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (tyz)", () => {
		assert.equal(p.parse("I Lịch Xử 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Xử 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Lịch Xử 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Xử 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (tyz)", () => {
		const samples = [
			"I Lịch Xử 1:1",
			"I Xử 1:1",
			"I. Lịch Xử 1:1",
			"I. Xử 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (tyz)", () => {
		assert.equal(p.parse("II Lịch Xử 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Xử 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Lịch Xử 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Xử 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (tyz)", () => {
		const samples = [
			"II Lịch Xử 1:1",
			"II Xử 1:1",
			"II. Lịch Xử 1:1",
			"II. Xử 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (tyz)", () => {
		assert.equal(p.parse("E-xơ-ra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Exra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (tyz)", () => {
		const samples = [
			"E-xơ-ra 1:1",
			"Exra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (tyz)", () => {
		assert.equal(p.parse("Nê-hê-mi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nê 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (tyz)", () => {
		const samples = [
			"Nê-hê-mi 1:1",
			"Nê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (tyz)", () => {
		assert.equal(p.parse("Ê-xơ-tê 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Êxtê 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (tyz)", () => {
		const samples = [
			"Ê-xơ-tê 1:1",
			"Êxtê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (tyz)", () => {
		assert.equal(p.parse("Dóp 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (tyz)", () => {
		const samples = [
			"Dóp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (tyz)", () => {
		assert.equal(p.parse("Sli Then 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sli 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (tyz)", () => {
		const samples = [
			"Sli Then 1:1",
			"Sli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (tyz)", () => {
		assert.equal(p.parse("Cằm Slắng Slon 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Cằm 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (tyz)", () => {
		const samples = [
			"Cằm Slắng Slon 1:1",
			"Cằm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (tyz)", () => {
		assert.equal(p.parse("Tạy Đạo 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Tạy 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (tyz)", () => {
		const samples = [
			"Tạy Đạo 1:1",
			"Tạy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (tyz)", () => {
		assert.equal(p.parse("Bài Co 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Bài 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (tyz)", () => {
		const samples = [
			"Bài Co 1:1",
			"Bài 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (tyz)", () => {
		assert.equal(p.parse("Dê-rê-mi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Dê 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (tyz)", () => {
		const samples = [
			"Dê-rê-mi 1:1",
			"Dê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (tyz)", () => {
		assert.equal(p.parse("Ê-xê-chi-ên 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Êxê 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (tyz)", () => {
		const samples = [
			"Ê-xê-chi-ên 1:1",
			"Êxê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (tyz)", () => {
		assert.equal(p.parse("Đa-ni-ên 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Đa 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (tyz)", () => {
		const samples = [
			"Đa-ni-ên 1:1",
			"Đa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (tyz)", () => {
		assert.equal(p.parse("Ô-xê 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ôxê 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (tyz)", () => {
		const samples = [
			"Ô-xê 1:1",
			"Ôxê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (tyz)", () => {
		assert.equal(p.parse("Dô-ên 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Dôên 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (tyz)", () => {
		const samples = [
			"Dô-ên 1:1",
			"Dôên 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (tyz)", () => {
		assert.equal(p.parse("A-mốt 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amốt 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (tyz)", () => {
		const samples = [
			"A-mốt 1:1",
			"Amốt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (tyz)", () => {
		assert.equal(p.parse("Áp-đia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ápđia 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (tyz)", () => {
		const samples = [
			"Áp-đia 1:1",
			"Ápđia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (tyz)", () => {
		assert.equal(p.parse("Dô-na 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Dôna 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (tyz)", () => {
		const samples = [
			"Dô-na 1:1",
			"Dôna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (tyz)", () => {
		assert.equal(p.parse("Mi-chê 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mi 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (tyz)", () => {
		const samples = [
			"Mi-chê 1:1",
			"Mi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (tyz)", () => {
		assert.equal(p.parse("Na-hum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Na 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (tyz)", () => {
		const samples = [
			"Na-hum 1:1",
			"Na 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (tyz)", () => {
		assert.equal(p.parse("Ha-ba-cúc 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Ha 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (tyz)", () => {
		const samples = [
			"Ha-ba-cúc 1:1",
			"Ha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (tyz)", () => {
		assert.equal(p.parse("Xô-phô-ni 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Xô 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (tyz)", () => {
		const samples = [
			"Xô-phô-ni 1:1",
			"Xô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (tyz)", () => {
		assert.equal(p.parse("A-ngê 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Angê 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (tyz)", () => {
		const samples = [
			"A-ngê 1:1",
			"Angê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (tyz)", () => {
		assert.equal(p.parse("Xa-cha-ri 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Xa 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (tyz)", () => {
		const samples = [
			"Xa-cha-ri 1:1",
			"Xa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (tyz)", () => {
		assert.equal(p.parse("Ma-la-chi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (tyz)", () => {
		const samples = [
			"Ma-la-chi 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tyz)", () => {
		assert.equal(p.parse("Ma-thi-ơ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tyz)", () => {
		const samples = [
			"Ma-thi-ơ 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tyz)", () => {
		assert.equal(p.parse("Mác 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tyz)", () => {
		const samples = [
			"Mác 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tyz)", () => {
		assert.equal(p.parse("Lu-ca 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lu 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tyz)", () => {
		const samples = [
			"Lu-ca 1:1",
			"Lu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tyz)", () => {
		assert.equal(p.parse("I Dăng 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Dăng 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tyz)", () => {
		const samples = [
			"I Dăng 1:1",
			"I. Dăng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tyz)", () => {
		assert.equal(p.parse("II Dăng 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Dăng 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tyz)", () => {
		const samples = [
			"II Dăng 1:1",
			"II. Dăng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tyz)", () => {
		assert.equal(p.parse("III Dăng 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III. Dăng 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tyz)", () => {
		const samples = [
			"III Dăng 1:1",
			"III. Dăng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tyz)", () => {
		assert.equal(p.parse("Dăng 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tyz)", () => {
		const samples = [
			"Dăng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tyz)", () => {
		assert.equal(p.parse("Công Viêc 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Công 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tyz)", () => {
		const samples = [
			"Công Viêc 1:1",
			"Công 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tyz)", () => {
		assert.equal(p.parse("Rô-ma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rô 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tyz)", () => {
		const samples = [
			"Rô-ma 1:1",
			"Rô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tyz)", () => {
		assert.equal(p.parse("I Cô-rinh-tô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Cô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Cô-rinh-tô 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Cô 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tyz)", () => {
		const samples = [
			"I Cô-rinh-tô 1:1",
			"I Cô 1:1",
			"I. Cô-rinh-tô 1:1",
			"I. Cô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tyz)", () => {
		assert.equal(p.parse("II Cô-rinh-tô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Cô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Cô-rinh-tô 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Cô 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tyz)", () => {
		const samples = [
			"II Cô-rinh-tô 1:1",
			"II Cô 1:1",
			"II. Cô-rinh-tô 1:1",
			"II. Cô 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tyz)", () => {
		assert.equal(p.parse("Cô-lô-xe 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Côl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tyz)", () => {
		const samples = [
			"Cô-lô-xe 1:1",
			"Côl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tyz)", () => {
		assert.equal(p.parse("Nga-la-ti 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Nga 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tyz)", () => {
		const samples = [
			"Nga-la-ti 1:1",
			"Nga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tyz)", () => {
		assert.equal(p.parse("Ê-phê-xô 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Êph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tyz)", () => {
		const samples = [
			"Ê-phê-xô 1:1",
			"Êph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tyz)", () => {
		assert.equal(p.parse("Phi-líp 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tyz)", () => {
		const samples = [
			"Phi-líp 1:1",
			"Phil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tyz)", () => {
		assert.equal(p.parse("I Tê-xa-lô-ni-ca 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tê 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tê-xa-lô-ni-ca 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tê 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tyz)", () => {
		const samples = [
			"I Tê-xa-lô-ni-ca 1:1",
			"I Tê 1:1",
			"I. Tê-xa-lô-ni-ca 1:1",
			"I. Tê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tyz)", () => {
		assert.equal(p.parse("II Tê-xa-lô-ni-ca 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tê 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tê-xa-lô-ni-ca 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tê 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tyz)", () => {
		const samples = [
			"II Tê-xa-lô-ni-ca 1:1",
			"II Tê 1:1",
			"II. Tê-xa-lô-ni-ca 1:1",
			"II. Tê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tyz)", () => {
		assert.equal(p.parse("I Ti-mô-thê 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Ti-mô-thê 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tyz)", () => {
		const samples = [
			"I Ti-mô-thê 1:1",
			"I Tim 1:1",
			"I. Ti-mô-thê 1:1",
			"I. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tyz)", () => {
		assert.equal(p.parse("II Ti-mô-thê 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Ti-mô-thê 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tyz)", () => {
		const samples = [
			"II Ti-mô-thê 1:1",
			"II Tim 1:1",
			"II. Ti-mô-thê 1:1",
			"II. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tyz)", () => {
		assert.equal(p.parse("Tít 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tyz)", () => {
		const samples = [
			"Tít 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tyz)", () => {
		assert.equal(p.parse("Phi-lê-môn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tyz)", () => {
		const samples = [
			"Phi-lê-môn 1:1",
			"Phlm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tyz)", () => {
		assert.equal(p.parse("Hê-bơ-rơ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hê 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tyz)", () => {
		const samples = [
			"Hê-bơ-rơ 1:1",
			"Hê 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tyz)", () => {
		assert.equal(p.parse("Da-cơ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Da 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tyz)", () => {
		const samples = [
			"Da-cơ 1:1",
			"Da 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tyz)", () => {
		assert.equal(p.parse("I Phi-e-rơ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Phi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Phi-e-rơ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Phi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tyz)", () => {
		const samples = [
			"I Phi-e-rơ 1:1",
			"I Phi 1:1",
			"I. Phi-e-rơ 1:1",
			"I. Phi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tyz)", () => {
		assert.equal(p.parse("II Phi-e-rơ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Phi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Phi-e-rơ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Phi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tyz)", () => {
		const samples = [
			"II Phi-e-rơ 1:1",
			"II Phi 1:1",
			"II. Phi-e-rơ 1:1",
			"II. Phi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tyz)", () => {
		assert.equal(p.parse("Du-đe 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Du 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tyz)", () => {
		const samples = [
			"Du-đe 1:1",
			"Du 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (tyz)", () => {
		assert.equal(p.parse("Phlm 2 - 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Phlm 2 – 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Phlm 2 — 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle verses (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (tyz)", () => {
		assert.equal(p.parse("Phlm verse 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (tyz)", () => {
		assert.equal(p.parse("Phlm 2 & 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle book ranges (tyz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tyz)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Dăng - III Dăng").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Dăng – III Dăng").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("I Dăng — III Dăng").osis(), "1John.1-3John.1");
	});
});
