import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/yue.js";

describe("Localized book Gen (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (yue)", () => {
		assert.equal(p.parse("Ch‘òng‐shaì Keì 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (yue)", () => {
		const samples = [
			"Ch‘òng‐shaì Keì 1:1",
			"Gen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (yue)", () => {
		assert.equal(p.parse("Ch‘ut Oi‐k‘āp Keì 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exo 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (yue)", () => {
		const samples = [
			"Ch‘ut Oi‐k‘āp Keì 1:1",
			"Exo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (yue)", () => {
		assert.equal(p.parse("Leî‐meî‐keì 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (yue)", () => {
		const samples = [
			"Leî‐meî‐keì 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (yue)", () => {
		assert.equal(p.parse("Mān‐shò Keí Leūk 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (yue)", () => {
		const samples = [
			"Mān‐shò Keí Leūk 1:1",
			"Num 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (yue)", () => {
		assert.equal(p.parse("Yē‐leî‐maĭ Oi‐koh 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (yue)", () => {
		const samples = [
			"Yē‐leî‐maĭ Oi‐koh 1:1",
			"Lam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (yue)", () => {
		assert.equal(p.parse("Māk‐Shî‐Lūk 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Māk 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (yue)", () => {
		const samples = [
			"Māk‐Shî‐Lūk 1:1",
			"Māk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (yue)", () => {
		assert.equal(p.parse("Fūk‐ch‘uēn Lūt‐laî Keì 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deu 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (yue)", () => {
		const samples = [
			"Fūk‐ch‘uēn Lūt‐laî Keì 1:1",
			"Deu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (yue)", () => {
		assert.equal(p.parse("Yeukₒ‐shue‐à 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (yue)", () => {
		const samples = [
			"Yeukₒ‐shue‐à 1:1",
			"Jos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (yue)", () => {
		assert.equal(p.parse("Sẑ‐sz Keì 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jdg 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (yue)", () => {
		const samples = [
			"Sẑ‐sz Keì 1:1",
			"Jdg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (yue)", () => {
		assert.equal(p.parse("Lô-tak shî 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Lô-tak 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (yue)", () => {
		const samples = [
			"Lô-tak shî 1:1",
			"Lô-tak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (yue)", () => {
		assert.equal(p.parse("Ĭ‐tsoi‐à 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (yue)", () => {
		const samples = [
			"Ĭ‐tsoi‐à 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (yue)", () => {
		assert.equal(p.parse("1 Saatₒ‐mŏ‐ĭ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Saatₒ‐mŏ‐ĭ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Saatₒ‐mŏ‐ĭ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sa 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (yue)", () => {
		const samples = [
			"1 Saatₒ‐mŏ‐ĭ 1:1",
			"1. Saatₒ‐mŏ‐ĭ 1:1",
			"I. Saatₒ‐mŏ‐ĭ 1:1",
			"1Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (yue)", () => {
		assert.equal(p.parse("2 Saatₒ‐mŏ‐ĭ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Saatₒ‐mŏ‐ĭ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Saatₒ‐mŏ‐ĭ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sa 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (yue)", () => {
		const samples = [
			"2 Saatₒ‐mŏ‐ĭ 1:1",
			"2. Saatₒ‐mŏ‐ĭ 1:1",
			"II. Saatₒ‐mŏ‐ĭ 1:1",
			"2Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (yue)", () => {
		assert.equal(p.parse("1 Līt‐wōng Keí‐leūk 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Līt‐wōng Keí‐leūk 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Līt‐wōng Keí‐leūk 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Ki 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (yue)", () => {
		const samples = [
			"1 Līt‐wōng Keí‐leūk 1:1",
			"1. Līt‐wōng Keí‐leūk 1:1",
			"I. Līt‐wōng Keí‐leūk 1:1",
			"1Ki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (yue)", () => {
		assert.equal(p.parse("2 Līt‐wōng Keí‐leūk 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Līt‐wōng Keí‐leūk 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Līt‐wōng Keí‐leūk 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Ki 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (yue)", () => {
		const samples = [
			"2 Līt‐wōng Keí‐leūk 1:1",
			"2. Līt‐wōng Keí‐leūk 1:1",
			"II. Līt‐wōng Keí‐leūk 1:1",
			"2Ki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (yue)", () => {
		assert.equal(p.parse("1 Līk‐toî Chì‐leūk 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Līk‐toî Chì‐leūk 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Līk‐toî Chì‐leūk 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Ch 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (yue)", () => {
		const samples = [
			"1 Līk‐toî Chì‐leūk 1:1",
			"1. Līk‐toî Chì‐leūk 1:1",
			"I. Līk‐toî Chì‐leūk 1:1",
			"1Ch 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (yue)", () => {
		assert.equal(p.parse("2 Līk‐toî Chì‐leūk 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Līk‐toî Chì‐leūk 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Līk‐toî Chì‐leūk 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Ch 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (yue)", () => {
		const samples = [
			"2 Līk‐toî Chì‐leūk 1:1",
			"2. Līk‐toî Chì‐leūk 1:1",
			"II. Līk‐toî Chì‐leūk 1:1",
			"2Ch 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (yue)", () => {
		assert.equal(p.parse("Ĭ‐sẑ‐la 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (yue)", () => {
		const samples = [
			"Ĭ‐sẑ‐la 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (yue)", () => {
		assert.equal(p.parse("Neĭ‐hei‐maĭ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (yue)", () => {
		const samples = [
			"Neĭ‐hei‐maĭ 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (yue)", () => {
		assert.equal(p.parse("Ĭ‐sẑ‐t‘ipₒ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (yue)", () => {
		const samples = [
			"Ĭ‐sẑ‐t‘ipₒ 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (yue)", () => {
		assert.equal(p.parse("Yeukₒ‐paakₒ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (yue)", () => {
		const samples = [
			"Yeukₒ‐paakₒ 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (yue)", () => {
		assert.equal(p.parse("Shi‐p‘in 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psa 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (yue)", () => {
		const samples = [
			"Shi‐p‘in 1:1",
			"Psa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (yue)", () => {
		assert.equal(p.parse("Cham‐īn 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pro 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (yue)", () => {
		const samples = [
			"Cham‐īn 1:1",
			"Pro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (yue)", () => {
		assert.equal(p.parse("Ch‘uēn‐tô 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ecc 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (yue)", () => {
		const samples = [
			"Ch‘uēn‐tô 1:1",
			"Ecc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (yue)", () => {
		assert.equal(p.parse("Ngă‐koh 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Sng 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (yue)", () => {
		const samples = [
			"Ngă‐koh 1:1",
			"Sng 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (yue)", () => {
		assert.equal(p.parse("Yē‐leî‐maĭ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (yue)", () => {
		const samples = [
			"Yē‐leî‐maĭ 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (yue)", () => {
		assert.equal(p.parse("Ĭ‐sai‐kitₒ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezk 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (yue)", () => {
		const samples = [
			"Ĭ‐sai‐kitₒ 1:1",
			"Ezk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (yue)", () => {
		assert.equal(p.parse("Taân‐ĭ‐leĭ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (yue)", () => {
		const samples = [
			"Taân‐ĭ‐leĭ 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (yue)", () => {
		assert.equal(p.parse("Hōh‐sai 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (yue)", () => {
		const samples = [
			"Hōh‐sai 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (yue)", () => {
		assert.equal(p.parse("Yeukₒ‐ĭ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jol 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (yue)", () => {
		const samples = [
			"Yeukₒ‐ĭ 1:1",
			"Jol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (yue)", () => {
		assert.equal(p.parse("À‐moh‐sẑ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (yue)", () => {
		const samples = [
			"À‐moh‐sẑ 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (yue)", () => {
		assert.equal(p.parse("Oh‐pa‐taí 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (yue)", () => {
		const samples = [
			"Oh‐pa‐taí 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (yue)", () => {
		assert.equal(p.parse("Yeukₒ‐nā 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (yue)", () => {
		const samples = [
			"Yeukₒ‐nā 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (yue)", () => {
		assert.equal(p.parse("Maĭ‐ka 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (yue)", () => {
		const samples = [
			"Maĭ‐ka 1:1",
			"Mic 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (yue)", () => {
		assert.equal(p.parse("Nā‐yung 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nam 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (yue)", () => {
		const samples = [
			"Nā‐yung 1:1",
			"Nam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (yue)", () => {
		assert.equal(p.parse("Hap‐pa‐kuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (yue)", () => {
		const samples = [
			"Hap‐pa‐kuk 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (yue)", () => {
		assert.equal(p.parse("Sai‐faan‐ngă 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zep 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (yue)", () => {
		const samples = [
			"Sai‐faan‐ngă 1:1",
			"Zep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (yue)", () => {
		assert.equal(p.parse("Hap‐kei 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (yue)", () => {
		const samples = [
			"Hap‐kei 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (yue)", () => {
		assert.equal(p.parse("Saatₒ‐ka‐leî‐à 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zec 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (yue)", () => {
		const samples = [
			"Saatₒ‐ka‐leî‐à 1:1",
			"Zec 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (yue)", () => {
		assert.equal(p.parse("Mă‐la‐kei 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (yue)", () => {
		const samples = [
			"Mă‐la‐kei 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (yue)", () => {
		assert.equal(p.parse("Mă‐t‘aaì 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (yue)", () => {
		const samples = [
			"Mă‐t‘aaì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (yue)", () => {
		assert.equal(p.parse("Mă‐Hóh 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (yue)", () => {
		const samples = [
			"Mă‐Hóh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (yue)", () => {
		assert.equal(p.parse("Lô‐Ka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (yue)", () => {
		const samples = [
			"Lô‐Ka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (yue)", () => {
		assert.equal(p.parse("3 Yeukₒ‐Hôn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (yue)", () => {
		const samples = [
			"3 Yeukₒ‐Hôn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (yue)", () => {
		assert.equal(p.parse("1 Yeukₒ‐Hôn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yeukₒ‐Hôn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Yeukₒ‐Hôn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (yue)", () => {
		const samples = [
			"1 Yeukₒ‐Hôn 1:1",
			"1. Yeukₒ‐Hôn 1:1",
			"I. Yeukₒ‐Hôn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (yue)", () => {
		assert.equal(p.parse("Yeukₒ‐Hôn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (yue)", () => {
		const samples = [
			"Yeukₒ‐Hôn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (yue)", () => {
		assert.equal(p.parse("2 Yeukₒ‐hôn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yeukₒ‐hôn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Yeukₒ‐hôn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (yue)", () => {
		const samples = [
			"2 Yeukₒ‐hôn 1:1",
			"2. Yeukₒ‐hôn 1:1",
			"II. Yeukₒ‐hôn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (yue)", () => {
		assert.equal(p.parse("Sz̀‐T‘ō Hâng‐Chuên 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (yue)", () => {
		const samples = [
			"Sz̀‐T‘ō Hâng‐Chuên 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (yue)", () => {
		assert.equal(p.parse("Lōh‐Mă 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (yue)", () => {
		const samples = [
			"Lōh‐Mă 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (yue)", () => {
		assert.equal(p.parse("1 Koh‐Lām‐Toh 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Koh 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Koh‐Lām‐Toh 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Koh 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Koh‐Lām‐Toh 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Koh 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (yue)", () => {
		const samples = [
			"1 Koh‐Lām‐Toh 1:1",
			"1 Koh 1:1",
			"1. Koh‐Lām‐Toh 1:1",
			"1. Koh 1:1",
			"I. Koh‐Lām‐Toh 1:1",
			"I. Koh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (yue)", () => {
		assert.equal(p.parse("2 Koh‐Lām‐Toh 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Koh 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Koh‐Lām‐Toh 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Koh 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Koh‐Lām‐Toh 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Koh 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (yue)", () => {
		const samples = [
			"2 Koh‐Lām‐Toh 1:1",
			"2 Koh 1:1",
			"2. Koh‐Lām‐Toh 1:1",
			"2. Koh 1:1",
			"II. Koh‐Lām‐Toh 1:1",
			"II. Koh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (yue)", () => {
		assert.equal(p.parse("Koh‐Lōh‐Sai 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (yue)", () => {
		const samples = [
			"Koh‐Lōh‐Sai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (yue)", () => {
		assert.equal(p.parse("Ka‐La‐T‘aaì 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (yue)", () => {
		const samples = [
			"Ka‐La‐T‘aaì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (yue)", () => {
		assert.equal(p.parse("Ĭ‐Fat‐Shóh 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (yue)", () => {
		const samples = [
			"Ĭ‐Fat‐Shóh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (yue)", () => {
		assert.equal(p.parse("Feī‐Laāp‐Peí 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (yue)", () => {
		const samples = [
			"Feī‐Laāp‐Peí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (yue)", () => {
		assert.equal(p.parse("1 T‘ipₒ‐Saatₒ‐Lōh‐Neī‐Ka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 T‘ipₒ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. T‘ipₒ‐Saatₒ‐Lōh‐Neī‐Ka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. T‘ipₒ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. T‘ipₒ‐Saatₒ‐Lōh‐Neī‐Ka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. T‘ipₒ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (yue)", () => {
		const samples = [
			"1 T‘ipₒ‐Saatₒ‐Lōh‐Neī‐Ka 1:1",
			"1 T‘ipₒ 1:1",
			"1. T‘ipₒ‐Saatₒ‐Lōh‐Neī‐Ka 1:1",
			"1. T‘ipₒ 1:1",
			"I. T‘ipₒ‐Saatₒ‐Lōh‐Neī‐Ka 1:1",
			"I. T‘ipₒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (yue)", () => {
		assert.equal(p.parse("2 T‘ipₒ‐Saatₒ‐Lōh‐Neī‐Ka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 T‘ipₒ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. T‘ipₒ‐Saatₒ‐Lōh‐Neī‐Ka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. T‘ipₒ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. T‘ipₒ‐Saatₒ‐Lōh‐Neī‐Ka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. T‘ipₒ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (yue)", () => {
		const samples = [
			"2 T‘ipₒ‐Saatₒ‐Lōh‐Neī‐Ka 1:1",
			"2 T‘ipₒ 1:1",
			"2. T‘ipₒ‐Saatₒ‐Lōh‐Neī‐Ka 1:1",
			"2. T‘ipₒ 1:1",
			"II. T‘ipₒ‐Saatₒ‐Lōh‐Neī‐Ka 1:1",
			"II. T‘ipₒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (yue)", () => {
		assert.equal(p.parse("1 T‘aī‐Moh‐T‘aaì 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 T‘aī‐Moh 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. T‘aī‐Moh‐T‘aaì 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. T‘aī‐Moh 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. T‘aī‐Moh‐T‘aaì 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. T‘aī‐Moh 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (yue)", () => {
		const samples = [
			"1 T‘aī‐Moh‐T‘aaì 1:1",
			"1 T‘aī‐Moh 1:1",
			"1. T‘aī‐Moh‐T‘aaì 1:1",
			"1. T‘aī‐Moh 1:1",
			"I. T‘aī‐Moh‐T‘aaì 1:1",
			"I. T‘aī‐Moh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (yue)", () => {
		assert.equal(p.parse("2 T‘aī‐Moh‐T‘aaì 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 T‘aī‐Moh 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. T‘aī‐Moh‐T‘aaì 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. T‘aī‐Moh 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. T‘aī‐Moh‐T‘aaì 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. T‘aī‐Moh 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (yue)", () => {
		const samples = [
			"2 T‘aī‐Moh‐T‘aaì 1:1",
			"2 T‘aī‐Moh 1:1",
			"2. T‘aī‐Moh‐T‘aaì 1:1",
			"2. T‘aī‐Moh 1:1",
			"II. T‘aī‐Moh‐T‘aaì 1:1",
			"II. T‘aī‐Moh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (yue)", () => {
		assert.equal(p.parse("T‘aī‐Toh 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (yue)", () => {
		const samples = [
			"T‘aī‐Toh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (yue)", () => {
		assert.equal(p.parse("Feī‐Leî‐Moōn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Feī‐Leî 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (yue)", () => {
		const samples = [
			"Feī‐Leî‐Moōn 1:1",
			"Feī‐Leî 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (yue)", () => {
		assert.equal(p.parse("Hei‐Paakₒ‐Loī 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hei‐Paakₒ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (yue)", () => {
		const samples = [
			"Hei‐Paakₒ‐Loī 1:1",
			"Hei‐Paakₒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (yue)", () => {
		assert.equal(p.parse("Ngă‐Kokₒ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (yue)", () => {
		const samples = [
			"Ngă‐Kokₒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (yue)", () => {
		assert.equal(p.parse("1 Peí‐Tak 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peí‐Tak 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Peí‐Tak 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (yue)", () => {
		const samples = [
			"1 Peí‐Tak 1:1",
			"1. Peí‐Tak 1:1",
			"I. Peí‐Tak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (yue)", () => {
		assert.equal(p.parse("2 Peí‐Tak 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peí‐Tak 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Peí‐Tak 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (yue)", () => {
		const samples = [
			"2 Peí‐Tak 1:1",
			"2. Peí‐Tak 1:1",
			"II. Peí‐Tak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (yue)", () => {
		assert.equal(p.parse("Yaū‐Taaî 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yaū 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (yue)", () => {
		const samples = [
			"Yaū‐Taaî 1:1",
			"Yaū 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle translations (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (yue)", () => {
		assert.deepEqual(p.parse("Lev 1 (CAN)").osis_and_translations(), [["Lev.1","CAN"]]);
	});
});
describe("Parser helper should handle book ranges (yue)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (yue)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yeukₒ‐Hôn - 3 Yeukₒ‐Hôn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yeukₒ‐Hôn – 3 Yeukₒ‐Hôn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yeukₒ‐Hôn — 3 Yeukₒ‐Hôn").osis(), "1John.1-3John.1");
	});
});
