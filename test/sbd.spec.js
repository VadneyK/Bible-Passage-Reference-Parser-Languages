import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/sbd.js";

describe("Localized book Gen (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (sbd)", () => {
		assert.equal(p.parse("Siin Giala 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Sgk 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (sbd)", () => {
		const samples = [
			"Siin Giala 1:1",
			"Sgk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (sbd)", () => {
		assert.equal(p.parse("Bɔ bɛ̀rɛbaa nɛ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Bbn 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (sbd)", () => {
		const samples = [
			"Bɔ bɛ̀rɛbaa nɛ 1:1",
			"Bbn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (sbd)", () => {
		assert.equal(p.parse("Lawa a wúlu-bɔlen 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lws 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (sbd)", () => {
		const samples = [
			"Lawa a wúlu-bɔlen 1:1",
			"Lws 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (sbd)", () => {
		assert.equal(p.parse("Minin nimi 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Mns 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (sbd)", () => {
		const samples = [
			"Minin nimi 1:1",
			"Mns 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (sbd)", () => {
		assert.equal(p.parse("Yiriwoorobaa ǹ sɛ́wɔ 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Yws 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (sbd)", () => {
		const samples = [
			"Yiriwoorobaa ǹ sɛ́wɔ 1:1",
			"Yws 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (sbd)", () => {
		assert.equal(p.parse("Yiriwoorobaa 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Srs 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (sbd)", () => {
		const samples = [
			"Yiriwoorobaa 1:1",
			"Srs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (sbd)", () => {
		assert.equal(p.parse("Busii pɛ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Bps 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (sbd)", () => {
		const samples = [
			"Busii pɛ 1:1",
			"Bps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (sbd)", () => {
		assert.equal(p.parse("Sii-nyaan 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Sns 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (sbd)", () => {
		const samples = [
			"Sii-nyaan 1:1",
			"Sns 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (sbd)", () => {
		assert.equal(p.parse("Timəə dí-pɛn 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Tdp 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (sbd)", () => {
		const samples = [
			"Timəə dí-pɛn 1:1",
			"Tdp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (sbd)", () => {
		assert.equal(p.parse("Zozoe 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Zoz 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (sbd)", () => {
		const samples = [
			"Zozoe 1:1",
			"Zoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (sbd)", () => {
		assert.equal(p.parse("Sii yɔrɔ-bɔlen 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Syb 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (sbd)", () => {
		const samples = [
			"Sii yɔrɔ-bɔlen 1:1",
			"Syb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (sbd)", () => {
		assert.equal(p.parse("Uruti 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Uru 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (sbd)", () => {
		const samples = [
			"Uruti 1:1",
			"Uru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (sbd)", () => {
		assert.equal(p.parse("Izayii 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Iza 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (sbd)", () => {
		const samples = [
			"Izayii 1:1",
			"Iza 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (sbd)", () => {
		assert.equal(p.parse("Samayeli1 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Sam1 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (sbd)", () => {
		const samples = [
			"Samayeli1 1:1",
			"Sam1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (sbd)", () => {
		assert.equal(p.parse("Samayeli2 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Sam2 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (sbd)", () => {
		const samples = [
			"Samayeli2 1:1",
			"Sam2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (sbd)", () => {
		assert.equal(p.parse("Kiin1 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (sbd)", () => {
		const samples = [
			"Kiin1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (sbd)", () => {
		assert.equal(p.parse("Kiin2 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (sbd)", () => {
		const samples = [
			"Kiin2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (sbd)", () => {
		assert.equal(p.parse("Kiin zɛnaa ǹ sii sɛ́wɔ bibinaa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Kzs1 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (sbd)", () => {
		const samples = [
			"Kiin zɛnaa ǹ sii sɛ́wɔ bibinaa 1:1",
			"Kzs1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (sbd)", () => {
		assert.equal(p.parse("Kiin zɛnaa ǹ sii sɛ́wɔ paabaa ǹ wɔ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Kzs2 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (sbd)", () => {
		const samples = [
			"Kiin zɛnaa ǹ sii sɛ́wɔ paabaa ǹ wɔ 1:1",
			"Kzs2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (sbd)", () => {
		assert.equal(p.parse("Ɛsidrasi 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ɛsid 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (sbd)", () => {
		const samples = [
			"Ɛsidrasi 1:1",
			"Ɛsid 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (sbd)", () => {
		assert.equal(p.parse("Nehemii 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (sbd)", () => {
		const samples = [
			"Nehemii 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (sbd)", () => {
		assert.equal(p.parse("Ɛsit 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (sbd)", () => {
		const samples = [
			"Ɛsit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (sbd)", () => {
		assert.equal(p.parse("Zɔbu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Zɔb 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (sbd)", () => {
		const samples = [
			"Zɔbu 1:1",
			"Zɔb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (sbd)", () => {
		assert.equal(p.parse("Suusun 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Suu 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (sbd)", () => {
		const samples = [
			"Suusun 1:1",
			"Suu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (sbd)", () => {
		assert.equal(p.parse("Boo-laakalaali 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Bls 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (sbd)", () => {
		const samples = [
			"Boo-laakalaali 1:1",
			"Bls 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (sbd)", () => {
		assert.equal(p.parse("Loe kɔɔ̃n kɔɔ̃n 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Lkk 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (sbd)", () => {
		const samples = [
			"Loe kɔɔ̃n kɔɔ̃n 1:1",
			"Lkk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (sbd)", () => {
		assert.equal(p.parse("Loen 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Loe 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (sbd)", () => {
		const samples = [
			"Loen 1:1",
			"Loe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (sbd)", () => {
		assert.equal(p.parse("Zeremii 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Zer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (sbd)", () => {
		const samples = [
			"Zeremii 1:1",
			"Zer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (sbd)", () => {
		assert.equal(p.parse("Ezekieli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eze 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (sbd)", () => {
		const samples = [
			"Ezekieli 1:1",
			"Eze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (sbd)", () => {
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (sbd)", () => {
		const samples = [
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (sbd)", () => {
		assert.equal(p.parse("Ozee 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Oz 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (sbd)", () => {
		const samples = [
			"Ozee 1:1",
			"Oz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (sbd)", () => {
		assert.equal(p.parse("Zowɛli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Zow 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (sbd)", () => {
		const samples = [
			"Zowɛli 1:1",
			"Zow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (sbd)", () => {
		assert.equal(p.parse("Amɔɔsi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amɔ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (sbd)", () => {
		const samples = [
			"Amɔɔsi 1:1",
			"Amɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (sbd)", () => {
		assert.equal(p.parse("Abdiasi 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (sbd)", () => {
		const samples = [
			"Abdiasi 1:1",
			"Abd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (sbd)", () => {
		assert.equal(p.parse("Zonaasi 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Zon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (sbd)", () => {
		const samples = [
			"Zonaasi 1:1",
			"Zon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (sbd)", () => {
		assert.equal(p.parse("Misee 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mis 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (sbd)", () => {
		const samples = [
			"Misee 1:1",
			"Mis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (sbd)", () => {
		assert.equal(p.parse("Nahumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (sbd)", () => {
		const samples = [
			"Nahumu 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (sbd)", () => {
		assert.equal(p.parse("Abakuku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Abak 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (sbd)", () => {
		const samples = [
			"Abakuku 1:1",
			"Abak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (sbd)", () => {
		assert.equal(p.parse("Sofonii 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (sbd)", () => {
		const samples = [
			"Sofonii 1:1",
			"Sof 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (sbd)", () => {
		assert.equal(p.parse("Azee 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Aze 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (sbd)", () => {
		const samples = [
			"Azee 1:1",
			"Aze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (sbd)", () => {
		assert.equal(p.parse("Zakarii 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (sbd)", () => {
		const samples = [
			"Zakarii 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (sbd)", () => {
		assert.equal(p.parse("Malakii 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (sbd)", () => {
		const samples = [
			"Malakii 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (sbd)", () => {
		assert.equal(p.parse("Matiə 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (sbd)", () => {
		const samples = [
			"Matiə 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (sbd)", () => {
		assert.equal(p.parse("Marki 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (sbd)", () => {
		const samples = [
			"Marki 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (sbd)", () => {
		assert.equal(p.parse("Luku 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (sbd)", () => {
		const samples = [
			"Luku 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (sbd)", () => {
		assert.equal(p.parse("Zaã1 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (sbd)", () => {
		const samples = [
			"Zaã1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (sbd)", () => {
		assert.equal(p.parse("Zaã2 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (sbd)", () => {
		const samples = [
			"Zaã2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (sbd)", () => {
		assert.equal(p.parse("Zaã3 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (sbd)", () => {
		const samples = [
			"Zaã3 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (sbd)", () => {
		assert.equal(p.parse("Zaã 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (sbd)", () => {
		const samples = [
			"Zaã 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (sbd)", () => {
		assert.equal(p.parse("Nya ǹ dín 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Nds 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (sbd)", () => {
		const samples = [
			"Nya ǹ dín 1:1",
			"Nds 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (sbd)", () => {
		assert.equal(p.parse("Rɔmu minin 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rɔm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (sbd)", () => {
		const samples = [
			"Rɔmu minin 1:1",
			"Rɔm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (sbd)", () => {
		assert.equal(p.parse("Korɛnti1 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kor1 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (sbd)", () => {
		const samples = [
			"Korɛnti1 1:1",
			"Kor1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (sbd)", () => {
		assert.equal(p.parse("Korɛnti2 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Kor2 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (sbd)", () => {
		const samples = [
			"Korɛnti2 1:1",
			"Kor2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (sbd)", () => {
		assert.equal(p.parse("Kolɔɔsi minin 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (sbd)", () => {
		const samples = [
			"Kolɔɔsi minin 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (sbd)", () => {
		assert.equal(p.parse("Galaasi minin 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (sbd)", () => {
		const samples = [
			"Galaasi minin 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (sbd)", () => {
		assert.equal(p.parse("Efɛɛzi minin 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (sbd)", () => {
		const samples = [
			"Efɛɛzi minin 1:1",
			"Efɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (sbd)", () => {
		assert.equal(p.parse("Filipi minin 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fili 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (sbd)", () => {
		const samples = [
			"Filipi minin 1:1",
			"Fili 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (sbd)", () => {
		assert.equal(p.parse("Tesaloniki1 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tes1 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (sbd)", () => {
		const samples = [
			"Tesaloniki1 1:1",
			"Tes1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (sbd)", () => {
		assert.equal(p.parse("Tesaloniki2 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tes2 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (sbd)", () => {
		const samples = [
			"Tesaloniki2 1:1",
			"Tes2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (sbd)", () => {
		assert.equal(p.parse("Timote1 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Tim1 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (sbd)", () => {
		const samples = [
			"Timote1 1:1",
			"Tim1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (sbd)", () => {
		assert.equal(p.parse("Timote2 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Tim2 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (sbd)", () => {
		const samples = [
			"Timote2 1:1",
			"Tim2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (sbd)", () => {
		assert.equal(p.parse("Tiitii 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tiiti 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (sbd)", () => {
		const samples = [
			"Tiitii 1:1",
			"Tiiti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (sbd)", () => {
		assert.equal(p.parse("Filemɔn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (sbd)", () => {
		const samples = [
			"Filemɔn 1:1",
			"File 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (sbd)", () => {
		assert.equal(p.parse("Ebrəə 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (sbd)", () => {
		const samples = [
			"Ebrəə 1:1",
			"Ebr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (sbd)", () => {
		assert.equal(p.parse("Zaaki 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (sbd)", () => {
		const samples = [
			"Zaaki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (sbd)", () => {
		assert.equal(p.parse("Piɛrɛ1 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Piɛ1 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (sbd)", () => {
		const samples = [
			"Piɛrɛ1 1:1",
			"Piɛ1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (sbd)", () => {
		assert.equal(p.parse("Piɛrɛ2 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Piɛ2 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (sbd)", () => {
		const samples = [
			"Piɛrɛ2 1:1",
			"Piɛ2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (sbd)", () => {
		assert.equal(p.parse("Zude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Zud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (sbd)", () => {
		const samples = [
			"Zude 1:1",
			"Zud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (sbd)", () => {
		assert.equal(p.parse("Tobiti 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tbt 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (sbd)", () => {
		const samples = [
			"Tobiti 1:1",
			"Tbt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (sbd)", () => {
		assert.equal(p.parse("Zuditi 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Zdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (sbd)", () => {
		const samples = [
			"Zuditi 1:1",
			"Zdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (sbd)", () => {
		assert.equal(p.parse("Baruku 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (sbd)", () => {
		const samples = [
			"Baruku 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (sbd)", () => {
		assert.equal(p.parse("Makaabee1 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Mkb1 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (sbd)", () => {
		const samples = [
			"Makaabee1 1:1",
			"Mkb1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (sbd)", () => {
		assert.equal(p.parse("Makaabee2 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Mkb2 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (sbd)", () => {
		const samples = [
			"Makaabee2 1:1",
			"Mkb2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (sbd)", () => {
		assert.equal(p.parse("Ɛsitɛɛrɛ Grɛki 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("EsG 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (sbd)", () => {
		const samples = [
			"Ɛsitɛɛrɛ Grɛki 1:1",
			"EsG 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (sbd)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (sbd)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Zaã1 - Zaã3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Zaã1 – Zaã3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Zaã1 — Zaã3").osis(), "1John.1-3John.1");
	});
});
