import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ram.js";

describe("Localized book Gen (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ram)", () => {
		assert.equal(p.parse("Kam To Ihtẽm Xà 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Kam 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ram)", () => {
		const samples = [
			"Kam To Ihtẽm Xà 1:1",
			"Kam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ram)", () => {
		assert.equal(p.parse("Me Cator Xà 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Cat 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ram)", () => {
		const samples = [
			"Me Cator Xà 1:1",
			"Cat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ram)", () => {
		assert.equal(p.parse("Me Cahyt Xà 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Cah 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ram)", () => {
		const samples = [
			"Me Cahyt Xà 1:1",
			"Cah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ram)", () => {
		assert.equal(p.parse("Ipipẽ Xà 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ip 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ram)", () => {
		const samples = [
			"Ipipẽ Xà 1:1",
			"Ip 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ram)", () => {
		assert.equal(p.parse("Cute Me To Ihhimpej Xà 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Cut 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ram)", () => {
		const samples = [
			"Cute Me To Ihhimpej Xà 1:1",
			"Cut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ram)", () => {
		assert.equal(p.parse("Jojuw 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joj 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ram)", () => {
		const samples = [
			"Jojuw 1:1",
			"Joj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ram)", () => {
		assert.equal(p.parse("Me To Ihhimpej Catêjê 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ih 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ram)", () => {
		const samples = [
			"Me To Ihhimpej Catêjê 1:1",
			"Ih 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ram)", () => {
		assert.equal(p.parse("Rutikwỳj 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ram)", () => {
		const samples = [
			"Rutikwỳj 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ram)", () => {
		assert.equal(p.parse("Ixaj 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ram)", () => {
		const samples = [
			"Ixaj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ram)", () => {
		assert.equal(p.parse("1 Xamer 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Xam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Xamer 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Xam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ram)", () => {
		const samples = [
			"1 Xamer 1:1",
			"1 Xam 1:1",
			"1. Xamer 1:1",
			"1. Xam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ram)", () => {
		assert.equal(p.parse("2 Xamer 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Xam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Xamer 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Xam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ram)", () => {
		const samples = [
			"2 Xamer 1:1",
			"2 Xam 1:1",
			"2. Xamer 1:1",
			"2. Xam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ram)", () => {
		assert.equal(p.parse("1 Pahhi Catêjê 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Pah 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Pahhi Catêjê 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Pah 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ram)", () => {
		const samples = [
			"1 Pahhi Catêjê 1:1",
			"1 Pah 1:1",
			"1. Pahhi Catêjê 1:1",
			"1. Pah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ram)", () => {
		assert.equal(p.parse("2 Pahhi Catêjê 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Pah 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Pahhi Catêjê 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Pah 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ram)", () => {
		const samples = [
			"2 Pahhi Catêjê 1:1",
			"2 Pah 1:1",
			"2. Pahhi Catêjê 1:1",
			"2. Pah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ram)", () => {
		assert.equal(p.parse("2 Me Hũjarẽn Xà 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Hũ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Me Hũjarẽn Xà 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Hũ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ram)", () => {
		const samples = [
			"2 Me Hũjarẽn Xà 1:1",
			"2 Hũ 1:1",
			"2. Me Hũjarẽn Xà 1:1",
			"2. Hũ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ram)", () => {
		assert.equal(p.parse("Extra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ex 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ram)", () => {
		const samples = [
			"Extra 1:1",
			"Ex 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ram)", () => {
		assert.equal(p.parse("Jo 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ram)", () => {
		const samples = [
			"Jo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ram)", () => {
		assert.equal(p.parse("Mencrer Xà 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Men 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ram)", () => {
		const samples = [
			"Mencrer Xà 1:1",
			"Men 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ram)", () => {
		assert.equal(p.parse("Me Hapackre Xà 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Me Hap 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ram)", () => {
		const samples = [
			"Me Hapackre Xà 1:1",
			"Me Hap 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ram)", () => {
		assert.equal(p.parse("Jeremij 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ram)", () => {
		const samples = [
			"Jeremij 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ram)", () => {
		assert.equal(p.parse("Taner 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Tan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ram)", () => {
		const samples = [
			"Taner 1:1",
			"Tan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ram)", () => {
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ram)", () => {
		const samples = [
			"Jona 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ram)", () => {
		assert.equal(p.parse("Hapakuc 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hap 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ram)", () => {
		const samples = [
			"Hapakuc 1:1",
			"Hap 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ram)", () => {
		assert.equal(p.parse("Matew 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ram)", () => {
		const samples = [
			"Matew 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ram)", () => {
		assert.equal(p.parse("Macô 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mc 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ram)", () => {
		const samples = [
			"Macô 1:1",
			"Mc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ram)", () => {
		assert.equal(p.parse("Ruc 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Rc 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ram)", () => {
		const samples = [
			"Ruc 1:1",
			"Rc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ram)", () => {
		assert.equal(p.parse("1 Jowãw 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jow 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jowãw 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jow 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ram)", () => {
		const samples = [
			"1 Jowãw 1:1",
			"1 Jow 1:1",
			"1. Jowãw 1:1",
			"1. Jow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ram)", () => {
		assert.equal(p.parse("2 Jowãw 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jow 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jowãw 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jow 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ram)", () => {
		const samples = [
			"2 Jowãw 1:1",
			"2 Jow 1:1",
			"2. Jowãw 1:1",
			"2. Jow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ram)", () => {
		assert.equal(p.parse("3 Jowãw 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jow 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jowãw 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jow 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ram)", () => {
		const samples = [
			"3 Jowãw 1:1",
			"3 Jow 1:1",
			"3. Jowãw 1:1",
			"3. Jow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ram)", () => {
		assert.equal(p.parse("Jowãw 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jow 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ram)", () => {
		const samples = [
			"Jowãw 1:1",
			"Jow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ram)", () => {
		assert.equal(p.parse("Me Hàpên Xà 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Me Hàp 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ram)", () => {
		const samples = [
			"Me Hàpên Xà 1:1",
			"Me Hàp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ram)", () => {
		assert.equal(p.parse("Roman 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ro 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ram)", () => {
		const samples = [
			"Roman 1:1",
			"Ro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ram)", () => {
		assert.equal(p.parse("1 Corinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Co 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Co 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ram)", () => {
		const samples = [
			"1 Corinti 1:1",
			"1 Co 1:1",
			"1. Corinti 1:1",
			"1. Co 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ram)", () => {
		assert.equal(p.parse("2 Corinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Co 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Co 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ram)", () => {
		const samples = [
			"2 Corinti 1:1",
			"2 Co 1:1",
			"2. Corinti 1:1",
			"2. Co 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ram)", () => {
		assert.equal(p.parse("Coroxo 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Cor 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ram)", () => {
		const samples = [
			"Coroxo 1:1",
			"Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ram)", () => {
		assert.equal(p.parse("Carati 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Car 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ram)", () => {
		const samples = [
			"Carati 1:1",
			"Car 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ram)", () => {
		assert.equal(p.parse("Epet 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ep 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ram)", () => {
		const samples = [
			"Epet 1:1",
			"Ep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ram)", () => {
		assert.equal(p.parse("Pirip 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ram)", () => {
		const samples = [
			"Pirip 1:1",
			"Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ram)", () => {
		assert.equal(p.parse("1 Texarõn 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Texarõn 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ram)", () => {
		const samples = [
			"1 Texarõn 1:1",
			"1 Te 1:1",
			"1. Texarõn 1:1",
			"1. Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ram)", () => {
		assert.equal(p.parse("2 Texarõn 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Texarõn 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ram)", () => {
		const samples = [
			"2 Texarõn 1:1",
			"2 Te 1:1",
			"2. Texarõn 1:1",
			"2. Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ram)", () => {
		assert.equal(p.parse("1 Timot 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timot 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ram)", () => {
		const samples = [
			"1 Timot 1:1",
			"1 Ti 1:1",
			"1. Timot 1:1",
			"1. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ram)", () => {
		assert.equal(p.parse("2 Timot 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timot 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ram)", () => {
		const samples = [
			"2 Timot 1:1",
			"2 Ti 1:1",
			"2. Timot 1:1",
			"2. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ram)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ram)", () => {
		const samples = [
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ram)", () => {
		assert.equal(p.parse("Piremõ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pir 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ram)", () => {
		const samples = [
			"Piremõ 1:1",
			"Pir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ram)", () => {
		assert.equal(p.parse("Ixaher 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ixah 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ram)", () => {
		const samples = [
			"Ixaher 1:1",
			"Ixah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ram)", () => {
		assert.equal(p.parse("Tijac 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Tij 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ram)", () => {
		const samples = [
			"Tijac 1:1",
			"Tij 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ram)", () => {
		assert.equal(p.parse("1 Petrô 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pe 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petrô 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ram)", () => {
		const samples = [
			"1 Petrô 1:1",
			"1 Pe 1:1",
			"1. Petrô 1:1",
			"1. Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ram)", () => {
		assert.equal(p.parse("2 Petrô 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petrô 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ram)", () => {
		const samples = [
			"2 Petrô 1:1",
			"2 Pe 1:1",
			"2. Petrô 1:1",
			"2. Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ram)", () => {
		assert.equal(p.parse("Juta 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jut 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ram)", () => {
		const samples = [
			"Juta 1:1",
			"Jut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ram)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ram)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jowãw - 3 Jowãw").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jowãw – 3 Jowãw").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jowãw — 3 Jowãw").osis(), "1John.1-3John.1");
	});
});
