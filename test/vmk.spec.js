import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/vmk.js";

describe("Localized book Gen (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (vmk)", () => {
		assert.equal(p.parse("Epacerero 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (vmk)", () => {
		const samples = [
			"Epacerero 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (vmk)", () => {
		assert.equal(p.parse("Okhuma 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (vmk)", () => {
		const samples = [
			"Okhuma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (vmk)", () => {
		assert.equal(p.parse("Levitiku 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (vmk)", () => {
		const samples = [
			"Levitiku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (vmk)", () => {
		assert.equal(p.parse("Nuumeru 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (vmk)", () => {
		const samples = [
			"Nuumeru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (vmk)", () => {
		assert.equal(p.parse("Icipo Soolalamika 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (vmk)", () => {
		const samples = [
			"Icipo Soolalamika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (vmk)", () => {
		assert.equal(p.parse("Ethupululo 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (vmk)", () => {
		const samples = [
			"Ethupululo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (vmk)", () => {
		assert.equal(p.parse("Deuteronomiyo 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (vmk)", () => {
		const samples = [
			"Deuteronomiyo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (vmk)", () => {
		assert.equal(p.parse("Yoxuwa 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (vmk)", () => {
		const samples = [
			"Yoxuwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (vmk)", () => {
		assert.equal(p.parse("Ahooleli 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (vmk)", () => {
		const samples = [
			"Ahooleli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (vmk)", () => {
		assert.equal(p.parse("Ruuti 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (vmk)", () => {
		const samples = [
			"Ruuti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (vmk)", () => {
		assert.equal(p.parse("Yesaya 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (vmk)", () => {
		const samples = [
			"Yesaya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (vmk)", () => {
		assert.equal(p.parse("1 Samuweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuweli 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (vmk)", () => {
		const samples = [
			"1 Samuweli 1:1",
			"1. Samuweli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (vmk)", () => {
		assert.equal(p.parse("2 Samuweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuweli 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (vmk)", () => {
		const samples = [
			"2 Samuweli 1:1",
			"2. Samuweli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (vmk)", () => {
		assert.equal(p.parse("1 Mamwene 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Mamwene 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (vmk)", () => {
		const samples = [
			"1 Mamwene 1:1",
			"1. Mamwene 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (vmk)", () => {
		assert.equal(p.parse("2 Mamwene 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Mamwene 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (vmk)", () => {
		const samples = [
			"2 Mamwene 1:1",
			"2. Mamwene 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (vmk)", () => {
		assert.equal(p.parse("1 Nyaha 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Nyaha 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (vmk)", () => {
		const samples = [
			"1 Nyaha 1:1",
			"1. Nyaha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (vmk)", () => {
		assert.equal(p.parse("2 Nyaha 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Nyaha 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (vmk)", () => {
		const samples = [
			"2 Nyaha 1:1",
			"2. Nyaha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (vmk)", () => {
		assert.equal(p.parse("Ezera 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (vmk)", () => {
		const samples = [
			"Ezera 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (vmk)", () => {
		assert.equal(p.parse("Nehemiya 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (vmk)", () => {
		const samples = [
			"Nehemiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (vmk)", () => {
		assert.equal(p.parse("Exteri 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (vmk)", () => {
		const samples = [
			"Exteri 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (vmk)", () => {
		assert.equal(p.parse("Yobi 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (vmk)", () => {
		const samples = [
			"Yobi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (vmk)", () => {
		assert.equal(p.parse("Icipo 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (vmk)", () => {
		const samples = [
			"Icipo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (vmk)", () => {
		assert.equal(p.parse("Masu a Miruku 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (vmk)", () => {
		const samples = [
			"Masu a Miruku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (vmk)", () => {
		assert.equal(p.parse("Namalaleiya 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (vmk)", () => {
		const samples = [
			"Namalaleiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (vmk)", () => {
		assert.equal(p.parse("Ecipo Yooreeraxa 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (vmk)", () => {
		const samples = [
			"Ecipo Yooreeraxa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (vmk)", () => {
		assert.equal(p.parse("Yeremiya 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (vmk)", () => {
		const samples = [
			"Yeremiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (vmk)", () => {
		assert.equal(p.parse("Ezekiyeli 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (vmk)", () => {
		const samples = [
			"Ezekiyeli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (vmk)", () => {
		assert.equal(p.parse("Daniyeli 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (vmk)", () => {
		const samples = [
			"Daniyeli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (vmk)", () => {
		assert.equal(p.parse("Hoxeya 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (vmk)", () => {
		const samples = [
			"Hoxeya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (vmk)", () => {
		assert.equal(p.parse("Yoweli 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (vmk)", () => {
		const samples = [
			"Yoweli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (vmk)", () => {
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (vmk)", () => {
		const samples = [
			"Amosi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (vmk)", () => {
		assert.equal(p.parse("Obadiya 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (vmk)", () => {
		const samples = [
			"Obadiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (vmk)", () => {
		assert.equal(p.parse("Yoonasi 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (vmk)", () => {
		const samples = [
			"Yoonasi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (vmk)", () => {
		assert.equal(p.parse("Mikeyasi 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (vmk)", () => {
		const samples = [
			"Mikeyasi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (vmk)", () => {
		assert.equal(p.parse("Nahumi 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (vmk)", () => {
		const samples = [
			"Nahumi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (vmk)", () => {
		assert.equal(p.parse("Habakuki 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (vmk)", () => {
		const samples = [
			"Habakuki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (vmk)", () => {
		assert.equal(p.parse("Zefaniya 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (vmk)", () => {
		const samples = [
			"Zefaniya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (vmk)", () => {
		assert.equal(p.parse("Axewu 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (vmk)", () => {
		const samples = [
			"Axewu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (vmk)", () => {
		assert.equal(p.parse("Zakariya 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (vmk)", () => {
		const samples = [
			"Zakariya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (vmk)", () => {
		assert.equal(p.parse("Malekiya 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (vmk)", () => {
		const samples = [
			"Malekiya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (vmk)", () => {
		assert.equal(p.parse("Matheyo 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (vmk)", () => {
		const samples = [
			"Matheyo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (vmk)", () => {
		assert.equal(p.parse("Marku 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (vmk)", () => {
		const samples = [
			"Marku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (vmk)", () => {
		assert.equal(p.parse("Luuka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (vmk)", () => {
		const samples = [
			"Luuka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (vmk)", () => {
		assert.equal(p.parse("1 Yohaane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohaane 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (vmk)", () => {
		const samples = [
			"1 Yohaane 1:1",
			"1. Yohaane 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (vmk)", () => {
		assert.equal(p.parse("2 Yohaane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohaane 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (vmk)", () => {
		const samples = [
			"2 Yohaane 1:1",
			"2. Yohaane 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (vmk)", () => {
		assert.equal(p.parse("3 Yohaane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yohaane 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (vmk)", () => {
		const samples = [
			"3 Yohaane 1:1",
			"3. Yohaane 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (vmk)", () => {
		assert.equal(p.parse("Yohaane 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (vmk)", () => {
		const samples = [
			"Yohaane 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (vmk)", () => {
		assert.equal(p.parse("Miteko 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (vmk)", () => {
		const samples = [
			"Miteko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (vmk)", () => {
		assert.equal(p.parse("aRooma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (vmk)", () => {
		const samples = [
			"aRooma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (vmk)", () => {
		assert.equal(p.parse("1 Akorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Akorinto 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (vmk)", () => {
		const samples = [
			"1 Akorinto 1:1",
			"1. Akorinto 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (vmk)", () => {
		assert.equal(p.parse("2 Akorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Akorinto 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (vmk)", () => {
		const samples = [
			"2 Akorinto 1:1",
			"2. Akorinto 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (vmk)", () => {
		assert.equal(p.parse("aKolosi 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (vmk)", () => {
		const samples = [
			"aKolosi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (vmk)", () => {
		assert.equal(p.parse("aGalata 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (vmk)", () => {
		const samples = [
			"aGalata 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (vmk)", () => {
		assert.equal(p.parse("awEfeso 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (vmk)", () => {
		const samples = [
			"awEfeso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (vmk)", () => {
		assert.equal(p.parse("aFilipi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (vmk)", () => {
		const samples = [
			"aFilipi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (vmk)", () => {
		assert.equal(p.parse("1 Atesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Atesalonika 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (vmk)", () => {
		const samples = [
			"1 Atesalonika 1:1",
			"1. Atesalonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (vmk)", () => {
		assert.equal(p.parse("2 Atesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Atesalonika 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (vmk)", () => {
		const samples = [
			"2 Atesalonika 1:1",
			"2. Atesalonika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (vmk)", () => {
		assert.equal(p.parse("1 Timootheyo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timootheyo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (vmk)", () => {
		const samples = [
			"1 Timootheyo 1:1",
			"1. Timootheyo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (vmk)", () => {
		assert.equal(p.parse("2 Timootheyo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timootheyo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (vmk)", () => {
		const samples = [
			"2 Timootheyo 1:1",
			"2. Timootheyo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (vmk)", () => {
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (vmk)", () => {
		const samples = [
			"Titu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (vmk)", () => {
		assert.equal(p.parse("Filemone 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (vmk)", () => {
		const samples = [
			"Filemone 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (vmk)", () => {
		assert.equal(p.parse("aHeberi 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (vmk)", () => {
		const samples = [
			"aHeberi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (vmk)", () => {
		assert.equal(p.parse("Yakobe 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (vmk)", () => {
		const samples = [
			"Yakobe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (vmk)", () => {
		assert.equal(p.parse("1 Pedru 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pedru 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (vmk)", () => {
		const samples = [
			"1 Pedru 1:1",
			"1. Pedru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (vmk)", () => {
		assert.equal(p.parse("2 Pedru 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pedru 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (vmk)", () => {
		const samples = [
			"2 Pedru 1:1",
			"2. Pedru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (vmk)", () => {
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (vmk)", () => {
		const samples = [
			"Yuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (vmk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (vmk)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohaane - 3 Yohaane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohaane – 3 Yohaane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yohaane — 3 Yohaane").osis(), "1John.1-3John.1");
	});
});
