import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/toh.js";

describe("Localized book Gen (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (toh)", () => {
		assert.equal(p.parse("Genesi 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (toh)", () => {
		const samples = [
			"Genesi 1:1",
			"Gen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (toh)", () => {
		assert.equal(p.parse("Ekisodha 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Eks 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (toh)", () => {
		const samples = [
			"Ekisodha 1:1",
			"Eks 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (toh)", () => {
		assert.equal(p.parse("Levhi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levh 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (toh)", () => {
		const samples = [
			"Levhi 1:1",
			"Levh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (toh)", () => {
		assert.equal(p.parse("Mitengo 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Mit 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (toh)", () => {
		const samples = [
			"Mitengo 1:1",
			"Mit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (toh)", () => {
		assert.equal(p.parse("Bheni Siraki 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sirk 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (toh)", () => {
		const samples = [
			"Bheni Siraki 1:1",
			"Sirk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (toh)", () => {
		assert.equal(p.parse("Guti 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Gut 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (toh)", () => {
		const samples = [
			"Guti 1:1",
			"Gut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (toh)", () => {
		assert.equal(p.parse("Gililo 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Gil 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (toh)", () => {
		const samples = [
			"Gililo 1:1",
			"Gil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (toh)", () => {
		assert.equal(p.parse("Gutuledwa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Gutu 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (toh)", () => {
		const samples = [
			"Gutuledwa 1:1",
			"Gutu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (toh)", () => {
		assert.equal(p.parse("Dhewuteronome 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dhet 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (toh)", () => {
		const samples = [
			"Dhewuteronome 1:1",
			"Dhet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (toh)", () => {
		assert.equal(p.parse("Josuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (toh)", () => {
		const samples = [
			"Josuwa 1:1",
			"Jos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (toh)", () => {
		assert.equal(p.parse("Valamuli 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Val 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (toh)", () => {
		const samples = [
			"Valamuli 1:1",
			"Val 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (toh)", () => {
		assert.equal(p.parse("Rute 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (toh)", () => {
		const samples = [
			"Rute 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (toh)", () => {
		assert.equal(p.parse("Isaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (toh)", () => {
		const samples = [
			"Isaya 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (toh)", () => {
		assert.equal(p.parse("1 Samuweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (toh)", () => {
		const samples = [
			"1 Samuweli 1:1",
			"1 Sam 1:1",
			"1. Samuweli 1:1",
			"1. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (toh)", () => {
		assert.equal(p.parse("2 Samuweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (toh)", () => {
		const samples = [
			"2 Samuweli 1:1",
			"2 Sam 1:1",
			"2. Samuweli 1:1",
			"2. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (toh)", () => {
		assert.equal(p.parse("1 Dzipfhumu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Dzipf 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Dzipfhumu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Dzipf 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (toh)", () => {
		const samples = [
			"1 Dzipfhumu 1:1",
			"1 Dzipf 1:1",
			"1. Dzipfhumu 1:1",
			"1. Dzipf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (toh)", () => {
		assert.equal(p.parse("2 Dzipfhumu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Dzipf 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Dzipfhumu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Dzipf 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (toh)", () => {
		const samples = [
			"2 Dzipfhumu 1:1",
			"2 Dzipf 1:1",
			"2. Dzipfhumu 1:1",
			"2. Dzipf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (toh)", () => {
		assert.equal(p.parse("1 Dzikoronika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Dzik 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Dzikoronika 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Dzik 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (toh)", () => {
		const samples = [
			"1 Dzikoronika 1:1",
			"1 Dzik 1:1",
			"1. Dzikoronika 1:1",
			"1. Dzik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (toh)", () => {
		assert.equal(p.parse("2 Dzikoronika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Dzik 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Dzikoronika 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Dzik 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (toh)", () => {
		const samples = [
			"2 Dzikoronika 1:1",
			"2 Dzik 1:1",
			"2. Dzikoronika 1:1",
			"2. Dzik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (toh)", () => {
		assert.equal(p.parse("Ezira 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (toh)", () => {
		const samples = [
			"Ezira 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (toh)", () => {
		assert.equal(p.parse("Nehemiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (toh)", () => {
		const samples = [
			"Nehemiya 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (toh)", () => {
		assert.equal(p.parse("Joba 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (toh)", () => {
		const samples = [
			"Joba 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (toh)", () => {
		assert.equal(p.parse("Dzindzimo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Dzind 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (toh)", () => {
		const samples = [
			"Dzindzimo 1:1",
			"Dzind 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (toh)", () => {
		assert.equal(p.parse("Mavingu 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Mav 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (toh)", () => {
		const samples = [
			"Mavingu 1:1",
			"Mav 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (toh)", () => {
		assert.equal(p.parse("Muhevbudzi 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Muh 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (toh)", () => {
		const samples = [
			"Muhevbudzi 1:1",
			"Muh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (toh)", () => {
		assert.equal(p.parse("Gizimba 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Giz 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (toh)", () => {
		const samples = [
			"Gizimba 1:1",
			"Giz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (toh)", () => {
		assert.equal(p.parse("Jeremiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (toh)", () => {
		const samples = [
			"Jeremiya 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (toh)", () => {
		assert.equal(p.parse("Ezekiyeli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (toh)", () => {
		const samples = [
			"Ezekiyeli 1:1",
			"Ezek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (toh)", () => {
		assert.equal(p.parse("Dhaniyeli 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dhan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (toh)", () => {
		const samples = [
			"Dhaniyeli 1:1",
			"Dhan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (toh)", () => {
		assert.equal(p.parse("Hoseya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (toh)", () => {
		const samples = [
			"Hoseya 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (toh)", () => {
		assert.equal(p.parse("Joyele 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jol 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joy 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (toh)", () => {
		const samples = [
			"Joyele 1:1",
			"Jol 1:1",
			"Joy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (toh)", () => {
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (toh)", () => {
		const samples = [
			"Amosi 1:1",
			"Amos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (toh)", () => {
		assert.equal(p.parse("Obhadhiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obhad 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (toh)", () => {
		const samples = [
			"Obhadhiya 1:1",
			"Obhad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (toh)", () => {
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (toh)", () => {
		const samples = [
			"Jona 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (toh)", () => {
		assert.equal(p.parse("Mikeya 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (toh)", () => {
		const samples = [
			"Mikeya 1:1",
			"MiK 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (toh)", () => {
		assert.equal(p.parse("Nahume 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (toh)", () => {
		const samples = [
			"Nahume 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (toh)", () => {
		assert.equal(p.parse("Habhakuka 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habh 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (toh)", () => {
		const samples = [
			"Habhakuka 1:1",
			"Habh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (toh)", () => {
		assert.equal(p.parse("Sofoniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (toh)", () => {
		const samples = [
			"Sofoniya 1:1",
			"Sof 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (toh)", () => {
		assert.equal(p.parse("Agewu 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Agew 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (toh)", () => {
		const samples = [
			"Agewu 1:1",
			"Agew 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (toh)", () => {
		assert.equal(p.parse("Zakariya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (toh)", () => {
		const samples = [
			"Zakariya 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (toh)", () => {
		assert.equal(p.parse("Malakiya 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (toh)", () => {
		const samples = [
			"Malakiya 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (toh)", () => {
		assert.equal(p.parse("Matewu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (toh)", () => {
		const samples = [
			"Matewu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (toh)", () => {
		assert.equal(p.parse("Marko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (toh)", () => {
		const samples = [
			"Marko 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (toh)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (toh)", () => {
		const samples = [
			"Luka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (toh)", () => {
		assert.equal(p.parse("1 Johane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johane 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (toh)", () => {
		const samples = [
			"1 Johane 1:1",
			"1 Joh 1:1",
			"1. Johane 1:1",
			"1. Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (toh)", () => {
		assert.equal(p.parse("2 Johane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johane 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (toh)", () => {
		const samples = [
			"2 Johane 1:1",
			"2 Joh 1:1",
			"2. Johane 1:1",
			"2. Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (toh)", () => {
		assert.equal(p.parse("3 Johane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Joh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Johane 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Joh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (toh)", () => {
		const samples = [
			"3 Johane 1:1",
			"3 Joh 1:1",
			"3. Johane 1:1",
			"3. Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (toh)", () => {
		assert.equal(p.parse("Johane 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (toh)", () => {
		const samples = [
			"Johane 1:1",
			"Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (toh)", () => {
		assert.equal(p.parse("Mithumo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mith 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (toh)", () => {
		const samples = [
			"Mithumo 1:1",
			"Mith 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (toh)", () => {
		assert.equal(p.parse("VaRoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (toh)", () => {
		const samples = [
			"VaRoma 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (toh)", () => {
		assert.equal(p.parse("1 Vakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Vakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (toh)", () => {
		const samples = [
			"1 Vakorinto 1:1",
			"1 Kor 1:1",
			"1. Vakorinto 1:1",
			"1. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (toh)", () => {
		assert.equal(p.parse("2 Vakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Vakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (toh)", () => {
		const samples = [
			"2 Vakorinto 1:1",
			"2 Kor 1:1",
			"2. Vakorinto 1:1",
			"2. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (toh)", () => {
		assert.equal(p.parse("Vakolosi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (toh)", () => {
		const samples = [
			"Vakolosi 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (toh)", () => {
		assert.equal(p.parse("Vagalatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (toh)", () => {
		const samples = [
			"Vagalatiya 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (toh)", () => {
		assert.equal(p.parse("VaEfeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efes 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efs 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (toh)", () => {
		const samples = [
			"VaEfeso 1:1",
			"Efes 1:1",
			"Efs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (toh)", () => {
		assert.equal(p.parse("Vafilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filp 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (toh)", () => {
		const samples = [
			"Vafilipi 1:1",
			"Filp 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (toh)", () => {
		assert.equal(p.parse("1 Vatesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Vatesalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (toh)", () => {
		const samples = [
			"1 Vatesalonika 1:1",
			"1 Tes 1:1",
			"1. Vatesalonika 1:1",
			"1. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (toh)", () => {
		assert.equal(p.parse("2 Vatesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Vatesalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (toh)", () => {
		const samples = [
			"2 Vatesalonika 1:1",
			"2 Tes 1:1",
			"2. Vatesalonika 1:1",
			"2. Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (toh)", () => {
		assert.equal(p.parse("1 Thimoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Thim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Thimoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Thim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (toh)", () => {
		const samples = [
			"1 Thimoti 1:1",
			"1 Thim 1:1",
			"1. Thimoti 1:1",
			"1. Thim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (toh)", () => {
		assert.equal(p.parse("2 Thimoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Thim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Thimoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Thim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (toh)", () => {
		const samples = [
			"2 Thimoti 1:1",
			"2 Thim 1:1",
			"2. Thimoti 1:1",
			"2. Thim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (toh)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (toh)", () => {
		const samples = [
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (toh)", () => {
		assert.equal(p.parse("Filemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (toh)", () => {
		const samples = [
			"Filemoni 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (toh)", () => {
		assert.equal(p.parse("VaHebheru 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebh 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (toh)", () => {
		const samples = [
			"VaHebheru 1:1",
			"Hebh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (toh)", () => {
		assert.equal(p.parse("Jakobe 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (toh)", () => {
		const samples = [
			"Jakobe 1:1",
			"Jak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (toh)", () => {
		assert.equal(p.parse("1 Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Ped 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Ped 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (toh)", () => {
		const samples = [
			"1 Pedro 1:1",
			"1 Ped 1:1",
			"1. Pedro 1:1",
			"1. Ped 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (toh)", () => {
		assert.equal(p.parse("2 Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Ped 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Ped 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (toh)", () => {
		const samples = [
			"2 Pedro 1:1",
			"2 Ped 1:1",
			"2. Pedro 1:1",
			"2. Ped 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (toh)", () => {
		assert.equal(p.parse("Judha 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Judh 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (toh)", () => {
		const samples = [
			"Judha 1:1",
			"Judh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (toh)", () => {
		assert.equal(p.parse("Tobhiya 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobh 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (toh)", () => {
		const samples = [
			"Tobhiya 1:1",
			"Tobh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (toh)", () => {
		assert.equal(p.parse("Judhite 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Judt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (toh)", () => {
		const samples = [
			"Judhite 1:1",
			"Judt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (toh)", () => {
		assert.equal(p.parse("Bharuki 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bhar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (toh)", () => {
		const samples = [
			"Bharuki 1:1",
			"Bhar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (toh)", () => {
		assert.equal(p.parse("1 Makabhewu 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makabhewu 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Mak 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (toh)", () => {
		const samples = [
			"1 Makabhewu 1:1",
			"1 Mak 1:1",
			"1. Makabhewu 1:1",
			"1. Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (toh)", () => {
		assert.equal(p.parse("2 Makabhewu 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makabhewu 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Mak 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (toh)", () => {
		const samples = [
			"2 Makabhewu 1:1",
			"2 Mak 1:1",
			"2. Makabhewu 1:1",
			"2. Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (toh)", () => {
		assert.equal(p.parse("Esiteri (LXX) 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (toh)", () => {
		const samples = [
			"Esiteri (LXX) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth,GkEsth (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth,GkEsth (toh)", () => {
		assert.equal(p.parse("Esiteri 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth,GkEsth (toh)", () => {
		const samples = [
			"Esiteri 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (toh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (toh)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johane - 3 Johane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johane – 3 Johane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johane — 3 Johane").osis(), "1John.1-3John.1");
	});
});
