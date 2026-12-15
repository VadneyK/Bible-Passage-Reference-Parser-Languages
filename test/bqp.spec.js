import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bqp.js";

describe("Localized book Gen (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (bqp)", () => {
		assert.equal(p.parse("Naanaa 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Torubu 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (bqp)", () => {
		const samples = [
			"Naanaa 1:1",
			"Torubu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (bqp)", () => {
		assert.equal(p.parse("Bonaa 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Bon 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (bqp)", () => {
		const samples = [
			"Bonaa 1:1",
			"Bon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (bqp)", () => {
		assert.equal(p.parse("Sɑ̃ɑrun Woodɑ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (bqp)", () => {
		const samples = [
			"Sɑ̃ɑrun Woodɑ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (bqp)", () => {
		assert.equal(p.parse("Naronaa 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nar 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (bqp)", () => {
		const samples = [
			"Naronaa 1:1",
			"Nar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (bqp)", () => {
		assert.equal(p.parse("Swĩi 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (bqp)", () => {
		const samples = [
			"Swĩi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bqp)", () => {
		assert.equal(p.parse("Zia Yã 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bqp)", () => {
		const samples = [
			"Zia Yã 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (bqp)", () => {
		assert.equal(p.parse("Dokagbɛsisinaa 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (bqp)", () => {
		const samples = [
			"Dokagbɛsisinaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (bqp)", () => {
		assert.equal(p.parse("Yɔsua 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (bqp)", () => {
		const samples = [
			"Yɔsua 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (bqp)", () => {
		assert.equal(p.parse("Yãgɔ̃gɔ̃rinɔ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (bqp)", () => {
		const samples = [
			"Yãgɔ̃gɔ̃rinɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (bqp)", () => {
		assert.equal(p.parse("Rutu 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (bqp)", () => {
		const samples = [
			"Rutu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (bqp)", () => {
		assert.equal(p.parse("1 Samuɛli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sɑmuɛli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuɛli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sɑmuɛli 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (bqp)", () => {
		const samples = [
			"1 Samuɛli 1:1",
			"1 Sɑmuɛli 1:1",
			"1. Samuɛli 1:1",
			"1. Sɑmuɛli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (bqp)", () => {
		assert.equal(p.parse("2 Samuɛli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sɑmuɛli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuɛli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sɑmuɛli 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (bqp)", () => {
		const samples = [
			"2 Samuɛli 1:1",
			"2 Sɑmuɛli 1:1",
			"2. Samuɛli 1:1",
			"2. Sɑmuɛli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (bqp)", () => {
		assert.equal(p.parse("1 Kinanɔ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kinanɔ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (bqp)", () => {
		const samples = [
			"1 Kinanɔ 1:1",
			"1. Kinanɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (bqp)", () => {
		assert.equal(p.parse("2 Kinanɔ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kinanɔ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (bqp)", () => {
		const samples = [
			"2 Kinanɔ 1:1",
			"2. Kinanɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (bqp)", () => {
		assert.equal(p.parse("Bɑndun Gɑri I 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (bqp)", () => {
		const samples = [
			"Bɑndun Gɑri I 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (bqp)", () => {
		assert.equal(p.parse("Bɑndun Gɑri II 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (bqp)", () => {
		const samples = [
			"Bɑndun Gɑri II 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (bqp)", () => {
		assert.equal(p.parse("Ɛzɛra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (bqp)", () => {
		const samples = [
			"Ɛzɛra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (bqp)", () => {
		assert.equal(p.parse("Nɛɛmaya 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (bqp)", () => {
		const samples = [
			"Nɛɛmaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (bqp)", () => {
		assert.equal(p.parse("Ɛsita 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (bqp)", () => {
		const samples = [
			"Ɛsita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (bqp)", () => {
		assert.equal(p.parse("Ayuba 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (bqp)", () => {
		const samples = [
			"Ayuba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (bqp)", () => {
		assert.equal(p.parse("Zabura 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Zab 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (bqp)", () => {
		const samples = [
			"Zabura 1:1",
			"Zab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (bqp)", () => {
		assert.equal(p.parse("Yaasinɔ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (bqp)", () => {
		const samples = [
			"Yaasinɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (bqp)", () => {
		assert.equal(p.parse("Laasunde 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (bqp)", () => {
		const samples = [
			"Laasunde 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (bqp)", () => {
		assert.equal(p.parse("Womu Duro 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Womu 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (bqp)", () => {
		const samples = [
			"Womu Duro 1:1",
			"Womu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (bqp)", () => {
		assert.equal(p.parse("Yeremi 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (bqp)", () => {
		const samples = [
			"Yeremi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (bqp)", () => {
		assert.equal(p.parse("Esekiɛli 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (bqp)", () => {
		const samples = [
			"Esekiɛli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (bqp)", () => {
		assert.equal(p.parse("Dɑniɛli 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (bqp)", () => {
		const samples = [
			"Dɑniɛli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (bqp)", () => {
		assert.equal(p.parse("Osee 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (bqp)", () => {
		const samples = [
			"Osee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (bqp)", () => {
		assert.equal(p.parse("Yoɛli 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (bqp)", () => {
		const samples = [
			"Yoɛli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (bqp)", () => {
		assert.equal(p.parse("Amɔsu 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (bqp)", () => {
		const samples = [
			"Amɔsu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (bqp)", () => {
		assert.equal(p.parse("Abudiɑsi 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (bqp)", () => {
		const samples = [
			"Abudiɑsi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (bqp)", () => {
		assert.equal(p.parse("Yonɑsi 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (bqp)", () => {
		const samples = [
			"Yonɑsi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (bqp)", () => {
		assert.equal(p.parse("Misee 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (bqp)", () => {
		const samples = [
			"Misee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (bqp)", () => {
		assert.equal(p.parse("Nɑhumu 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (bqp)", () => {
		const samples = [
			"Nɑhumu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (bqp)", () => {
		assert.equal(p.parse("Hɑbɑkuku 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (bqp)", () => {
		const samples = [
			"Hɑbɑkuku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (bqp)", () => {
		assert.equal(p.parse("Sofoni 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (bqp)", () => {
		const samples = [
			"Sofoni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (bqp)", () => {
		assert.equal(p.parse("Asee 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (bqp)", () => {
		const samples = [
			"Asee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (bqp)", () => {
		assert.equal(p.parse("Sɑkɑri 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (bqp)", () => {
		const samples = [
			"Sɑkɑri 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (bqp)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (bqp)", () => {
		const samples = [
			"Malaki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bqp)", () => {
		assert.equal(p.parse("Matiu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bqp)", () => {
		const samples = [
			"Matiu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bqp)", () => {
		assert.equal(p.parse("Maaku 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Maa 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bqp)", () => {
		const samples = [
			"Maaku 1:1",
			"Maa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bqp)", () => {
		assert.equal(p.parse("Luku 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bqp)", () => {
		const samples = [
			"Luku 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bqp)", () => {
		assert.equal(p.parse("1 Yuhana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuhana 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bqp)", () => {
		const samples = [
			"1 Yuhana 1:1",
			"1. Yuhana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bqp)", () => {
		assert.equal(p.parse("2 Yuhana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yuhana 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bqp)", () => {
		const samples = [
			"2 Yuhana 1:1",
			"2. Yuhana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bqp)", () => {
		assert.equal(p.parse("3 Yuhana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yuhana 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bqp)", () => {
		const samples = [
			"3 Yuhana 1:1",
			"3. Yuhana 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bqp)", () => {
		assert.equal(p.parse("Yuhana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yuh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bqp)", () => {
		const samples = [
			"Yuhana 1:1",
			"Yuh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bqp)", () => {
		assert.equal(p.parse("Zĩrinɔ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Zĩr 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bqp)", () => {
		const samples = [
			"Zĩrinɔ 1:1",
			"Zĩr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bqp)", () => {
		assert.equal(p.parse("Romudenɔ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bqp)", () => {
		const samples = [
			"Romudenɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bqp)", () => {
		assert.equal(p.parse("1 Kɔrintidenɔ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔrintidenɔ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kɔ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bqp)", () => {
		const samples = [
			"1 Kɔrintidenɔ 1:1",
			"1. Kɔrintidenɔ 1:1",
			"1Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bqp)", () => {
		assert.equal(p.parse("2 Kɔrintidenɔ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔrintidenɔ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kɔ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bqp)", () => {
		const samples = [
			"2 Kɔrintidenɔ 1:1",
			"2. Kɔrintidenɔ 1:1",
			"2Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bqp)", () => {
		assert.equal(p.parse("Kɔlɔsedenɔ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bqp)", () => {
		const samples = [
			"Kɔlɔsedenɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bqp)", () => {
		assert.equal(p.parse("Ɛfesudenɔ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bqp)", () => {
		const samples = [
			"Ɛfesudenɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bqp)", () => {
		assert.equal(p.parse("Filipidenɔ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bqp)", () => {
		const samples = [
			"Filipidenɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bqp)", () => {
		assert.equal(p.parse("1 Tɛsalonikadenɔ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsalonikadenɔ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bqp)", () => {
		const samples = [
			"1 Tɛsalonikadenɔ 1:1",
			"1. Tɛsalonikadenɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bqp)", () => {
		assert.equal(p.parse("2 Tɛsalonikadenɔ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsalonikadenɔ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bqp)", () => {
		const samples = [
			"2 Tɛsalonikadenɔ 1:1",
			"2. Tɛsalonikadenɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bqp)", () => {
		assert.equal(p.parse("1 Timɔti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timɔti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bqp)", () => {
		const samples = [
			"1 Timɔti 1:1",
			"1. Timɔti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bqp)", () => {
		assert.equal(p.parse("2 Timɔti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timɔti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bqp)", () => {
		const samples = [
			"2 Timɔti 1:1",
			"2. Timɔti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bqp)", () => {
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bqp)", () => {
		const samples = [
			"Titu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bqp)", () => {
		assert.equal(p.parse("Filimɔ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bqp)", () => {
		const samples = [
			"Filimɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bqp)", () => {
		assert.equal(p.parse("Eberunɔ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bqp)", () => {
		const samples = [
			"Eberunɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bqp)", () => {
		assert.equal(p.parse("Yamisi 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bqp)", () => {
		const samples = [
			"Yamisi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bqp)", () => {
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Piɛɛ I, 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bqp)", () => {
		const samples = [
			"1 Pita 1:1",
			"1. Pita 1:1",
			"Piɛɛ I, 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bqp)", () => {
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Piɛɛ II, 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bqp)", () => {
		const samples = [
			"2 Pita 1:1",
			"2. Pita 1:1",
			"Piɛɛ II, 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bqp)", () => {
		assert.equal(p.parse("Yudu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bqp)", () => {
		const samples = [
			"Yudu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bqp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bqp)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuhana - 3 Yuhana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuhana – 3 Yuhana").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuhana — 3 Yuhana").osis(), "1John.1-3John.1");
	});
});
