import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kri.js";

describe("Localized book Gen (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kri)", () => {
		assert.equal(p.parse("Jɛnɛsis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Jɛn 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kri)", () => {
		const samples = [
			"Jɛnɛsis 1:1",
			"Jɛn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (kri)", () => {
		assert.equal(p.parse("Ɛksodɔs 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ɛks 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (kri)", () => {
		const samples = [
			"Ɛksodɔs 1:1",
			"Ɛks 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (kri)", () => {
		assert.equal(p.parse("Lɛvitikɔs 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lɛv 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (kri)", () => {
		const samples = [
			"Lɛvitikɔs 1:1",
			"Lɛv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (kri)", () => {
		assert.equal(p.parse("Di Nɔmba Dɛm 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nɔm 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (kri)", () => {
		const samples = [
			"Di Nɔmba Dɛm 1:1",
			"Nɔm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (kri)", () => {
		assert.equal(p.parse("Lamɛnteshɔn 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (kri)", () => {
		const samples = [
			"Lamɛnteshɔn 1:1",
			"Lam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kri)", () => {
		assert.equal(p.parse("Rɛvɛleshɔn 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rɛv 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kri)", () => {
		const samples = [
			"Rɛvɛleshɔn 1:1",
			"Rɛv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (kri)", () => {
		assert.equal(p.parse("Ditarɔnɔmi 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dit 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (kri)", () => {
		const samples = [
			"Ditarɔnɔmi 1:1",
			"Dit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (kri)", () => {
		assert.equal(p.parse("Jɔshwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jɔs 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (kri)", () => {
		const samples = [
			"Jɔshwa 1:1",
			"Jɔs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (kri)", () => {
		assert.equal(p.parse("Di Jɔj Dɛm 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Jɔj 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (kri)", () => {
		const samples = [
			"Di Jɔj Dɛm 1:1",
			"Jɔj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (kri)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (kri)", () => {
		const samples = [
			"Ruth 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (kri)", () => {
		assert.equal(p.parse("Ayzaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ayz 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (kri)", () => {
		const samples = [
			"Ayzaya 1:1",
			"Ayz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (kri)", () => {
		assert.equal(p.parse("1 Samiɛl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sa 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samiɛl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sa 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Fɔs Samiɛl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Fɔs Sa 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Fɔs. Samiɛl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Fɔs. Sa 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (kri)", () => {
		const samples = [
			"1 Samiɛl 1:1",
			"1 Sa 1:1",
			"1. Samiɛl 1:1",
			"1. Sa 1:1",
			"Fɔs Samiɛl 1:1",
			"Fɔs Sa 1:1",
			"Fɔs. Samiɛl 1:1",
			"Fɔs. Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (kri)", () => {
		assert.equal(p.parse("2 Samiɛl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sa 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samiɛl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sa 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Sɛkɛn Samiɛl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Sɛkɛn Sa 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Sɛkɛn. Samiɛl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Sɛkɛn. Sa 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (kri)", () => {
		const samples = [
			"2 Samiɛl 1:1",
			"2 Sa 1:1",
			"2. Samiɛl 1:1",
			"2. Sa 1:1",
			"Sɛkɛn Samiɛl 1:1",
			"Sɛkɛn Sa 1:1",
			"Sɛkɛn. Samiɛl 1:1",
			"Sɛkɛn. Sa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (kri)", () => {
		assert.equal(p.parse("1 Kiŋ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kiŋ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Fɔs Kiŋ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Fɔs. Kiŋ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (kri)", () => {
		const samples = [
			"1 Kiŋ 1:1",
			"1. Kiŋ 1:1",
			"Fɔs Kiŋ 1:1",
			"Fɔs. Kiŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (kri)", () => {
		assert.equal(p.parse("2 Kiŋ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kiŋ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Sɛkɛn Kiŋ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Sɛkɛn. Kiŋ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (kri)", () => {
		const samples = [
			"2 Kiŋ 1:1",
			"2. Kiŋ 1:1",
			"Sɛkɛn Kiŋ 1:1",
			"Sɛkɛn. Kiŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (kri)", () => {
		assert.equal(p.parse("1 Kronikuls 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kro 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kronikuls 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kro 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Fɔs Kronikuls 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Fɔs Kro 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Fɔs. Kronikuls 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Fɔs. Kro 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (kri)", () => {
		const samples = [
			"1 Kronikuls 1:1",
			"1 Kro 1:1",
			"1. Kronikuls 1:1",
			"1. Kro 1:1",
			"Fɔs Kronikuls 1:1",
			"Fɔs Kro 1:1",
			"Fɔs. Kronikuls 1:1",
			"Fɔs. Kro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (kri)", () => {
		assert.equal(p.parse("2 Kronikuls 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kro 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kronikuls 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kro 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Sɛkɛn Kronikuls 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Sɛkɛn Kro 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Sɛkɛn. Kronikuls 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Sɛkɛn. Kro 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (kri)", () => {
		const samples = [
			"2 Kronikuls 1:1",
			"2 Kro 1:1",
			"2. Kronikuls 1:1",
			"2. Kro 1:1",
			"Sɛkɛn Kronikuls 1:1",
			"Sɛkɛn Kro 1:1",
			"Sɛkɛn. Kronikuls 1:1",
			"Sɛkɛn. Kro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (kri)", () => {
		assert.equal(p.parse("Ɛzra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ɛzr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (kri)", () => {
		const samples = [
			"Ɛzra 1:1",
			"Ɛzr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (kri)", () => {
		assert.equal(p.parse("Nɛimaya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nɛi 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (kri)", () => {
		const samples = [
			"Nɛimaya 1:1",
			"Nɛi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (kri)", () => {
		assert.equal(p.parse("Ɛsta 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ɛst 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (kri)", () => {
		const samples = [
			"Ɛsta 1:1",
			"Ɛst 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (kri)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (kri)", () => {
		const samples = [
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (kri)", () => {
		assert.equal(p.parse("Di Sam Dɛm 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sam 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (kri)", () => {
		const samples = [
			"Di Sam Dɛm 1:1",
			"Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (kri)", () => {
		assert.equal(p.parse("Prɔvabs 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prɔ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (kri)", () => {
		const samples = [
			"Prɔvabs 1:1",
			"Prɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (kri)", () => {
		assert.equal(p.parse("Ɛkliziastis 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ɛkl 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (kri)", () => {
		const samples = [
			"Ɛkliziastis 1:1",
			"Ɛkl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (kri)", () => {
		assert.equal(p.parse("Sɔlɔmɔn In Siŋ Dɛm 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Siŋ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (kri)", () => {
		const samples = [
			"Sɔlɔmɔn In Siŋ Dɛm 1:1",
			"Siŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (kri)", () => {
		assert.equal(p.parse("Jɛrimaya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jɛr 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (kri)", () => {
		const samples = [
			"Jɛrimaya 1:1",
			"Jɛr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (kri)", () => {
		assert.equal(p.parse("Izikɛl 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Izi 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (kri)", () => {
		const samples = [
			"Izikɛl 1:1",
			"Izi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (kri)", () => {
		assert.equal(p.parse("Daniɛl 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (kri)", () => {
		const samples = [
			"Daniɛl 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (kri)", () => {
		assert.equal(p.parse("Ozie 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ozi 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (kri)", () => {
		const samples = [
			"Ozie 1:1",
			"Ozi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (kri)", () => {
		assert.equal(p.parse("Joɛl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (kri)", () => {
		const samples = [
			"Joɛl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (kri)", () => {
		assert.equal(p.parse("Emɔs 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (kri)", () => {
		const samples = [
			"Emɔs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (kri)", () => {
		assert.equal(p.parse("Obadaya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (kri)", () => {
		const samples = [
			"Obadaya 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (kri)", () => {
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (kri)", () => {
		const samples = [
			"Jona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (kri)", () => {
		assert.equal(p.parse("Mayka 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mayk 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (kri)", () => {
		const samples = [
			"Mayka 1:1",
			"Mayk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (kri)", () => {
		assert.equal(p.parse("Neum 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (kri)", () => {
		const samples = [
			"Neum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (kri)", () => {
		assert.equal(p.parse("Abakɔk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Abak 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (kri)", () => {
		const samples = [
			"Abakɔk 1:1",
			"Abak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (kri)", () => {
		assert.equal(p.parse("Zɛfinaya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zɛf 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (kri)", () => {
		const samples = [
			"Zɛfinaya 1:1",
			"Zɛf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (kri)", () => {
		assert.equal(p.parse("Egay 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Eg 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (kri)", () => {
		const samples = [
			"Egay 1:1",
			"Eg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (kri)", () => {
		assert.equal(p.parse("Zɛkaraya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zɛk 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (kri)", () => {
		const samples = [
			"Zɛkaraya 1:1",
			"Zɛk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (kri)", () => {
		assert.equal(p.parse("Malakay 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (kri)", () => {
		const samples = [
			"Malakay 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kri)", () => {
		assert.equal(p.parse("Matyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kri)", () => {
		const samples = [
			"Matyu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kri)", () => {
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kri)", () => {
		const samples = [
			"Mak 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kri)", () => {
		assert.equal(p.parse("Lyuk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lek 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kri)", () => {
		const samples = [
			"Lyuk 1:1",
			"Lek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kri)", () => {
		assert.equal(p.parse("Jɔn In Fɔs Lɛta 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Fɔs Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Fɔs. Jn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kri)", () => {
		const samples = [
			"Jɔn In Fɔs Lɛta 1:1",
			"1 Jn 1:1",
			"1. Jn 1:1",
			"Fɔs Jn 1:1",
			"Fɔs. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kri)", () => {
		assert.equal(p.parse("Jɔn In Sɛkɛn Lɛta 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Sɛkɛn Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Sɛkɛn. Jn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kri)", () => {
		const samples = [
			"Jɔn In Sɛkɛn Lɛta 1:1",
			"2 Jn 1:1",
			"2. Jn 1:1",
			"Sɛkɛn Jn 1:1",
			"Sɛkɛn. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kri)", () => {
		assert.equal(p.parse("Jɔn In Tɔd Lɛta 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kri)", () => {
		const samples = [
			"Jɔn In Tɔd Lɛta 1:1",
			"3 Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kri)", () => {
		assert.equal(p.parse("Jɔn 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kri)", () => {
		const samples = [
			"Jɔn 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kri)", () => {
		assert.equal(p.parse("Apɔsul Dɛn Wok 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Akt 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kri)", () => {
		const samples = [
			"Apɔsul Dɛn Wok 1:1",
			"Akt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kri)", () => {
		assert.equal(p.parse("Lɛta Fɔ Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kri)", () => {
		const samples = [
			"Lɛta Fɔ Rom 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kri)", () => {
		assert.equal(p.parse("1 Kɔrint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kɔt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔrint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Fɔs Kɔrint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Fɔs Kɔt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Fɔs. Kɔrint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Fɔs. Kɔt 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kri)", () => {
		const samples = [
			"1 Kɔrint 1:1",
			"1 Kɔt 1:1",
			"1. Kɔrint 1:1",
			"1. Kɔt 1:1",
			"Fɔs Kɔrint 1:1",
			"Fɔs Kɔt 1:1",
			"Fɔs. Kɔrint 1:1",
			"Fɔs. Kɔt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kri)", () => {
		assert.equal(p.parse("2 Kɔrint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kɔt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔrint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Sɛkɛn Kɔrint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Sɛkɛn Kɔt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Sɛkɛn. Kɔrint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Sɛkɛn. Kɔt 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kri)", () => {
		const samples = [
			"2 Kɔrint 1:1",
			"2 Kɔt 1:1",
			"2. Kɔrint 1:1",
			"2. Kɔt 1:1",
			"Sɛkɛn Kɔrint 1:1",
			"Sɛkɛn Kɔt 1:1",
			"Sɛkɛn. Kɔrint 1:1",
			"Sɛkɛn. Kɔt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kri)", () => {
		assert.equal(p.parse("Lɛta Fɔ Kɔlɔse 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kɔl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kri)", () => {
		const samples = [
			"Lɛta Fɔ Kɔlɔse 1:1",
			"Kɔl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kri)", () => {
		assert.equal(p.parse("Lɛta Fɔ Galeshya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kri)", () => {
		const samples = [
			"Lɛta Fɔ Galeshya 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kri)", () => {
		assert.equal(p.parse("Lɛta Fɔ Ɛfisɔs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛfi 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kri)", () => {
		const samples = [
			"Lɛta Fɔ Ɛfisɔs 1:1",
			"Ɛfi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kri)", () => {
		assert.equal(p.parse("Lɛta Fɔ Filipay 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kri)", () => {
		const samples = [
			"Lɛta Fɔ Filipay 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kri)", () => {
		assert.equal(p.parse("1 Lɛta Fɔ Tɛsalonayka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tɛs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Lɛta Fɔ Tɛsalonayka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Fɔs Lɛta Fɔ Tɛsalonayka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Fɔs Tɛs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Fɔs. Lɛta Fɔ Tɛsalonayka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Fɔs. Tɛs 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kri)", () => {
		const samples = [
			"1 Lɛta Fɔ Tɛsalonayka 1:1",
			"1 Tɛs 1:1",
			"1. Lɛta Fɔ Tɛsalonayka 1:1",
			"1. Tɛs 1:1",
			"Fɔs Lɛta Fɔ Tɛsalonayka 1:1",
			"Fɔs Tɛs 1:1",
			"Fɔs. Lɛta Fɔ Tɛsalonayka 1:1",
			"Fɔs. Tɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kri)", () => {
		assert.equal(p.parse("2 Lɛta Fɔ Tɛsalonayka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tɛs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Lɛta Fɔ Tɛsalonayka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Sɛkɛn Lɛta Fɔ Tɛsalonayka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Sɛkɛn Tɛs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Sɛkɛn. Lɛta Fɔ Tɛsalonayka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Sɛkɛn. Tɛs 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kri)", () => {
		const samples = [
			"2 Lɛta Fɔ Tɛsalonayka 1:1",
			"2 Tɛs 1:1",
			"2. Lɛta Fɔ Tɛsalonayka 1:1",
			"2. Tɛs 1:1",
			"Sɛkɛn Lɛta Fɔ Tɛsalonayka 1:1",
			"Sɛkɛn Tɛs 1:1",
			"Sɛkɛn. Lɛta Fɔ Tɛsalonayka 1:1",
			"Sɛkɛn. Tɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kri)", () => {
		assert.equal(p.parse("1 Lɛta To Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Lɛta To Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Fɔs Lɛta To Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Fɔs Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Fɔs. Lɛta To Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Fɔs. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kri)", () => {
		const samples = [
			"1 Lɛta To Timoti 1:1",
			"1 Tim 1:1",
			"1. Lɛta To Timoti 1:1",
			"1. Tim 1:1",
			"Fɔs Lɛta To Timoti 1:1",
			"Fɔs Tim 1:1",
			"Fɔs. Lɛta To Timoti 1:1",
			"Fɔs. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kri)", () => {
		assert.equal(p.parse("2 Lɛta To Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Lɛta To Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Sɛkɛn Lɛta To Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Sɛkɛn Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Sɛkɛn. Lɛta To Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Sɛkɛn. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kri)", () => {
		const samples = [
			"2 Lɛta To Timoti 1:1",
			"2 Tim 1:1",
			"2. Lɛta To Timoti 1:1",
			"2. Tim 1:1",
			"Sɛkɛn Lɛta To Timoti 1:1",
			"Sɛkɛn Tim 1:1",
			"Sɛkɛn. Lɛta To Timoti 1:1",
			"Sɛkɛn. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kri)", () => {
		assert.equal(p.parse("Taytɔs 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tay 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kri)", () => {
		const samples = [
			"Taytɔs 1:1",
			"Tay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kri)", () => {
		assert.equal(p.parse("Faylimɔn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fay 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kri)", () => {
		const samples = [
			"Faylimɔn 1:1",
			"Fay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kri)", () => {
		assert.equal(p.parse("Di Ibru Pipul Dɛn 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibru 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kri)", () => {
		const samples = [
			"Di Ibru Pipul Dɛn 1:1",
			"Ibru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kri)", () => {
		assert.equal(p.parse("Jems 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jem 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kri)", () => {
		const samples = [
			"Jems 1:1",
			"Jem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kri)", () => {
		assert.equal(p.parse("Pita In Fɔs Lɛta 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pt 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kri)", () => {
		const samples = [
			"Pita In Fɔs Lɛta 1:1",
			"1Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kri)", () => {
		assert.equal(p.parse("2 Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Sɛkɛn Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Sɛkɛn. Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pita In Sɛkɛn Lɛta 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kri)", () => {
		const samples = [
			"2 Pt 1:1",
			"2. Pt 1:1",
			"Sɛkɛn Pt 1:1",
			"Sɛkɛn. Pt 1:1",
			"Pita In Sɛkɛn Lɛta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kri)", () => {
		assert.equal(p.parse("Jud In Lɛta 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kri)", () => {
		const samples = [
			"Jud In Lɛta 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kri)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kri)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Jɔn In Fɔs Lɛta - Jɔn In Tɔd Lɛta").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Jɔn In Fɔs Lɛta – Jɔn In Tɔd Lɛta").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Jɔn In Fɔs Lɛta — Jɔn In Tɔd Lɛta").osis(), "1John.1-3John.1");
	});
});
