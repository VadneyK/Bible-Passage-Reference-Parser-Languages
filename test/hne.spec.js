import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/hne.js";

describe("Localized book Gen (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (hne)", () => {
		assert.equal(p.parse("उतपत्ती 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("उत 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (hne)", () => {
		const samples = [
			"उतपत्ती 1:1",
			"उत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (hne)", () => {
		assert.equal(p.parse("निरगमन 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("निर 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (hne)", () => {
		const samples = [
			"निरगमन 1:1",
			"निर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (hne)", () => {
		assert.equal(p.parse("लैव्य-ब्यवस्था 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("लैव्य 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (hne)", () => {
		const samples = [
			"लैव्य-ब्यवस्था 1:1",
			"लैव्य 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (hne)", () => {
		assert.equal(p.parse("गनती 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("गन 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (hne)", () => {
		const samples = [
			"गनती 1:1",
			"गन 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (hne)", () => {
		assert.equal(p.parse("बिलापगीत 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("बिला 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (hne)", () => {
		const samples = [
			"बिलापगीत 1:1",
			"बिला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (hne)", () => {
		assert.equal(p.parse("दरसन 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("दर 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (hne)", () => {
		const samples = [
			"दरसन 1:1",
			"दर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (hne)", () => {
		assert.equal(p.parse("ब्यवस्था 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ब्यव 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (hne)", () => {
		const samples = [
			"ब्यवस्था 1:1",
			"ब्यव 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (hne)", () => {
		assert.equal(p.parse("यहोसू 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("यहो 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (hne)", () => {
		const samples = [
			"यहोसू 1:1",
			"यहो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (hne)", () => {
		assert.equal(p.parse("नियायीमन 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("निया 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (hne)", () => {
		const samples = [
			"नियायीमन 1:1",
			"निया 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (hne)", () => {
		assert.equal(p.parse("रूत 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (hne)", () => {
		const samples = [
			"रूत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (hne)", () => {
		assert.equal(p.parse("यसायाह 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("यसा 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (hne)", () => {
		const samples = [
			"यसायाह 1:1",
			"यसा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (hne)", () => {
		assert.equal(p.parse("1 समूएल 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 समू 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. समूएल 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. समू 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (hne)", () => {
		const samples = [
			"1 समूएल 1:1",
			"1 समू 1:1",
			"1. समूएल 1:1",
			"1. समू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (hne)", () => {
		assert.equal(p.parse("2 समूएल 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 समू 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. समूएल 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. समू 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (hne)", () => {
		const samples = [
			"2 समूएल 1:1",
			"2 समू 1:1",
			"2. समूएल 1:1",
			"2. समू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (hne)", () => {
		assert.equal(p.parse("1 राजा 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. राजा 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (hne)", () => {
		const samples = [
			"1 राजा 1:1",
			"1. राजा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (hne)", () => {
		assert.equal(p.parse("2 राजा 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. राजा 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (hne)", () => {
		const samples = [
			"2 राजा 1:1",
			"2. राजा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (hne)", () => {
		assert.equal(p.parse("1 इतिहास 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 इति 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. इतिहास 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. इति 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (hne)", () => {
		const samples = [
			"1 इतिहास 1:1",
			"1 इति 1:1",
			"1. इतिहास 1:1",
			"1. इति 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (hne)", () => {
		assert.equal(p.parse("2 इतिहास 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 इति 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. इतिहास 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. इति 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (hne)", () => {
		const samples = [
			"2 इतिहास 1:1",
			"2 इति 1:1",
			"2. इतिहास 1:1",
			"2. इति 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (hne)", () => {
		assert.equal(p.parse("एजरा 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("एज 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (hne)", () => {
		const samples = [
			"एजरा 1:1",
			"एज 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (hne)", () => {
		assert.equal(p.parse("नहेमियाह 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("नहे 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (hne)", () => {
		const samples = [
			"नहेमियाह 1:1",
			"नहे 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (hne)", () => {
		assert.equal(p.parse("एस्तर 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("एस्त 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (hne)", () => {
		const samples = [
			"एस्तर 1:1",
			"एस्त 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (hne)", () => {
		assert.equal(p.parse("अयूब 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("अयू 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (hne)", () => {
		const samples = [
			"अयूब 1:1",
			"अयू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (hne)", () => {
		assert.equal(p.parse("भजन-संहिता 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("भजन 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (hne)", () => {
		const samples = [
			"भजन-संहिता 1:1",
			"भजन 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (hne)", () => {
		assert.equal(p.parse("नीतिबचन 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("नीति 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (hne)", () => {
		const samples = [
			"नीतिबचन 1:1",
			"नीति 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (hne)", () => {
		assert.equal(p.parse("सभोपदेसक 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("सभो 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (hne)", () => {
		const samples = [
			"सभोपदेसक 1:1",
			"सभो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (hne)", () => {
		assert.equal(p.parse("उत्तम गीत 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("उत्तम 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (hne)", () => {
		const samples = [
			"उत्तम गीत 1:1",
			"उत्तम 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (hne)", () => {
		assert.equal(p.parse("यरमियाह 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("यर 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (hne)", () => {
		const samples = [
			"यरमियाह 1:1",
			"यर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (hne)", () => {
		assert.equal(p.parse("यहेजकेल 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("यहे 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (hne)", () => {
		const samples = [
			"यहेजकेल 1:1",
			"यहे 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (hne)", () => {
		assert.equal(p.parse("दानिएल 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("दानि 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (hne)", () => {
		const samples = [
			"दानिएल 1:1",
			"दानि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (hne)", () => {
		assert.equal(p.parse("होसे 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (hne)", () => {
		const samples = [
			"होसे 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (hne)", () => {
		assert.equal(p.parse("योएल 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("योए 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (hne)", () => {
		const samples = [
			"योएल 1:1",
			"योए 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (hne)", () => {
		assert.equal(p.parse("आमोस 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("आमो 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (hne)", () => {
		const samples = [
			"आमोस 1:1",
			"आमो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (hne)", () => {
		assert.equal(p.parse("ओबदयाह 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ओब 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (hne)", () => {
		const samples = [
			"ओबदयाह 1:1",
			"ओब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (hne)", () => {
		assert.equal(p.parse("योना 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (hne)", () => {
		const samples = [
			"योना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (hne)", () => {
		assert.equal(p.parse("मीका 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (hne)", () => {
		const samples = [
			"मीका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (hne)", () => {
		assert.equal(p.parse("नहूम 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("नहू 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (hne)", () => {
		const samples = [
			"नहूम 1:1",
			"नहू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (hne)", () => {
		assert.equal(p.parse("हबक्कूक 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("हब 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (hne)", () => {
		const samples = [
			"हबक्कूक 1:1",
			"हब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (hne)", () => {
		assert.equal(p.parse("सपनयाह 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("सप 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (hne)", () => {
		const samples = [
			"सपनयाह 1:1",
			"सप 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (hne)", () => {
		assert.equal(p.parse("हाग्गै 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (hne)", () => {
		const samples = [
			"हाग्गै 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (hne)", () => {
		assert.equal(p.parse("जकरयाह 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("जकर 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (hne)", () => {
		const samples = [
			"जकरयाह 1:1",
			"जकर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (hne)", () => {
		assert.equal(p.parse("मलाकी 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("मला 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (hne)", () => {
		const samples = [
			"मलाकी 1:1",
			"मला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (hne)", () => {
		assert.equal(p.parse("मत्ती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (hne)", () => {
		const samples = [
			"मत्ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (hne)", () => {
		assert.equal(p.parse("मरकुस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (hne)", () => {
		const samples = [
			"मरकुस 1:1",
			"मर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (hne)", () => {
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (hne)", () => {
		const samples = [
			"लूका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (hne)", () => {
		assert.equal(p.parse("1यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 यूह 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यूहन्ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. यूह 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (hne)", () => {
		const samples = [
			"1यूहन्ना 1:1",
			"1 यूहन्ना 1:1",
			"1 यूह 1:1",
			"1. यूहन्ना 1:1",
			"1. यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (hne)", () => {
		assert.equal(p.parse("2यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 यूह 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यूहन्ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. यूह 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (hne)", () => {
		const samples = [
			"2यूहन्ना 1:1",
			"2 यूहन्ना 1:1",
			"2 यूह 1:1",
			"2. यूहन्ना 1:1",
			"2. यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (hne)", () => {
		assert.equal(p.parse("3 यूहन्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3यूहन्ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 यूह 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (hne)", () => {
		const samples = [
			"3 यूहन्ना 1:1",
			"3यूहन्ना 1:1",
			"3 यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (hne)", () => {
		assert.equal(p.parse("यूहन्ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("यूह 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (hne)", () => {
		const samples = [
			"यूहन्ना 1:1",
			"यूह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (hne)", () => {
		assert.equal(p.parse("प्रेरितमन के काम 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेरितमन 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेरि 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (hne)", () => {
		const samples = [
			"प्रेरितमन के काम 1:1",
			"प्रेरितमन 1:1",
			"प्रेरि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (hne)", () => {
		assert.equal(p.parse("रोमीमन 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोमी 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (hne)", () => {
		const samples = [
			"रोमीमन 1:1",
			"रोमी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (hne)", () => {
		assert.equal(p.parse("1 कुरिन्‍थुस 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरिन्थुस 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरिन्थ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 कुरि 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरिन्‍थुस 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरिन्थुस 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरिन्थ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. कुरि 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (hne)", () => {
		const samples = [
			"1 कुरिन्‍थुस 1:1",
			"1 कुरिन्थुस 1:1",
			"1 कुरिन्थ 1:1",
			"1 कुरि 1:1",
			"1. कुरिन्‍थुस 1:1",
			"1. कुरिन्थुस 1:1",
			"1. कुरिन्थ 1:1",
			"1. कुरि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (hne)", () => {
		assert.equal(p.parse("2 कुरिन्‍थुस 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरिन्थुस 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरिन्थ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 कुरि 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरिन्‍थुस 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरिन्थुस 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरिन्थ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. कुरि 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (hne)", () => {
		const samples = [
			"2 कुरिन्‍थुस 1:1",
			"2 कुरिन्थुस 1:1",
			"2 कुरिन्थ 1:1",
			"2 कुरि 1:1",
			"2. कुरिन्‍थुस 1:1",
			"2. कुरिन्थुस 1:1",
			"2. कुरिन्थ 1:1",
			"2. कुरि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (hne)", () => {
		assert.equal(p.parse("कुलुस्सी 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कुलु 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (hne)", () => {
		const samples = [
			"कुलुस्सी 1:1",
			"कुलु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (hne)", () => {
		assert.equal(p.parse("गलातिया 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गलाति 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गला 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (hne)", () => {
		const samples = [
			"गलातिया 1:1",
			"गलाति 1:1",
			"गला 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (hne)", () => {
		assert.equal(p.parse("इफिसुस 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफि 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (hne)", () => {
		const samples = [
			"इफिसुस 1:1",
			"इफि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (hne)", () => {
		assert.equal(p.parse("फिलिप्‍पी 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलिप्पी 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (hne)", () => {
		const samples = [
			"फिलिप्‍पी 1:1",
			"फिलिप्पी 1:1",
			"फिलि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (hne)", () => {
		assert.equal(p.parse("1 थिस्‍सलुनीके 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थिस्सलुनीके 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 थिस्स 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्‍सलुनीके 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्सलुनीके 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थिस्स 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1थिस्‍सलुनीके 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (hne)", () => {
		const samples = [
			"1 थिस्‍सलुनीके 1:1",
			"1 थिस्सलुनीके 1:1",
			"1 थिस्स 1:1",
			"1. थिस्‍सलुनीके 1:1",
			"1. थिस्सलुनीके 1:1",
			"1. थिस्स 1:1",
			"1थिस्‍सलुनीके 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (hne)", () => {
		assert.equal(p.parse("2 थिस्‍सलुनीके 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थिस्सलुनीके 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 थिस्स 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्‍सलुनीके 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्सलुनीके 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थिस्स 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2थिस्‍सलुनीके 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (hne)", () => {
		const samples = [
			"2 थिस्‍सलुनीके 1:1",
			"2 थिस्सलुनीके 1:1",
			"2 थिस्स 1:1",
			"2. थिस्‍सलुनीके 1:1",
			"2. थिस्सलुनीके 1:1",
			"2. थिस्स 1:1",
			"2थिस्‍सलुनीके 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (hne)", () => {
		assert.equal(p.parse("1 तीमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 तीमु 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तीमुथियुस 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. तीमु 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1तीमुथियुस 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (hne)", () => {
		const samples = [
			"1 तीमुथियुस 1:1",
			"1 तीमु 1:1",
			"1. तीमुथियुस 1:1",
			"1. तीमु 1:1",
			"1तीमुथियुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (hne)", () => {
		assert.equal(p.parse("2 तीमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 तीमु 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तीमुथियुस 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तीमु 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2तीमुथियुस 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (hne)", () => {
		const samples = [
			"2 तीमुथियुस 1:1",
			"2 तीमु 1:1",
			"2. तीमुथियुस 1:1",
			"2. तीमु 1:1",
			"2तीमुथियुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (hne)", () => {
		assert.equal(p.parse("तीतुस 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीतु 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (hne)", () => {
		const samples = [
			"तीतुस 1:1",
			"तीतु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (hne)", () => {
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिले 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (hne)", () => {
		const samples = [
			"फिलेमोन 1:1",
			"फिले 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (hne)", () => {
		assert.equal(p.parse("इबरानीमन 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इबरीमन 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इब 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (hne)", () => {
		const samples = [
			"इबरानीमन 1:1",
			"इबरीमन 1:1",
			"इब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (hne)", () => {
		assert.equal(p.parse("याकूब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकू 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (hne)", () => {
		const samples = [
			"याकूब 1:1",
			"याकू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (hne)", () => {
		assert.equal(p.parse("1 पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 पत 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पतरस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. पत 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1पतरस 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (hne)", () => {
		const samples = [
			"1 पतरस 1:1",
			"1 पत 1:1",
			"1. पतरस 1:1",
			"1. पत 1:1",
			"1पतरस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (hne)", () => {
		assert.equal(p.parse("2 पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पत 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पतरस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पत 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2पतरस 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (hne)", () => {
		const samples = [
			"2 पतरस 1:1",
			"2 पत 1:1",
			"2. पतरस 1:1",
			"2. पत 1:1",
			"2पतरस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (hne)", () => {
		assert.equal(p.parse("यहूदा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहू 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (hne)", () => {
		const samples = [
			"यहूदा 1:1",
			"यहू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (hne)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (hne)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1यूहन्ना - 3 यूहन्ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1यूहन्ना – 3 यूहन्ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1यूहन्ना — 3 यूहन्ना").osis(), "1John.1-3John.1");
	});
});
