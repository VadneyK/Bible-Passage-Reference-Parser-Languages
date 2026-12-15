import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/wbm.js";

describe("Localized book Gen (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (wbm)", () => {
		assert.equal(p.parse("Yam Jah 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Jah 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (wbm)", () => {
		const samples = [
			"Yam Jah 1:1",
			"Jah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (wbm)", () => {
		assert.equal(p.parse("Lih Hu 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Lih 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (wbm)", () => {
		const samples = [
			"Lih Hu 1:1",
			"Lih 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (wbm)", () => {
		assert.equal(p.parse("Krub 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (wbm)", () => {
		const samples = [
			"Krub 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (wbm)", () => {
		assert.equal(p.parse("Simin 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Si 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (wbm)", () => {
		const samples = [
			"Simin 1:1",
			"Si 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (wbm)", () => {
		assert.equal(p.parse("Yiiem Doe 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Doe 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (wbm)", () => {
		const samples = [
			"Yiiem Doe 1:1",
			"Doe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (wbm)", () => {
		assert.equal(p.parse("Plak Jhi 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Jhi 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (wbm)", () => {
		const samples = [
			"Plak Jhi 1:1",
			"Jhi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (wbm)", () => {
		assert.equal(p.parse("Pingnyap 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Pi 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (wbm)", () => {
		const samples = [
			"Pingnyap 1:1",
			"Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (wbm)", () => {
		assert.equal(p.parse("Yawsux 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yaw 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (wbm)", () => {
		const samples = [
			"Yawsux 1:1",
			"Yaw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (wbm)", () => {
		assert.equal(p.parse("Cao Prawng 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Cao 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (wbm)", () => {
		const samples = [
			"Cao Prawng 1:1",
			"Cao 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (wbm)", () => {
		assert.equal(p.parse("Ruthax 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (wbm)", () => {
		const samples = [
			"Ruthax 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (wbm)", () => {
		assert.equal(p.parse("Isayax 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (wbm)", () => {
		const samples = [
			"Isayax 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (wbm)", () => {
		assert.equal(p.parse("1 Samoelax 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samoelax 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sa 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (wbm)", () => {
		const samples = [
			"1 Samoelax 1:1",
			"1. Samoelax 1:1",
			"1Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (wbm)", () => {
		assert.equal(p.parse("2 Samoelax 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samoelax 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sa 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (wbm)", () => {
		const samples = [
			"2 Samoelax 1:1",
			"2. Samoelax 1:1",
			"2Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (wbm)", () => {
		assert.equal(p.parse("1 Simiang 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Simiang 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Sim 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (wbm)", () => {
		const samples = [
			"1 Simiang 1:1",
			"1. Simiang 1:1",
			"1Sim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (wbm)", () => {
		assert.equal(p.parse("2 Simiang 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Simiang 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Sim 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (wbm)", () => {
		const samples = [
			"2 Simiang 1:1",
			"2. Simiang 1:1",
			"2Sim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (wbm)", () => {
		assert.equal(p.parse("1 Grawng Been 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Grawng Been 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Been 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (wbm)", () => {
		const samples = [
			"1 Grawng Been 1:1",
			"1. Grawng Been 1:1",
			"1Been 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (wbm)", () => {
		assert.equal(p.parse("2 Grawng Been 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Grawng Been 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Been 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (wbm)", () => {
		const samples = [
			"2 Grawng Been 1:1",
			"2. Grawng Been 1:1",
			"2Been 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (wbm)", () => {
		assert.equal(p.parse("Ezarax 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Eza 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (wbm)", () => {
		const samples = [
			"Ezarax 1:1",
			"Eza 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (wbm)", () => {
		assert.equal(p.parse("Nehamix 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Ne 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (wbm)", () => {
		const samples = [
			"Nehamix 1:1",
			"Ne 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (wbm)", () => {
		assert.equal(p.parse("Isata 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Is 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (wbm)", () => {
		const samples = [
			"Isata 1:1",
			"Is 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (wbm)", () => {
		assert.equal(p.parse("Yawbax 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Bax 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (wbm)", () => {
		const samples = [
			"Yawbax 1:1",
			"Bax 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (wbm)", () => {
		assert.equal(p.parse("Yaogyaw 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Yaog 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (wbm)", () => {
		const samples = [
			"Yaogyaw 1:1",
			"Yaog 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (wbm)", () => {
		assert.equal(p.parse("Lox Kab 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Kab 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (wbm)", () => {
		const samples = [
			"Lox Kab 1:1",
			"Kab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (wbm)", () => {
		assert.equal(p.parse("Sidiex 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (wbm)", () => {
		const samples = [
			"Sidiex 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (wbm)", () => {
		assert.equal(p.parse("Sawlamun 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (wbm)", () => {
		const samples = [
			"Sawlamun 1:1",
			"Song 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (wbm)", () => {
		assert.equal(p.parse("Yeramix 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ye 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (wbm)", () => {
		const samples = [
			"Yeramix 1:1",
			"Ye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (wbm)", () => {
		assert.equal(p.parse("Yezakelax 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Yez 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (wbm)", () => {
		const samples = [
			"Yezakelax 1:1",
			"Yez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (wbm)", () => {
		assert.equal(p.parse("Danyelax 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (wbm)", () => {
		const samples = [
			"Danyelax 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (wbm)", () => {
		assert.equal(p.parse("Hose 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ho 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (wbm)", () => {
		const samples = [
			"Hose 1:1",
			"Ho 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (wbm)", () => {
		assert.equal(p.parse("Yolax 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yol 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (wbm)", () => {
		const samples = [
			"Yolax 1:1",
			"Yol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (wbm)", () => {
		assert.equal(p.parse("Amot 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (wbm)", () => {
		const samples = [
			"Amot 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (wbm)", () => {
		assert.equal(p.parse("Awbadix 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Aw 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (wbm)", () => {
		const samples = [
			"Awbadix 1:1",
			"Aw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (wbm)", () => {
		assert.equal(p.parse("Yonax 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (wbm)", () => {
		const samples = [
			"Yonax 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (wbm)", () => {
		assert.equal(p.parse("Mikha 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mi 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (wbm)", () => {
		const samples = [
			"Mikha 1:1",
			"Mi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (wbm)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Na 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (wbm)", () => {
		const samples = [
			"Nahum 1:1",
			"Na 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (wbm)", () => {
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Ha 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (wbm)", () => {
		const samples = [
			"Habakuk 1:1",
			"Ha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (wbm)", () => {
		assert.equal(p.parse("Zephanix 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Ze 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (wbm)", () => {
		const samples = [
			"Zephanix 1:1",
			"Ze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (wbm)", () => {
		assert.equal(p.parse("Hagie 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Gie 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (wbm)", () => {
		const samples = [
			"Hagie 1:1",
			"Gie 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (wbm)", () => {
		assert.equal(p.parse("Zakharix 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (wbm)", () => {
		const samples = [
			"Zakharix 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (wbm)", () => {
		assert.equal(p.parse("Malakhix 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("mA 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (wbm)", () => {
		const samples = [
			"Malakhix 1:1",
			"mA 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (wbm)", () => {
		assert.equal(p.parse("Mathiex 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (wbm)", () => {
		const samples = [
			"Mathiex 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (wbm)", () => {
		assert.equal(p.parse("Makux 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (wbm)", () => {
		const samples = [
			"Makux 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (wbm)", () => {
		assert.equal(p.parse("Lukax 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (wbm)", () => {
		const samples = [
			"Lukax 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (wbm)", () => {
		assert.equal(p.parse("1Yo 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (wbm)", () => {
		const samples = [
			"1Yo 1:1",
			"1 Yohan 1:1",
			"1. Yohan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (wbm)", () => {
		assert.equal(p.parse("2Yo 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (wbm)", () => {
		const samples = [
			"2Yo 1:1",
			"2 Yohan 1:1",
			"2. Yohan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (wbm)", () => {
		assert.equal(p.parse("3 Yohan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yo 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (wbm)", () => {
		const samples = [
			"3 Yohan 1:1",
			"3Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (wbm)", () => {
		assert.equal(p.parse("Yohan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yo 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (wbm)", () => {
		const samples = [
			"Yohan 1:1",
			"Yo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (wbm)", () => {
		assert.equal(p.parse("Kawncau 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Cau 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (wbm)", () => {
		const samples = [
			"Kawncau 1:1",
			"Cau 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (wbm)", () => {
		assert.equal(p.parse("Romax 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ro 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (wbm)", () => {
		const samples = [
			"Romax 1:1",
			"Ro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (wbm)", () => {
		assert.equal(p.parse("1 Kawrinthux 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kawrinthux 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kaw 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (wbm)", () => {
		const samples = [
			"1 Kawrinthux 1:1",
			"1. Kawrinthux 1:1",
			"1Kaw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (wbm)", () => {
		assert.equal(p.parse("2 Kawrinthux 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kawrinthux 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kaw 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (wbm)", () => {
		const samples = [
			"2 Kawrinthux 1:1",
			"2. Kawrinthux 1:1",
			"2Kaw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (wbm)", () => {
		assert.equal(p.parse("Kawlawsie 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kaw 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (wbm)", () => {
		const samples = [
			"Kawlawsie 1:1",
			"Kaw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (wbm)", () => {
		assert.equal(p.parse("Kalatix 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ka 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (wbm)", () => {
		const samples = [
			"Kalatix 1:1",
			"Ka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (wbm)", () => {
		assert.equal(p.parse("Efesux 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (wbm)", () => {
		const samples = [
			"Efesux 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (wbm)", () => {
		assert.equal(p.parse("Philippix 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phip 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (wbm)", () => {
		const samples = [
			"Philippix 1:1",
			"Phip 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (wbm)", () => {
		assert.equal(p.parse("1 Thesalonix 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thesalonix 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1The 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (wbm)", () => {
		const samples = [
			"1 Thesalonix 1:1",
			"1. Thesalonix 1:1",
			"1The 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (wbm)", () => {
		assert.equal(p.parse("2 Thesalonix 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thesalonix 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2The 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (wbm)", () => {
		const samples = [
			"2 Thesalonix 1:1",
			"2. Thesalonix 1:1",
			"2The 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (wbm)", () => {
		assert.equal(p.parse("1 Timose 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timose 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (wbm)", () => {
		const samples = [
			"1 Timose 1:1",
			"1. Timose 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (wbm)", () => {
		assert.equal(p.parse("2 Timose 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timose 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (wbm)", () => {
		const samples = [
			"2 Timose 1:1",
			"2. Timose 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (wbm)", () => {
		assert.equal(p.parse("Titux 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Ti 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (wbm)", () => {
		const samples = [
			"Titux 1:1",
			"Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (wbm)", () => {
		assert.equal(p.parse("Philemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phim 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (wbm)", () => {
		const samples = [
			"Philemon 1:1",
			"Phim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (wbm)", () => {
		assert.equal(p.parse("Hebrie 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("He 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (wbm)", () => {
		const samples = [
			"Hebrie 1:1",
			"He 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (wbm)", () => {
		assert.equal(p.parse("Yakop 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (wbm)", () => {
		const samples = [
			"Yakop 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (wbm)", () => {
		assert.equal(p.parse("1 Petrux 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petrux 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (wbm)", () => {
		const samples = [
			"1 Petrux 1:1",
			"1. Petrux 1:1",
			"1Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (wbm)", () => {
		assert.equal(p.parse("2 Petrux 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petrux 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (wbm)", () => {
		const samples = [
			"2 Petrux 1:1",
			"2. Petrux 1:1",
			"2Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (wbm)", () => {
		assert.equal(p.parse("Yudax 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (wbm)", () => {
		const samples = [
			"Yudax 1:1",
			"Yud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (wbm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (wbm)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yo - 3 Yohan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yo – 3 Yohan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yo — 3 Yohan").osis(), "1John.1-3John.1");
	});
});
