import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/xbr.js";

describe("Localized book Gen (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (xbr)", () => {
		assert.equal(p.parse("Dedi 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("De. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (xbr)", () => {
		const samples = [
			"Dedi 1:1",
			"De. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (xbr)", () => {
		assert.equal(p.parse("Luhu 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Lu. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (xbr)", () => {
		const samples = [
			"Luhu 1:1",
			"Lu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (xbr)", () => {
		assert.equal(p.parse("Paratu 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Part. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (xbr)", () => {
		const samples = [
			"Paratu 1:1",
			"Part. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (xbr)", () => {
		assert.equal(p.parse("Diha 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Di. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (xbr)", () => {
		const samples = [
			"Diha 1:1",
			"Di. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (xbr)", () => {
		assert.equal(p.parse("Padudurungu 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Pddr. 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (xbr)", () => {
		const samples = [
			"Padudurungu 1:1",
			"Pddr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (xbr)", () => {
		assert.equal(p.parse("Pabowangu 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Pabw. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (xbr)", () => {
		const samples = [
			"Pabowangu 1:1",
			"Pabw. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (xbr)", () => {
		assert.equal(p.parse("Belingu 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Bel. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (xbr)", () => {
		const samples = [
			"Belingu 1:1",
			"Bel. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (xbr)", () => {
		assert.equal(p.parse("Yuhua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yuh. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (xbr)", () => {
		const samples = [
			"Yuhua 1:1",
			"Yuh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (xbr)", () => {
		assert.equal(p.parse("Da Hakimu 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Hak. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (xbr)", () => {
		const samples = [
			"Da Hakimu 1:1",
			"Hak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (xbr)", () => {
		assert.equal(p.parse("Rutu 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ru. 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (xbr)", () => {
		const samples = [
			"Rutu 1:1",
			"Ru. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (xbr)", () => {
		assert.equal(p.parse("Yahaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yhya. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (xbr)", () => {
		const samples = [
			"Yahaya 1:1",
			"Yhya. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (xbr)", () => {
		assert.equal(p.parse("1 Hamuilu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Ham. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Hamuilu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Ham. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (xbr)", () => {
		const samples = [
			"1 Hamuilu 1:1",
			"1 Ham. 1:1",
			"1. Hamuilu 1:1",
			"1. Ham. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (xbr)", () => {
		assert.equal(p.parse("2 Hamuilu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Ham. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Hamuilu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Ham. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (xbr)", () => {
		const samples = [
			"2 Hamuilu 1:1",
			"2 Ham. 1:1",
			"2. Hamuilu 1:1",
			"2. Ham. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (xbr)", () => {
		assert.equal(p.parse("1 Hanganji 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Hang. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Hanganji 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Hang. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (xbr)", () => {
		const samples = [
			"1 Hanganji 1:1",
			"1 Hang. 1:1",
			"1. Hanganji 1:1",
			"1. Hang. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (xbr)", () => {
		assert.equal(p.parse("2 Hanganji 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Hang. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Hanganji 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Hang. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (xbr)", () => {
		const samples = [
			"2 Hanganji 1:1",
			"2 Hang. 1:1",
			"2. Hanganji 1:1",
			"2. Hang. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (xbr)", () => {
		assert.equal(p.parse("1 Lii Ndai 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 L Nd. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Lii Ndai 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. L Nd. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (xbr)", () => {
		const samples = [
			"1 Lii Ndai 1:1",
			"1 L Nd. 1:1",
			"1. Lii Ndai 1:1",
			"1. L Nd. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (xbr)", () => {
		assert.equal(p.parse("2 Lii Ndai 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 L Nd. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Lii Ndai 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. L Nd. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (xbr)", () => {
		const samples = [
			"2 Lii Ndai 1:1",
			"2 L Nd. 1:1",
			"2. Lii Ndai 1:1",
			"2. L Nd. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (xbr)", () => {
		assert.equal(p.parse("Ehira 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ehra. 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (xbr)", () => {
		const samples = [
			"Ehira 1:1",
			"Ehra. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (xbr)", () => {
		assert.equal(p.parse("Nahemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nhma. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (xbr)", () => {
		const samples = [
			"Nahemia 1:1",
			"Nhma. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (xbr)", () => {
		assert.equal(p.parse("Etiru 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Etru. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (xbr)", () => {
		const samples = [
			"Etiru 1:1",
			"Etru. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (xbr)", () => {
		assert.equal(p.parse("Na Mbukuna I Ayupu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Aypu. 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (xbr)", () => {
		const samples = [
			"Na Mbukuna I Ayupu 1:1",
			"Aypu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (xbr)", () => {
		assert.equal(p.parse("Pamalangungu 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Paml. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (xbr)", () => {
		const samples = [
			"Pamalangungu 1:1",
			"Paml. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (xbr)", () => {
		assert.equal(p.parse("Pangerangu 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pangr. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (xbr)", () => {
		const samples = [
			"Pangerangu 1:1",
			"Pangr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (xbr)", () => {
		assert.equal(p.parse("Ma-pabobarungu 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mapb. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (xbr)", () => {
		const samples = [
			"Ma-pabobarungu 1:1",
			"Mapb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (xbr)", () => {
		assert.equal(p.parse("Ludu Bokulu 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("L Bkl. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (xbr)", () => {
		const samples = [
			"Ludu Bokulu 1:1",
			"L Bkl. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (xbr)", () => {
		assert.equal(p.parse("Yerimia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yerm. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (xbr)", () => {
		const samples = [
			"Yerimia 1:1",
			"Yerm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (xbr)", () => {
		assert.equal(p.parse("Yahakialu 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Yhkl. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (xbr)", () => {
		const samples = [
			"Yahakialu 1:1",
			"Yhkl. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (xbr)", () => {
		assert.equal(p.parse("Ndanialu 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Ndan. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (xbr)", () => {
		const samples = [
			"Ndanialu 1:1",
			"Ndan. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (xbr)", () => {
		assert.equal(p.parse("Hohia 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ho. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (xbr)", () => {
		const samples = [
			"Hohia 1:1",
			"Ho. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (xbr)", () => {
		assert.equal(p.parse("Yoilu 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yo. 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (xbr)", () => {
		const samples = [
			"Yoilu 1:1",
			"Yo. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (xbr)", () => {
		assert.equal(p.parse("Amuhu 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (xbr)", () => {
		const samples = [
			"Amuhu 1:1",
			"Am. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (xbr)", () => {
		assert.equal(p.parse("Ombanja 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Omb. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (xbr)", () => {
		const samples = [
			"Ombanja 1:1",
			"Omb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (xbr)", () => {
		assert.equal(p.parse("Yunuhu 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yun. 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (xbr)", () => {
		const samples = [
			"Yunuhu 1:1",
			"Yun. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (xbr)", () => {
		assert.equal(p.parse("Mik. 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (xbr)", () => {
		const samples = [
			"Mik. 1:1",
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (xbr)", () => {
		assert.equal(p.parse("Nahumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nhmu. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (xbr)", () => {
		const samples = [
			"Nahumu 1:1",
			"Nhmu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (xbr)", () => {
		assert.equal(p.parse("Hambakuku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hamb. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (xbr)", () => {
		const samples = [
			"Hambakuku 1:1",
			"Hamb. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (xbr)", () => {
		assert.equal(p.parse("Hapanya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Hap. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (xbr)", () => {
		const samples = [
			"Hapanya 1:1",
			"Hap. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (xbr)", () => {
		assert.equal(p.parse("Hanggai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hngg. 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (xbr)", () => {
		const samples = [
			"Hanggai 1:1",
			"Hngg. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (xbr)", () => {
		assert.equal(p.parse("Hakaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Hakr. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (xbr)", () => {
		const samples = [
			"Hakaria 1:1",
			"Hakr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (xbr)", () => {
		assert.equal(p.parse("Maliaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (xbr)", () => {
		const samples = [
			"Maliaki 1:1",
			"Mal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (xbr)", () => {
		assert.equal(p.parse("Matiu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (xbr)", () => {
		const samples = [
			"Matiu 1:1",
			"Mat. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (xbr)", () => {
		assert.equal(p.parse("Màruku 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (xbr)", () => {
		const samples = [
			"Màruku 1:1",
			"Mrk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (xbr)", () => {
		assert.equal(p.parse("Lukahu 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (xbr)", () => {
		const samples = [
			"Lukahu 1:1",
			"Luk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (xbr)", () => {
		assert.equal(p.parse("1 Yuhani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yuhn. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuhani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuhn. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (xbr)", () => {
		const samples = [
			"1 Yuhani 1:1",
			"1 Yuhn. 1:1",
			"1. Yuhani 1:1",
			"1. Yuhn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (xbr)", () => {
		assert.equal(p.parse("2 Yuhani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yuhn. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yuhani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yuhn. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (xbr)", () => {
		const samples = [
			"2 Yuhani 1:1",
			"2 Yuhn. 1:1",
			"2. Yuhani 1:1",
			"2. Yuhn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (xbr)", () => {
		assert.equal(p.parse("3 Yuhani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yuhn. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yuhani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yuhn. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (xbr)", () => {
		const samples = [
			"3 Yuhani 1:1",
			"3 Yuhn. 1:1",
			"3. Yuhani 1:1",
			"3. Yuhn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (xbr)", () => {
		assert.equal(p.parse("Yuhani 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yuhn. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (xbr)", () => {
		const samples = [
			"Yuhani 1:1",
			"Yuhn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (xbr)", () => {
		assert.equal(p.parse("Na Rukuda Da Pa-pahurungu 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Pphr. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (xbr)", () => {
		const samples = [
			"Na Rukuda Da Pa-pahurungu 1:1",
			"Pphr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (xbr)", () => {
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ro. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (xbr)", () => {
		const samples = [
			"Roma 1:1",
			"Ro. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (xbr)", () => {
		assert.equal(p.parse("1 Korinitu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinitu 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (xbr)", () => {
		const samples = [
			"1 Korinitu 1:1",
			"1 Kor. 1:1",
			"1. Korinitu 1:1",
			"1. Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (xbr)", () => {
		assert.equal(p.parse("2 Korinitu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinitu 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (xbr)", () => {
		const samples = [
			"2 Korinitu 1:1",
			"2 Kor. 1:1",
			"2. Korinitu 1:1",
			"2. Kor. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (xbr)", () => {
		assert.equal(p.parse("Kolohi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (xbr)", () => {
		const samples = [
			"Kolohi 1:1",
			"Kol. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (xbr)", () => {
		assert.equal(p.parse("Nggalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ngga. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (xbr)", () => {
		const samples = [
			"Nggalatia 1:1",
			"Ngga. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (xbr)", () => {
		assert.equal(p.parse("Epihu 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ep. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (xbr)", () => {
		const samples = [
			"Epihu 1:1",
			"Ep. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (xbr)", () => {
		assert.equal(p.parse("Pilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pilp. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (xbr)", () => {
		const samples = [
			"Pilipi 1:1",
			"Pilp. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (xbr)", () => {
		assert.equal(p.parse("1 Tehalunika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Teh. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tehalunika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Teh. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (xbr)", () => {
		const samples = [
			"1 Tehalunika 1:1",
			"1 Teh. 1:1",
			"1. Tehalunika 1:1",
			"1. Teh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (xbr)", () => {
		assert.equal(p.parse("2 Tehalunika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Teh. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tehalunika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Teh. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (xbr)", () => {
		const samples = [
			"2 Tehalunika 1:1",
			"2 Teh. 1:1",
			"2. Tehalunika 1:1",
			"2. Teh. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (xbr)", () => {
		assert.equal(p.parse("1 Timutiu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timutiu 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (xbr)", () => {
		const samples = [
			"1 Timutiu 1:1",
			"1 Tim. 1:1",
			"1. Timutiu 1:1",
			"1. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (xbr)", () => {
		assert.equal(p.parse("2 Timutiu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timutiu 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (xbr)", () => {
		const samples = [
			"2 Timutiu 1:1",
			"2 Tim. 1:1",
			"2. Timutiu 1:1",
			"2. Tim. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (xbr)", () => {
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Ti. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (xbr)", () => {
		const samples = [
			"Titu 1:1",
			"Ti. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (xbr)", () => {
		assert.equal(p.parse("Pilemungu 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pilm. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (xbr)", () => {
		const samples = [
			"Pilemungu 1:1",
			"Pilm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (xbr)", () => {
		assert.equal(p.parse("Imbarani 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Imbr. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (xbr)", () => {
		const samples = [
			"Imbarani 1:1",
			"Imbr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (xbr)", () => {
		assert.equal(p.parse("Yakombu 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (xbr)", () => {
		const samples = [
			"Yakombu 1:1",
			"Yak. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (xbr)", () => {
		assert.equal(p.parse("1 Peturu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peturu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (xbr)", () => {
		const samples = [
			"1 Peturu 1:1",
			"1 Pet. 1:1",
			"1. Peturu 1:1",
			"1. Pet. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (xbr)", () => {
		assert.equal(p.parse("2 Peturu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peturu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (xbr)", () => {
		const samples = [
			"2 Peturu 1:1",
			"2 Pet. 1:1",
			"2. Peturu 1:1",
			"2. Pet. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (xbr)", () => {
		assert.equal(p.parse("Yund. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yunda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (xbr)", () => {
		const samples = [
			"Yund. 1:1",
			"Yunda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (xbr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (xbr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuhani - 3 Yuhani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuhani – 3 Yuhani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuhani — 3 Yuhani").osis(), "1John.1-3John.1");
	});
});
