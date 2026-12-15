import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mkl.js";

describe("Localized book Gen (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (mkl)", () => {
		assert.equal(p.parse("Kusintii Andunya 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("K.A. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (mkl)", () => {
		const samples = [
			"Kusintii Andunya 1:1",
			"K.A. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (mkl)", () => {
		assert.equal(p.parse("Kufita 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (mkl)", () => {
		const samples = [
			"Kufita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (mkl)", () => {
		assert.equal(p.parse("Kuwee 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (mkl)", () => {
		const samples = [
			"Kuwee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (mkl)", () => {
		assert.equal(p.parse("Kuka 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (mkl)", () => {
		const samples = [
			"Kuka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (mkl)", () => {
		assert.equal(p.parse("Kukpata 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (mkl)", () => {
		const samples = [
			"Kukpata 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mkl)", () => {
		assert.equal(p.parse("Kuyɛi Zãa 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mkl)", () => {
		const samples = [
			"Kuyɛi Zãa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (mkl)", () => {
		assert.equal(p.parse("Wooda ku kɔsi 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (mkl)", () => {
		const samples = [
			"Wooda ku kɔsi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (mkl)", () => {
		assert.equal(p.parse("Zozue 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (mkl)", () => {
		const samples = [
			"Zozue 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (mkl)", () => {
		assert.equal(p.parse("Woo kiiti ŋa 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Woo kiiti 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (mkl)", () => {
		const samples = [
			"Woo kiiti ŋa 1:1",
			"Woo kiiti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (mkl)", () => {
		assert.equal(p.parse("Ruutu 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (mkl)", () => {
		const samples = [
			"Ruutu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (mkl)", () => {
		assert.equal(p.parse("Ezai 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (mkl)", () => {
		const samples = [
			"Ezai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (mkl)", () => {
		assert.equal(p.parse("Samuɛli 1, 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Samuɛli 1 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (mkl)", () => {
		const samples = [
			"Samuɛli 1, 1:1",
			"Samuɛli 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (mkl)", () => {
		assert.equal(p.parse("Samuɛli 2, 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Samuɛli 2 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (mkl)", () => {
		const samples = [
			"Samuɛli 2, 1:1",
			"Samuɛli 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (mkl)", () => {
		assert.equal(p.parse("Ilaalu ŋa 1 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Ilaalu 1, 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (mkl)", () => {
		const samples = [
			"Ilaalu ŋa 1 1:1",
			"Ilaalu 1, 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (mkl)", () => {
		assert.equal(p.parse("Ilaalu ŋa 2 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Ilaalu 2, 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (mkl)", () => {
		const samples = [
			"Ilaalu ŋa 2 1:1",
			"Ilaalu 2, 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (mkl)", () => {
		assert.equal(p.parse("Bomma 1, 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Bomma 1 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (mkl)", () => {
		const samples = [
			"Bomma 1, 1:1",
			"Bomma 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (mkl)", () => {
		assert.equal(p.parse("Bomma 2, 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Bomma 2 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (mkl)", () => {
		const samples = [
			"Bomma 2, 1:1",
			"Bomma 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (mkl)", () => {
		assert.equal(p.parse("Ɛsidarasi 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (mkl)", () => {
		const samples = [
			"Ɛsidarasi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (mkl)", () => {
		assert.equal(p.parse("Neemi 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (mkl)", () => {
		const samples = [
			"Neemi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (mkl)", () => {
		assert.equal(p.parse("Ɛsitɛɛ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (mkl)", () => {
		const samples = [
			"Ɛsitɛɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (mkl)", () => {
		assert.equal(p.parse("Zɔɔbu 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (mkl)", () => {
		const samples = [
			"Zɔɔbu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (mkl)", () => {
		assert.equal(p.parse("Mɔnda ŋa 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Mɔnda 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (mkl)", () => {
		const samples = [
			"Mɔnda ŋa 1:1",
			"Mɔnda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (mkl)", () => {
		assert.equal(p.parse("Woo lasabu 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (mkl)", () => {
		const samples = [
			"Woo lasabu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (mkl)", () => {
		assert.equal(p.parse("Iri ku kɔ̃ iyi í dɔ̃ í re 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (mkl)", () => {
		const samples = [
			"Iri ku kɔ̃ iyi í dɔ̃ í re 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (mkl)", () => {
		assert.equal(p.parse("Iri ku kɔ̃ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (mkl)", () => {
		const samples = [
			"Iri ku kɔ̃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (mkl)", () => {
		assert.equal(p.parse("Zeremi 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (mkl)", () => {
		const samples = [
			"Zeremi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (mkl)", () => {
		assert.equal(p.parse("Ezekiɛli 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (mkl)", () => {
		const samples = [
			"Ezekiɛli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (mkl)", () => {
		assert.equal(p.parse("Daniɛli 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (mkl)", () => {
		const samples = [
			"Daniɛli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (mkl)", () => {
		assert.equal(p.parse("Ozee 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (mkl)", () => {
		const samples = [
			"Ozee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (mkl)", () => {
		assert.equal(p.parse("Zoɛli 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (mkl)", () => {
		const samples = [
			"Zoɛli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (mkl)", () => {
		assert.equal(p.parse("Amɔsu 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (mkl)", () => {
		const samples = [
			"Amɔsu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (mkl)", () => {
		assert.equal(p.parse("Abudiasi 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (mkl)", () => {
		const samples = [
			"Abudiasi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (mkl)", () => {
		assert.equal(p.parse("Zonasi 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (mkl)", () => {
		const samples = [
			"Zonasi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (mkl)", () => {
		assert.equal(p.parse("Misee 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (mkl)", () => {
		const samples = [
			"Misee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (mkl)", () => {
		assert.equal(p.parse("Nahumu 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (mkl)", () => {
		const samples = [
			"Nahumu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (mkl)", () => {
		assert.equal(p.parse("Abakuku 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (mkl)", () => {
		const samples = [
			"Abakuku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (mkl)", () => {
		assert.equal(p.parse("Sofoni 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (mkl)", () => {
		const samples = [
			"Sofoni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (mkl)", () => {
		assert.equal(p.parse("Azee 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (mkl)", () => {
		const samples = [
			"Azee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (mkl)", () => {
		assert.equal(p.parse("Zakari 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (mkl)", () => {
		const samples = [
			"Zakari 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (mkl)", () => {
		assert.equal(p.parse("Malasi 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (mkl)", () => {
		const samples = [
			"Malasi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mkl)", () => {
		assert.equal(p.parse("Matie 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mkl)", () => {
		const samples = [
			"Matie 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mkl)", () => {
		assert.equal(p.parse("Maaku 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mkl)", () => {
		const samples = [
			"Maaku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mkl)", () => {
		assert.equal(p.parse("Luku 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mkl)", () => {
		const samples = [
			"Luku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mkl)", () => {
		assert.equal(p.parse("Zãa 1, 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Zãa 1 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mkl)", () => {
		const samples = [
			"Zãa 1, 1:1",
			"Zãa 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mkl)", () => {
		assert.equal(p.parse("Zãa 2, 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Zãa 2 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mkl)", () => {
		const samples = [
			"Zãa 2, 1:1",
			"Zãa 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mkl)", () => {
		assert.equal(p.parse("Zãa 3, 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Zãa 3 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mkl)", () => {
		const samples = [
			"Zãa 3, 1:1",
			"Zãa 3 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mkl)", () => {
		assert.equal(p.parse("Zãa 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mkl)", () => {
		const samples = [
			"Zãa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mkl)", () => {
		assert.equal(p.parse("Woo bɛ ŋa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Woo bɛ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mkl)", () => {
		const samples = [
			"Woo bɛ ŋa 1:1",
			"Woo bɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mkl)", () => {
		assert.equal(p.parse("Romu 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mkl)", () => {
		const samples = [
			"Romu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mkl)", () => {
		assert.equal(p.parse("Kɔrɛnti 1, 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kɔrɛnti 1 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mkl)", () => {
		const samples = [
			"Kɔrɛnti 1, 1:1",
			"Kɔrɛnti 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mkl)", () => {
		assert.equal(p.parse("Kɔrɛnti 2, 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Kɔrɛnti 2 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mkl)", () => {
		const samples = [
			"Kɔrɛnti 2, 1:1",
			"Kɔrɛnti 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mkl)", () => {
		assert.equal(p.parse("Kolosee 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mkl)", () => {
		const samples = [
			"Kolosee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mkl)", () => {
		assert.equal(p.parse("Galati 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mkl)", () => {
		const samples = [
			"Galati 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mkl)", () => {
		assert.equal(p.parse("Efɛɛzu 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mkl)", () => {
		const samples = [
			"Efɛɛzu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mkl)", () => {
		assert.equal(p.parse("Filipi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mkl)", () => {
		const samples = [
			"Filipi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mkl)", () => {
		assert.equal(p.parse("Tɛsalonika 1, 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tɛsalonika 1 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mkl)", () => {
		const samples = [
			"Tɛsalonika 1, 1:1",
			"Tɛsalonika 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mkl)", () => {
		assert.equal(p.parse("Tɛsalonika 2, 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tɛsalonika 2 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mkl)", () => {
		const samples = [
			"Tɛsalonika 2, 1:1",
			"Tɛsalonika 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mkl)", () => {
		assert.equal(p.parse("Timɔtee 1, 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Timɔtee 1 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mkl)", () => {
		const samples = [
			"Timɔtee 1, 1:1",
			"Timɔtee 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mkl)", () => {
		assert.equal(p.parse("Timɔtee 2, 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Timɔtee 2 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mkl)", () => {
		const samples = [
			"Timɔtee 2, 1:1",
			"Timɔtee 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mkl)", () => {
		assert.equal(p.parse("Titee 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mkl)", () => {
		const samples = [
			"Titee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mkl)", () => {
		assert.equal(p.parse("Filemɔɔ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mkl)", () => {
		const samples = [
			"Filemɔɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mkl)", () => {
		assert.equal(p.parse("Ebɛɛ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mkl)", () => {
		const samples = [
			"Ebɛɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mkl)", () => {
		assert.equal(p.parse("Zaaki 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mkl)", () => {
		const samples = [
			"Zaaki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mkl)", () => {
		assert.equal(p.parse("Piɛɛ 1, 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Piɛɛ 1 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mkl)", () => {
		const samples = [
			"Piɛɛ 1, 1:1",
			"Piɛɛ 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mkl)", () => {
		assert.equal(p.parse("Piɛɛ 2, 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Piɛɛ 2 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mkl)", () => {
		const samples = [
			"Piɛɛ 2, 1:1",
			"Piɛɛ 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mkl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mkl)", () => {
		assert.equal(p.parse("Zudu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mkl)", () => {
		const samples = [
			"Zudu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
