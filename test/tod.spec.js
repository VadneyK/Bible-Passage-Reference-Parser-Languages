import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tod.js";

describe("Localized book Gen (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (tod)", () => {
		assert.equal(p.parse("Zenɛze 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Zen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (tod)", () => {
		const samples = [
			"Zenɛze 1:1",
			"Zen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (tod)", () => {
		assert.equal(p.parse("Ɛgezɔde 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ɛgz 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (tod)", () => {
		const samples = [
			"Ɛgezɔde 1:1",
			"Ɛgz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (tod)", () => {
		assert.equal(p.parse("Levi Nuiti 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (tod)", () => {
		const samples = [
			"Levi Nuiti 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (tod)", () => {
		assert.equal(p.parse("Gaalu Sɛʋɛi 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("GlS 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (tod)", () => {
		const samples = [
			"Gaalu Sɛʋɛi 1:1",
			"GlS 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (tod)", () => {
		assert.equal(p.parse("Gɔlɔ Wooiti 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Gɔl 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (tod)", () => {
		const samples = [
			"Gɔlɔ Wooiti 1:1",
			"Gɔl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tod)", () => {
		assert.equal(p.parse("Kulakɛlɛmai 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Kul 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tod)", () => {
		const samples = [
			"Kulakɛlɛmai 1:1",
			"Kul 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (tod)", () => {
		assert.equal(p.parse("Tɔ Sɛʋɛi Velesiɛi 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Tsv 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (tod)", () => {
		const samples = [
			"Tɔ Sɛʋɛi Velesiɛi 1:1",
			"Tsv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (tod)", () => {
		assert.equal(p.parse("Zozuwe 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Zoz 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (tod)", () => {
		const samples = [
			"Zozuwe 1:1",
			"Zoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (tod)", () => {
		assert.equal(p.parse("Tukpɔɠaaleʋe Nuiti 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("TɠN 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (tod)", () => {
		const samples = [
			"Tukpɔɠaaleʋe Nuiti 1:1",
			"TɠN 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (tod)", () => {
		assert.equal(p.parse("Lute 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Lut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (tod)", () => {
		const samples = [
			"Lute 1:1",
			"Lut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (tod)", () => {
		assert.equal(p.parse("Ezayi 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Eza 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (tod)", () => {
		const samples = [
			"Ezayi 1:1",
			"Eza 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (tod)", () => {
		assert.equal(p.parse("1 Samiyɛle 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samiyɛle 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sa 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (tod)", () => {
		const samples = [
			"1 Samiyɛle 1:1",
			"1. Samiyɛle 1:1",
			"1Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (tod)", () => {
		assert.equal(p.parse("2 Samiyɛle 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samiyɛle 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sa 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (tod)", () => {
		const samples = [
			"2 Samiyɛle 1:1",
			"2. Samiyɛle 1:1",
			"2Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (tod)", () => {
		assert.equal(p.parse("1 Masagiti 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Masagiti 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Ma 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (tod)", () => {
		const samples = [
			"1 Masagiti 1:1",
			"1. Masagiti 1:1",
			"1Ma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (tod)", () => {
		assert.equal(p.parse("2 Masagiti 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Masagiti 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Ma 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (tod)", () => {
		const samples = [
			"2 Masagiti 1:1",
			"2. Masagiti 1:1",
			"2Ma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (tod)", () => {
		assert.equal(p.parse("1 Dɔlɔ Sɛʋɛi 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Dɔlɔ Sɛʋɛi 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Ds 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (tod)", () => {
		const samples = [
			"1 Dɔlɔ Sɛʋɛi 1:1",
			"1. Dɔlɔ Sɛʋɛi 1:1",
			"1Ds 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (tod)", () => {
		assert.equal(p.parse("2 Dɔlɔ Sɛʋɛi 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Dɔlɔ Sɛʋɛi 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Ds 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (tod)", () => {
		const samples = [
			"2 Dɔlɔ Sɛʋɛi 1:1",
			"2. Dɔlɔ Sɛʋɛi 1:1",
			"2Ds 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (tod)", () => {
		assert.equal(p.parse("Ɛsedalase 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ɛsd 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (tod)", () => {
		const samples = [
			"Ɛsedalase 1:1",
			"Ɛsd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (tod)", () => {
		assert.equal(p.parse("Neɠemi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neɠ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (tod)", () => {
		const samples = [
			"Neɠemi 1:1",
			"Neɠ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (tod)", () => {
		assert.equal(p.parse("Ɛsetɛɛl 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ɛst 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (tod)", () => {
		const samples = [
			"Ɛsetɛɛl 1:1",
			"Ɛst 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (tod)", () => {
		assert.equal(p.parse("Zɔɓe 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Zɔɓ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (tod)", () => {
		const samples = [
			"Zɔɓe 1:1",
			"Zɔɓ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (tod)", () => {
		assert.equal(p.parse("Guyeiti 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Guy 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (tod)", () => {
		const samples = [
			"Guyeiti 1:1",
			"Guy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (tod)", () => {
		assert.equal(p.parse("Tɛnɛ Faalaaliiti 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Tfa 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (tod)", () => {
		const samples = [
			"Tɛnɛ Faalaaliiti 1:1",
			"Tfa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (tod)", () => {
		assert.equal(p.parse("Tɛnɛbo Nui 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("TbN 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (tod)", () => {
		const samples = [
			"Tɛnɛbo Nui 1:1",
			"TbN 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (tod)", () => {
		assert.equal(p.parse("Guyei Pagai Guyei Pɛ Ba 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Gpg 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (tod)", () => {
		const samples = [
			"Guyei Pagai Guyei Pɛ Ba 1:1",
			"Gpg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (tod)", () => {
		assert.equal(p.parse("Zelemi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Zel 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (tod)", () => {
		const samples = [
			"Zelemi 1:1",
			"Zel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (tod)", () => {
		assert.equal(p.parse("Ezekiyɛle 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezk 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (tod)", () => {
		const samples = [
			"Ezekiyɛle 1:1",
			"Ezk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (tod)", () => {
		assert.equal(p.parse("Daniyɛle 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (tod)", () => {
		const samples = [
			"Daniyɛle 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (tod)", () => {
		assert.equal(p.parse("Wozé 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Woz 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (tod)", () => {
		const samples = [
			"Wozé 1:1",
			"Woz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (tod)", () => {
		assert.equal(p.parse("Zowɛle 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Zow 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (tod)", () => {
		const samples = [
			"Zowɛle 1:1",
			"Zow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (tod)", () => {
		assert.equal(p.parse("Amɔse 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amɔ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (tod)", () => {
		const samples = [
			"Amɔse 1:1",
			"Amɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (tod)", () => {
		assert.equal(p.parse("Aɓediyase 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Aɓd 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (tod)", () => {
		const samples = [
			"Aɓediyase 1:1",
			"Aɓd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (tod)", () => {
		assert.equal(p.parse("Zonase 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Zon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (tod)", () => {
		const samples = [
			"Zonase 1:1",
			"Zon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (tod)", () => {
		assert.equal(p.parse("Misé 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mis 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (tod)", () => {
		const samples = [
			"Misé 1:1",
			"Mis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (tod)", () => {
		assert.equal(p.parse("Naɠuume 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naɠ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (tod)", () => {
		const samples = [
			"Naɠuume 1:1",
			"Naɠ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (tod)", () => {
		assert.equal(p.parse("Aɓakuke 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Aɓk 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (tod)", () => {
		const samples = [
			"Aɓakuke 1:1",
			"Aɓk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (tod)", () => {
		assert.equal(p.parse("Sofoni 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (tod)", () => {
		const samples = [
			"Sofoni 1:1",
			"Sof 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (tod)", () => {
		assert.equal(p.parse("Azé 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (tod)", () => {
		const samples = [
			"Azé 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (tod)", () => {
		assert.equal(p.parse("Zakali 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zkl 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (tod)", () => {
		const samples = [
			"Zakali 1:1",
			"Zkl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (tod)", () => {
		assert.equal(p.parse("Malasi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (tod)", () => {
		const samples = [
			"Malasi 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tod)", () => {
		assert.equal(p.parse("Matiyo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tod)", () => {
		const samples = [
			"Matiyo 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tod)", () => {
		assert.equal(p.parse("Maleke 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tod)", () => {
		const samples = [
			"Maleke 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tod)", () => {
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tod)", () => {
		const samples = [
			"Luke 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tod)", () => {
		assert.equal(p.parse("1Za 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Zan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tod)", () => {
		const samples = [
			"1Za 1:1",
			"1 Zan 1:1",
			"1. Zan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tod)", () => {
		assert.equal(p.parse("2Za 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Zan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tod)", () => {
		const samples = [
			"2Za 1:1",
			"2 Zan 1:1",
			"2. Zan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tod)", () => {
		assert.equal(p.parse("3 Zan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Za 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tod)", () => {
		const samples = [
			"3 Zan 1:1",
			"3Za 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tod)", () => {
		assert.equal(p.parse("Zan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tod)", () => {
		const samples = [
			"Zan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tod)", () => {
		assert.equal(p.parse("Kɛɛwotiiti 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kkw 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tod)", () => {
		const samples = [
			"Kɛɛwotiiti 1:1",
			"Kkw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tod)", () => {
		assert.equal(p.parse("Wɔlɔme 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Wɔl 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tod)", () => {
		const samples = [
			"Wɔlɔme 1:1",
			"Wɔl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tod)", () => {
		assert.equal(p.parse("1 Kolɛnte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kolɛnte 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tod)", () => {
		const samples = [
			"1 Kolɛnte 1:1",
			"1. Kolɛnte 1:1",
			"1Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tod)", () => {
		assert.equal(p.parse("2 Kolɛnte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kolɛnte 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tod)", () => {
		const samples = [
			"2 Kolɛnte 1:1",
			"2. Kolɛnte 1:1",
			"2Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tod)", () => {
		assert.equal(p.parse("Kolɔse 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tod)", () => {
		const samples = [
			"Kolɔse 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tod)", () => {
		assert.equal(p.parse("Galate 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tod)", () => {
		const samples = [
			"Galate 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tod)", () => {
		assert.equal(p.parse("Efɛze 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efz 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tod)", () => {
		const samples = [
			"Efɛze 1:1",
			"Efz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tod)", () => {
		assert.equal(p.parse("Filipe 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tod)", () => {
		const samples = [
			"Filipe 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tod)", () => {
		assert.equal(p.parse("1 Tesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tod)", () => {
		const samples = [
			"1 Tesalonike 1:1",
			"1. Tesalonike 1:1",
			"1Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tod)", () => {
		assert.equal(p.parse("2 Tesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tod)", () => {
		const samples = [
			"2 Tesalonike 1:1",
			"2. Tesalonike 1:1",
			"2Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tod)", () => {
		assert.equal(p.parse("1 Timɔte 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timɔte 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tod)", () => {
		const samples = [
			"1 Timɔte 1:1",
			"1. Timɔte 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tod)", () => {
		assert.equal(p.parse("2 Timɔte 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timɔte 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tod)", () => {
		const samples = [
			"2 Timɔte 1:1",
			"2. Timɔte 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tod)", () => {
		assert.equal(p.parse("Tite 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tod)", () => {
		const samples = [
			"Tite 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tod)", () => {
		assert.equal(p.parse("Filemɔn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tod)", () => {
		const samples = [
			"Filemɔn 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tod)", () => {
		assert.equal(p.parse("Eɓulu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eɓu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tod)", () => {
		const samples = [
			"Eɓulu 1:1",
			"Eɓu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tod)", () => {
		assert.equal(p.parse("Zake 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tod)", () => {
		const samples = [
			"Zake 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tod)", () => {
		assert.equal(p.parse("1 Piyɛlɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piyɛlɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tod)", () => {
		const samples = [
			"1 Piyɛlɛ 1:1",
			"1. Piyɛlɛ 1:1",
			"1Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tod)", () => {
		assert.equal(p.parse("2 Piyɛlɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piyɛlɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tod)", () => {
		const samples = [
			"2 Piyɛlɛ 1:1",
			"2. Piyɛlɛ 1:1",
			"2Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tod)", () => {
		assert.equal(p.parse("Zude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Zud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tod)", () => {
		const samples = [
			"Zude 1:1",
			"Zud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle translations (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (tod)", () => {
		assert.deepEqual(p.parse("Lev 1 (GDZ)").osis_and_translations(), [["Lev.1","GDZ"]]);
	});
});
describe("Parser helper should handle book ranges (tod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tod)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Za - 3 Zan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Za – 3 Zan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Za — 3 Zan").osis(), "1John.1-3John.1");
	});
});
