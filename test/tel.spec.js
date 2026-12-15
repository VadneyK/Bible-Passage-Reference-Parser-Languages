import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tel.js";

describe("Localized book Gen (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (tel)", () => {
		assert.equal(p.parse("ఆదికాండము 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ఆది. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ఆది 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (tel)", () => {
		const samples = [
			"ఆదికాండము 1:1",
			"ఆది. 1:1",
			"ఆది 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (tel)", () => {
		assert.equal(p.parse("నిర్గమకాండము 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("నిర్గమ. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("నిర్గమ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("నిర్గ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (tel)", () => {
		const samples = [
			"నిర్గమకాండము 1:1",
			"నిర్గమ. 1:1",
			"నిర్గమ 1:1",
			"నిర్గ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (tel)", () => {
		assert.equal(p.parse("లేవీయకాండము 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("లేవీ. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("లేవీయ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("లేవీ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (tel)", () => {
		const samples = [
			"లేవీయకాండము 1:1",
			"లేవీ. 1:1",
			"లేవీయ 1:1",
			"లేవీ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (tel)", () => {
		assert.equal(p.parse("సంఖ్యాకాండము 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("సంఖ్యా. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("సంఖ్యా 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (tel)", () => {
		const samples = [
			"సంఖ్యాకాండము 1:1",
			"సంఖ్యా. 1:1",
			"సంఖ్యా 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (tel)", () => {
		assert.equal(p.parse("విలాప వాక్యములు 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("విలాపవాక్యములు 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("విలాప 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (tel)", () => {
		const samples = [
			"విలాప వాక్యములు 1:1",
			"విలాపవాక్యములు 1:1",
			"విలాప 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tel)", () => {
		assert.equal(p.parse("ప్రకటన గ్రంథము 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ప్రకటన గ్రంథం 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ప్రకటన 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ప్రక 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tel)", () => {
		const samples = [
			"ప్రకటన గ్రంథము 1:1",
			"ప్రకటన గ్రంథం 1:1",
			"ప్రకటన 1:1",
			"ప్రక 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (tel)", () => {
		assert.equal(p.parse("ద్వితీయోపదేశకాండము 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ద్వితీయో 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ద్వితీ. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ద్వితీ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (tel)", () => {
		const samples = [
			"ద్వితీయోపదేశకాండము 1:1",
			"ద్వితీయో 1:1",
			"ద్వితీ. 1:1",
			"ద్వితీ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (tel)", () => {
		assert.equal(p.parse("యెహోషువ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("యెహో 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (tel)", () => {
		const samples = [
			"యెహోషువ 1:1",
			"యెహో 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (tel)", () => {
		assert.equal(p.parse("న్యాయాధిపతులు 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("న్యాయాధి. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("న్యాయాధి 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("న్యాయా 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (tel)", () => {
		const samples = [
			"న్యాయాధిపతులు 1:1",
			"న్యాయాధి. 1:1",
			"న్యాయాధి 1:1",
			"న్యాయా 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (tel)", () => {
		assert.equal(p.parse("రూతు 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (tel)", () => {
		const samples = [
			"రూతు 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (tel)", () => {
		assert.equal(p.parse("యెషయా 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("యెష 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (tel)", () => {
		const samples = [
			"యెషయా 1:1",
			"యెష 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (tel)", () => {
		assert.equal(p.parse("1 సమూయేలు 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 సమూ. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 సమూ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. సమూయేలు 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. సమూ. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. సమూ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1సమూ 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (tel)", () => {
		const samples = [
			"1 సమూయేలు 1:1",
			"1 సమూ. 1:1",
			"1 సమూ 1:1",
			"1. సమూయేలు 1:1",
			"1. సమూ. 1:1",
			"1. సమూ 1:1",
			"1సమూ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (tel)", () => {
		assert.equal(p.parse("2 సమూయేలు 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 సమూ. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 సమూ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. సమూయేలు 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. సమూ. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. సమూ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2సమూ 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (tel)", () => {
		const samples = [
			"2 సమూయేలు 1:1",
			"2 సమూ. 1:1",
			"2 సమూ 1:1",
			"2. సమూయేలు 1:1",
			"2. సమూ. 1:1",
			"2. సమూ 1:1",
			"2సమూ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (tel)", () => {
		assert.equal(p.parse("1 రాజులు 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. రాజులు 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1రాజులు 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (tel)", () => {
		const samples = [
			"1 రాజులు 1:1",
			"1. రాజులు 1:1",
			"1రాజులు 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (tel)", () => {
		assert.equal(p.parse("2 రాజులు 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. రాజులు 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2రాజులు 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (tel)", () => {
		const samples = [
			"2 రాజులు 1:1",
			"2. రాజులు 1:1",
			"2రాజులు 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (tel)", () => {
		assert.equal(p.parse("1 దినవృత్తాంతములు 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 దినవృ. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 దిన 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. దినవృత్తాంతములు 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. దినవృ. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. దిన 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1దిన 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (tel)", () => {
		const samples = [
			"1 దినవృత్తాంతములు 1:1",
			"1 దినవృ. 1:1",
			"1 దిన 1:1",
			"1. దినవృత్తాంతములు 1:1",
			"1. దినవృ. 1:1",
			"1. దిన 1:1",
			"1దిన 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (tel)", () => {
		assert.equal(p.parse("2 దినవృత్తాంతములు 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 దినవృ. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 దిన 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. దినవృత్తాంతములు 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. దినవృ. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. దిన 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2దిన 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (tel)", () => {
		const samples = [
			"2 దినవృత్తాంతములు 1:1",
			"2 దినవృ. 1:1",
			"2 దిన 1:1",
			"2. దినవృత్తాంతములు 1:1",
			"2. దినవృ. 1:1",
			"2. దిన 1:1",
			"2దిన 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (tel)", () => {
		assert.equal(p.parse("ఎజ్రా 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (tel)", () => {
		const samples = [
			"ఎజ్రా 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (tel)", () => {
		assert.equal(p.parse("నెహెమ్యా 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("నెహె 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (tel)", () => {
		const samples = [
			"నెహెమ్యా 1:1",
			"నెహె 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (tel)", () => {
		assert.equal(p.parse("ఎస్తేరు 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ఎస్తే 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (tel)", () => {
		const samples = [
			"ఎస్తేరు 1:1",
			"ఎస్తే 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (tel)", () => {
		assert.equal(p.parse("యోబు 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (tel)", () => {
		const samples = [
			"యోబు 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (tel)", () => {
		assert.equal(p.parse("కీర్తనల గ్రంథము 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("కీర్తనలు 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("కీర్తన. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("కీర్తన 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("కీర్త 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (tel)", () => {
		const samples = [
			"కీర్తనల గ్రంథము 1:1",
			"కీర్తనలు 1:1",
			"కీర్తన. 1:1",
			"కీర్తన 1:1",
			"కీర్త 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (tel)", () => {
		assert.equal(p.parse("సామెతలు 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("సామె. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("సామెత 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("సామె 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (tel)", () => {
		const samples = [
			"సామెతలు 1:1",
			"సామె. 1:1",
			"సామెత 1:1",
			"సామె 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (tel)", () => {
		assert.equal(p.parse("ప్రసంగి 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ప్రస 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (tel)", () => {
		const samples = [
			"ప్రసంగి 1:1",
			"ప్రస 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (tel)", () => {
		assert.equal(p.parse("పరమ గీతము 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("పరమగీతము 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("పరమ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (tel)", () => {
		const samples = [
			"పరమ గీతము 1:1",
			"పరమగీతము 1:1",
			"పరమ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (tel)", () => {
		assert.equal(p.parse("యిర్మీయా 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("యిర్మీ. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("యిర్మీ 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (tel)", () => {
		const samples = [
			"యిర్మీయా 1:1",
			"యిర్మీ. 1:1",
			"యిర్మీ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (tel)", () => {
		assert.equal(p.parse("యెహెజ్కేలు 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("యెహెజ్కే. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("యెహె 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (tel)", () => {
		const samples = [
			"యెహెజ్కేలు 1:1",
			"యెహెజ్కే. 1:1",
			"యెహె 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (tel)", () => {
		assert.equal(p.parse("దానియేలు 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("దాని. 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("దాని 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (tel)", () => {
		const samples = [
			"దానియేలు 1:1",
			"దాని. 1:1",
			"దాని 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (tel)", () => {
		assert.equal(p.parse("హోషేయ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("హోషే 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (tel)", () => {
		const samples = [
			"హోషేయ 1:1",
			"హోషే 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (tel)", () => {
		assert.equal(p.parse("యోవేలు 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("యోవే 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (tel)", () => {
		const samples = [
			"యోవేలు 1:1",
			"యోవే 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (tel)", () => {
		assert.equal(p.parse("ఆమోసు 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ఆమో 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (tel)", () => {
		const samples = [
			"ఆమోసు 1:1",
			"ఆమో 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (tel)", () => {
		assert.equal(p.parse("ఓబద్యా 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (tel)", () => {
		const samples = [
			"ఓబద్యా 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (tel)", () => {
		assert.equal(p.parse("యోనా 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (tel)", () => {
		const samples = [
			"యోనా 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (tel)", () => {
		assert.equal(p.parse("మీకా 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (tel)", () => {
		const samples = [
			"మీకా 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (tel)", () => {
		assert.equal(p.parse("నహూము 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("నహూ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (tel)", () => {
		const samples = [
			"నహూము 1:1",
			"నహూ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (tel)", () => {
		assert.equal(p.parse("హబక్కూకు 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("హబ. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("హబ 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (tel)", () => {
		const samples = [
			"హబక్కూకు 1:1",
			"హబ. 1:1",
			"హబ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (tel)", () => {
		assert.equal(p.parse("జెఫన్యా 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("జెఫ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (tel)", () => {
		const samples = [
			"జెఫన్యా 1:1",
			"జెఫ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (tel)", () => {
		assert.equal(p.parse("హగ్గయి 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("హగ్గ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (tel)", () => {
		const samples = [
			"హగ్గయి 1:1",
			"హగ్గ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (tel)", () => {
		assert.equal(p.parse("జెకర్యా 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("జెక 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (tel)", () => {
		const samples = [
			"జెకర్యా 1:1",
			"జెక 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (tel)", () => {
		assert.equal(p.parse("మలాకీ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("మలా 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (tel)", () => {
		const samples = [
			"మలాకీ 1:1",
			"మలా 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tel)", () => {
		assert.equal(p.parse("మత్తయి సువార్త 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("మత్తయిత 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("మత్తయి 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tel)", () => {
		const samples = [
			"మత్తయి సువార్త 1:1",
			"మత్తయిత 1:1",
			"మత్తయి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tel)", () => {
		assert.equal(p.parse("మార్కు సువార్త 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("మార్కు 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tel)", () => {
		const samples = [
			"మార్కు సువార్త 1:1",
			"మార్కు 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tel)", () => {
		assert.equal(p.parse("లూకా సువార్త 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("లూకా 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tel)", () => {
		const samples = [
			"లూకా సువార్త 1:1",
			"లూకా 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tel)", () => {
		assert.equal(p.parse("యోహాను వ్రాసిన మొదటి లేఖ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1యోహా 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 యోహాను పత్రిక 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 యోహాను 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. యోహాను పత్రిక 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. యోహాను 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tel)", () => {
		const samples = [
			"యోహాను వ్రాసిన మొదటి లేఖ 1:1",
			"1యోహా 1:1",
			"1 యోహాను పత్రిక 1:1",
			"1 యోహాను 1:1",
			"1. యోహాను పత్రిక 1:1",
			"1. యోహాను 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tel)", () => {
		assert.equal(p.parse("యోహాను వ్రాసిన రెండవ లేఖ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2యోహా 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 యోహాను పత్రిక 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 యోహాను 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. యోహాను పత్రిక 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. యోహాను 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tel)", () => {
		const samples = [
			"యోహాను వ్రాసిన రెండవ లేఖ 1:1",
			"2యోహా 1:1",
			"2 యోహాను పత్రిక 1:1",
			"2 యోహాను 1:1",
			"2. యోహాను పత్రిక 1:1",
			"2. యోహాను 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tel)", () => {
		assert.equal(p.parse("యోహాను వ్రాసిన మూడవ లేఖ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 యోహాను పత్రిక 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 యోహాను 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3యోహా 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tel)", () => {
		const samples = [
			"యోహాను వ్రాసిన మూడవ లేఖ 1:1",
			"3 యోహాను పత్రిక 1:1",
			"3 యోహాను 1:1",
			"3యోహా 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tel)", () => {
		assert.equal(p.parse("యోహాను సువార్త 1:1").osis(), "John.1.1");
		assert.equal(p.parse("యోహాను 1:1").osis(), "John.1.1");
		assert.equal(p.parse("యోహా 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tel)", () => {
		const samples = [
			"యోహాను సువార్త 1:1",
			"యోహాను 1:1",
			"యోహా 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tel)", () => {
		assert.equal(p.parse("అపొస్తలుల కార్యములు 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("అపొస్తలుల 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("అపొ. కా. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("అపొ.కా. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("అ. కా. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tel)", () => {
		const samples = [
			"అపొస్తలుల కార్యములు 1:1",
			"అపొస్తలుల 1:1",
			"అపొ. కా. 1:1",
			"అపొ.కా. 1:1",
			"అ. కా. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tel)", () => {
		assert.equal(p.parse("రోమీయులకు వ్రాసిన లేఖ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("రోమా పత్రిక 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("రోమీ. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("రోమా 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tel)", () => {
		const samples = [
			"రోమీయులకు వ్రాసిన లేఖ 1:1",
			"రోమా పత్రిక 1:1",
			"రోమీ. 1:1",
			"రోమా 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tel)", () => {
		assert.equal(p.parse("కొరింథీయులకు వ్రాసిన మొదటి లేఖ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1కొరింతీ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 కొరింతీ పత్రిక 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 కొరింథీ పత్రిక 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 కొరింథీయులకు 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 కొరింథీ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 కొరింథీ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. కొరింతీ పత్రిక 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. కొరింథీ పత్రిక 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. కొరింథీయులకు 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. కొరింథీ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. కొరింథీ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tel)", () => {
		const samples = [
			"కొరింథీయులకు వ్రాసిన మొదటి లేఖ 1:1",
			"1కొరింతీ 1:1",
			"1 కొరింతీ పత్రిక 1:1",
			"1 కొరింథీ పత్రిక 1:1",
			"1 కొరింథీయులకు 1:1",
			"1 కొరింథీ. 1:1",
			"1 కొరింథీ 1:1",
			"1. కొరింతీ పత్రిక 1:1",
			"1. కొరింథీ పత్రిక 1:1",
			"1. కొరింథీయులకు 1:1",
			"1. కొరింథీ. 1:1",
			"1. కొరింథీ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tel)", () => {
		assert.equal(p.parse("కొరింథీయులకు వ్రాసిన రెండవ లేఖ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2కొరింతీ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 కొరింతీ పత్రిక 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 కొరింథీ పత్రిక 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 కొరింథీయులకు 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 కొరింథీ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 కొరింథీ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. కొరింతీ పత్రిక 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. కొరింథీ పత్రిక 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. కొరింథీయులకు 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. కొరింథీ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. కొరింథీ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tel)", () => {
		const samples = [
			"కొరింథీయులకు వ్రాసిన రెండవ లేఖ 1:1",
			"2కొరింతీ 1:1",
			"2 కొరింతీ పత్రిక 1:1",
			"2 కొరింథీ పత్రిక 1:1",
			"2 కొరింథీయులకు 1:1",
			"2 కొరింథీ. 1:1",
			"2 కొరింథీ 1:1",
			"2. కొరింతీ పత్రిక 1:1",
			"2. కొరింథీ పత్రిక 1:1",
			"2. కొరింథీయులకు 1:1",
			"2. కొరింథీ. 1:1",
			"2. కొరింథీ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tel)", () => {
		assert.equal(p.parse("కొలొస్సయులకు వ్రాసిన లేఖ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("కొలొస్సీ పత్రిక 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("కొలస్సీ పత్రిక 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("కొలొస్సయులకు 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("కొలొస్సీ. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("కొలస్సీ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("కొలొస్స 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tel)", () => {
		const samples = [
			"కొలొస్సయులకు వ్రాసిన లేఖ 1:1",
			"కొలొస్సీ పత్రిక 1:1",
			"కొలస్సీ పత్రిక 1:1",
			"కొలొస్సయులకు 1:1",
			"కొలొస్సీ. 1:1",
			"కొలస్సీ 1:1",
			"కొలొస్స 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tel)", () => {
		assert.equal(p.parse("గలతీయులకు వ్రాసిన లేఖ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("గలతీ పత్రిక 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("గలతీయులకు 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("గలతీ. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("గలతీ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tel)", () => {
		const samples = [
			"గలతీయులకు వ్రాసిన లేఖ 1:1",
			"గలతీ పత్రిక 1:1",
			"గలతీయులకు 1:1",
			"గలతీ. 1:1",
			"గలతీ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tel)", () => {
		assert.equal(p.parse("ఎఫెసీయులకు వ్రాసిన లేఖ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ఎఫెసీ పత్రిక 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ఎఫెసీయులకు 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ఎఫెసీ. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ఎఫెసీ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tel)", () => {
		const samples = [
			"ఎఫెసీయులకు వ్రాసిన లేఖ 1:1",
			"ఎఫెసీ పత్రిక 1:1",
			"ఎఫెసీయులకు 1:1",
			"ఎఫెసీ. 1:1",
			"ఎఫెసీ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tel)", () => {
		assert.equal(p.parse("ఫిలిప్పీయులకు వ్రాసిన లేఖ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ఫిలిప్పీ పత్రిక 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ఫిలిప్పీయులకు 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ఫిలిప్పీ. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ఫిలిప్పీ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tel)", () => {
		const samples = [
			"ఫిలిప్పీయులకు వ్రాసిన లేఖ 1:1",
			"ఫిలిప్పీ పత్రిక 1:1",
			"ఫిలిప్పీయులకు 1:1",
			"ఫిలిప్పీ. 1:1",
			"ఫిలిప్పీ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tel)", () => {
		assert.equal(p.parse("థెస్సలొనీకయులకు వ్రాసిన మొదటి లేఖ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1తెస్స 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 తెస్సలోనిక పత్రిక 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 థెస్సలొనీకయులకు 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 థెస్సలోనికయులకు 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 థెస్సలొనీ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 థెస్స 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. తెస్సలోనిక పత్రిక 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. థెస్సలొనీకయులకు 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. థెస్సలోనికయులకు 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. థెస్సలొనీ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. థెస్స 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tel)", () => {
		const samples = [
			"థెస్సలొనీకయులకు వ్రాసిన మొదటి లేఖ 1:1",
			"1తెస్స 1:1",
			"1 తెస్సలోనిక పత్రిక 1:1",
			"1 థెస్సలొనీకయులకు 1:1",
			"1 థెస్సలోనికయులకు 1:1",
			"1 థెస్సలొనీ. 1:1",
			"1 థెస్స 1:1",
			"1. తెస్సలోనిక పత్రిక 1:1",
			"1. థెస్సలొనీకయులకు 1:1",
			"1. థెస్సలోనికయులకు 1:1",
			"1. థెస్సలొనీ. 1:1",
			"1. థెస్స 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tel)", () => {
		assert.equal(p.parse("థెస్సలొనీకయులకు వ్రాసిన రెండవ లేఖ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2తెస్స 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 తెస్సలోనిక పత్రిక 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 థెస్సలొనీకయులకు 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 థెస్సలోనికయులకు 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 థెస్సలొనీ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 థెస్స 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. తెస్సలోనిక పత్రిక 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. థెస్సలొనీకయులకు 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. థెస్సలోనికయులకు 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. థెస్సలొనీ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. థెస్స 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tel)", () => {
		const samples = [
			"థెస్సలొనీకయులకు వ్రాసిన రెండవ లేఖ 1:1",
			"2తెస్స 1:1",
			"2 తెస్సలోనిక పత్రిక 1:1",
			"2 థెస్సలొనీకయులకు 1:1",
			"2 థెస్సలోనికయులకు 1:1",
			"2 థెస్సలొనీ. 1:1",
			"2 థెస్స 1:1",
			"2. తెస్సలోనిక పత్రిక 1:1",
			"2. థెస్సలొనీకయులకు 1:1",
			"2. థెస్సలోనికయులకు 1:1",
			"2. థెస్సలొనీ. 1:1",
			"2. థెస్స 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tel)", () => {
		assert.equal(p.parse("తిమోతికి వ్రాసిన మొదటి లేఖ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1తిమో 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 తిమోతి పత్రిక 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 తిమోతికి 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 తిమోతి 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. తిమోతి పత్రిక 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. తిమోతికి 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. తిమోతి 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tel)", () => {
		const samples = [
			"తిమోతికి వ్రాసిన మొదటి లేఖ 1:1",
			"1తిమో 1:1",
			"1 తిమోతి పత్రిక 1:1",
			"1 తిమోతికి 1:1",
			"1 తిమోతి 1:1",
			"1. తిమోతి పత్రిక 1:1",
			"1. తిమోతికి 1:1",
			"1. తిమోతి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tel)", () => {
		assert.equal(p.parse("తిమోతికి వ్రాసిన రెండవ లేఖ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2తిమో 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 తిమోతి పత్రిక 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 తిమోతికి 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 తిమోతి 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. తిమోతి పత్రిక 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. తిమోతికి 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. తిమోతి 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tel)", () => {
		const samples = [
			"తిమోతికి వ్రాసిన రెండవ లేఖ 1:1",
			"2తిమో 1:1",
			"2 తిమోతి పత్రిక 1:1",
			"2 తిమోతికి 1:1",
			"2 తిమోతి 1:1",
			"2. తిమోతి పత్రిక 1:1",
			"2. తిమోతికి 1:1",
			"2. తిమోతి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tel)", () => {
		assert.equal(p.parse("తీతుకు వ్రాసిన లేఖ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("తీతు పత్రిక 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("తీతుకు 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("తీతు. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("తీతు 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tel)", () => {
		const samples = [
			"తీతుకు వ్రాసిన లేఖ 1:1",
			"తీతు పత్రిక 1:1",
			"తీతుకు 1:1",
			"తీతు. 1:1",
			"తీతు 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tel)", () => {
		assert.equal(p.parse("ఫిలేమోనుకు వ్రాసిన లేఖ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ఫిలేమోను పత్రిక 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ఫిలేమోనుకు 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ఫిలేమోను 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ఫిలే. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ఫిలే 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tel)", () => {
		const samples = [
			"ఫిలేమోనుకు వ్రాసిన లేఖ 1:1",
			"ఫిలేమోను పత్రిక 1:1",
			"ఫిలేమోనుకు 1:1",
			"ఫిలేమోను 1:1",
			"ఫిలే. 1:1",
			"ఫిలే 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tel)", () => {
		assert.equal(p.parse("హెబ్రీయులకు వ్రాసిన లేఖ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("హెబ్రీ పత్రిక 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("హెబ్రీయులకు 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("హెబ్రీ. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("హెబ్రీ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tel)", () => {
		const samples = [
			"హెబ్రీయులకు వ్రాసిన లేఖ 1:1",
			"హెబ్రీ పత్రిక 1:1",
			"హెబ్రీయులకు 1:1",
			"హెబ్రీ. 1:1",
			"హెబ్రీ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tel)", () => {
		assert.equal(p.parse("యాకోబు వ్రాసిన లేఖ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("యాకోబు పత్రిక 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("యాకోబు 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("యాకో 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tel)", () => {
		const samples = [
			"యాకోబు వ్రాసిన లేఖ 1:1",
			"యాకోబు పత్రిక 1:1",
			"యాకోబు 1:1",
			"యాకో 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tel)", () => {
		assert.equal(p.parse("పేతురు వ్రాసిన మొదటి లేఖ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1పేతు 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 పేతురు పత్రిక 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 పేతురు 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. పేతురు పత్రిక 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. పేతురు 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tel)", () => {
		const samples = [
			"పేతురు వ్రాసిన మొదటి లేఖ 1:1",
			"1పేతు 1:1",
			"1 పేతురు పత్రిక 1:1",
			"1 పేతురు 1:1",
			"1. పేతురు పత్రిక 1:1",
			"1. పేతురు 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tel)", () => {
		assert.equal(p.parse("పేతురు వ్రాసిన రెండవ లేఖ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2పేతు 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 పేతురు పత్రిక 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 పేతురు 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. పేతురు పత్రిక 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. పేతురు 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tel)", () => {
		const samples = [
			"పేతురు వ్రాసిన రెండవ లేఖ 1:1",
			"2పేతు 1:1",
			"2 పేతురు పత్రిక 1:1",
			"2 పేతురు 1:1",
			"2. పేతురు పత్రిక 1:1",
			"2. పేతురు 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tel)", () => {
		assert.equal(p.parse("యూదా వ్రాసిన లేఖ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("యూదా పత్రిక 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("యూదా 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tel)", () => {
		const samples = [
			"యూదా వ్రాసిన లేఖ 1:1",
			"యూదా పత్రిక 1:1",
			"యూదా 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tel)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tel)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("యోహాను వ్రాసిన మొదటి లేఖ - యోహాను వ్రాసిన మూడవ లేఖ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("యోహాను వ్రాసిన మొదటి లేఖ – యోహాను వ్రాసిన మూడవ లేఖ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("యోహాను వ్రాసిన మొదటి లేఖ — యోహాను వ్రాసిన మూడవ లేఖ").osis(), "1John.1-3John.1");
	});
});
