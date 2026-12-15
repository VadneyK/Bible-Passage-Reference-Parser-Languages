import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kss.js";

describe("Localized book Gen (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kss)", () => {
		assert.equal(p.parse("Chɛ̄nɛ̍se̍ē 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Chɛ̄ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kss)", () => {
		const samples = [
			"Chɛ̄nɛ̍se̍ē 1:1",
			"Chɛ̄ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (kss)", () => {
		assert.equal(p.parse("Ɛ̍sɔ̍dɔ̍ɔ̄ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ɛ̍sɔ̍ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (kss)", () => {
		const samples = [
			"Ɛ̍sɔ̍dɔ̍ɔ̄ 1:1",
			"Ɛ̍sɔ̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (kss)", () => {
		assert.equal(p.parse("Lɛ̄vi̍ti̍kɔ̍ɔ̄ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lɛ̄vi̍ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (kss)", () => {
		const samples = [
			"Lɛ̄vi̍ti̍kɔ̍ɔ̄ 1:1",
			"Lɛ̄vi̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (kss)", () => {
		assert.equal(p.parse("Nɔ̍mbāā 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nɔ̍m 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (kss)", () => {
		const samples = [
			"Nɔ̍mbāā 1:1",
			"Nɔ̍m 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (kss)", () => {
		assert.equal(p.parse("Cha᷄ŋ Īmɔ̍nɛ̍ Chɛ̄lūīma̍yā Wo̍ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Cha᷄ŋ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (kss)", () => {
		const samples = [
			"Cha᷄ŋ Īmɔ̍nɛ̍ Chɛ̄lūīma̍yā Wo̍ 1:1",
			"Cha᷄ŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kss)", () => {
		assert.equal(p.parse("Sɔ̄ɔ̍ŋ Chɔ̍ɔ̍ma᷄ŋndo̍ŋ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Sɔ̄ɔ̍ŋ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kss)", () => {
		const samples = [
			"Sɔ̄ɔ̍ŋ Chɔ̍ɔ̍ma᷄ŋndo̍ŋ 1:1",
			"Sɔ̄ɔ̍ŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (kss)", () => {
		assert.equal(p.parse("Dītɔ̍nɔ̍mi̍ī 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dītɔ̍nɔ̍ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (kss)", () => {
		const samples = [
			"Dītɔ̍nɔ̍mi̍ī 1:1",
			"Dītɔ̍nɔ̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (kss)", () => {
		assert.equal(p.parse("Chɔ̄ɔ̍sūāā 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Chɔ̄ɔ̍ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (kss)", () => {
		const samples = [
			"Chɔ̄ɔ̍sūāā 1:1",
			"Chɔ̄ɔ̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (kss)", () => {
		assert.equal(p.parse("Chɔ̄ɔ̍chi̍a̍a̍ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Chɔ̄ɔ̍chi̍ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (kss)", () => {
		const samples = [
			"Chɔ̄ɔ̍chi̍a̍a̍ 1:1",
			"Chɔ̄ɔ̍chi̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (kss)", () => {
		assert.equal(p.parse("Lu̍fū 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (kss)", () => {
		const samples = [
			"Lu̍fū 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (kss)", () => {
		assert.equal(p.parse("Āīsa̍yā 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (kss)", () => {
		const samples = [
			"Āīsa̍yā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (kss)", () => {
		assert.equal(p.parse("1 Sa̍a̍m 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sa̍a̍m 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Sa̍a̍mi̍ɛ̍ɛ̄ Tāso̍o̍ 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (kss)", () => {
		const samples = [
			"1 Sa̍a̍m 1:1",
			"1. Sa̍a̍m 1:1",
			"Sa̍a̍mi̍ɛ̍ɛ̄ Tāso̍o̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (kss)", () => {
		assert.equal(p.parse("2 Sa̍a̍m 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sa̍a̍m 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Sa̍a̍mi̍ɛ̍ɛ̄ Di̍i̍ŋ Ndɔ̄ɔ̍ 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (kss)", () => {
		const samples = [
			"2 Sa̍a̍m 1:1",
			"2. Sa̍a̍m 1:1",
			"Sa̍a̍mi̍ɛ̍ɛ̄ Di̍i̍ŋ Ndɔ̄ɔ̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (kss)", () => {
		assert.equal(p.parse("Māsāā Bɛ̍ndūāā Tāsi̍a̍a̍ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Māsāā 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Māsāā 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (kss)", () => {
		const samples = [
			"Māsāā Bɛ̍ndūāā Tāsi̍a̍a̍ 1:1",
			"1 Māsāā 1:1",
			"1. Māsāā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (kss)", () => {
		assert.equal(p.parse("Māsāā Bɛ̍ndūāā Di̍i̍ŋ Ndūa̍a̍ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Māsāā 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Māsāā 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (kss)", () => {
		const samples = [
			"Māsāā Bɛ̍ndūāā Di̍i̍ŋ Ndūa̍a̍ 1:1",
			"2 Māsāā 1:1",
			"2. Māsāā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (kss)", () => {
		assert.equal(p.parse("1 Ko̍lo̍ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Ko̍lo̍ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Ko̍lo̍ni̍kō Tāso̍o̍ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (kss)", () => {
		const samples = [
			"1 Ko̍lo̍ 1:1",
			"1. Ko̍lo̍ 1:1",
			"Ko̍lo̍ni̍kō Tāso̍o̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (kss)", () => {
		assert.equal(p.parse("2 Ko̍lo̍ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Ko̍lo̍ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Ko̍lo̍ni̍kō Di̍i̍ŋ Ndɔ̄ɔ̍ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (kss)", () => {
		const samples = [
			"2 Ko̍lo̍ 1:1",
			"2. Ko̍lo̍ 1:1",
			"Ko̍lo̍ni̍kō Di̍i̍ŋ Ndɔ̄ɔ̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (kss)", () => {
		assert.equal(p.parse("Ɛ̍si̍lūā 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ɛ̍si̍ 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (kss)", () => {
		const samples = [
			"Ɛ̍si̍lūā 1:1",
			"Ɛ̍si̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (kss)", () => {
		assert.equal(p.parse("Nɛ̄hīma̍yā 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nɛ̄hī 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (kss)", () => {
		const samples = [
			"Nɛ̄hīma̍yā 1:1",
			"Nɛ̄hī 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (kss)", () => {
		assert.equal(p.parse("Ɛ̄si̍tā 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (kss)", () => {
		const samples = [
			"Ɛ̄si̍tā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (kss)", () => {
		assert.equal(p.parse("Cho̍o̍bū 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (kss)", () => {
		const samples = [
			"Cho̍o̍bū 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (kss)", () => {
		assert.equal(p.parse("Sa᷅m 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (kss)", () => {
		const samples = [
			"Sa᷅m 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (kss)", () => {
		assert.equal(p.parse("Pu̍lɔ̍wāā 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pu̍lɔ̍ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (kss)", () => {
		const samples = [
			"Pu̍lɔ̍wāā 1:1",
			"Pu̍lɔ̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (kss)", () => {
		assert.equal(p.parse("Īkīlīsi̍a̍a̍tīī 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Īkīlī 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (kss)", () => {
		const samples = [
			"Īkīlīsi̍a̍a̍tīī 1:1",
			"Īkīlī 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (kss)", () => {
		assert.equal(p.parse("Chōndi̍i̍ Sɔ̍lɔ̍mɔ̄ŋ Nde̍ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Chōnde̍i̍ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (kss)", () => {
		const samples = [
			"Chōndi̍i̍ Sɔ̍lɔ̍mɔ̄ŋ Nde̍ 1:1",
			"Chōnde̍i̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (kss)", () => {
		assert.equal(p.parse("Chɛ̄lūīma̍yā 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Chɛ̄lūī 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (kss)", () => {
		const samples = [
			"Chɛ̄lūīma̍yā 1:1",
			"Chɛ̄lūī 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (kss)", () => {
		assert.equal(p.parse("Īsi̍kīāā 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Īsi̍ 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (kss)", () => {
		const samples = [
			"Īsi̍kīāā 1:1",
			"Īsi̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (kss)", () => {
		assert.equal(p.parse("Da̍a̍ni̍ɛ̍ɛ̄ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Da̍a̍n 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (kss)", () => {
		const samples = [
			"Da̍a̍ni̍ɛ̍ɛ̄ 1:1",
			"Da̍a̍n 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (kss)", () => {
		assert.equal(p.parse("Hōōsi̍a̍ā 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hōōsi̍ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (kss)", () => {
		const samples = [
			"Hōōsi̍a̍ā 1:1",
			"Hōōsi̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (kss)", () => {
		assert.equal(p.parse("Cho̍wɛ̄ɛ̄ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (kss)", () => {
		const samples = [
			"Cho̍wɛ̄ɛ̄ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (kss)", () => {
		assert.equal(p.parse("E̍mɔ̍ɔ̍sī 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("E̍mɔ̍ɔ̄ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (kss)", () => {
		const samples = [
			"E̍mɔ̍ɔ̍sī 1:1",
			"E̍mɔ̍ɔ̄ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (kss)", () => {
		assert.equal(p.parse("Ōbāda̍yā 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ōbā 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (kss)", () => {
		const samples = [
			"Ōbāda̍yā 1:1",
			"Ōbā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (kss)", () => {
		assert.equal(p.parse("Cho̍nā 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (kss)", () => {
		const samples = [
			"Cho̍nā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (kss)", () => {
		assert.equal(p.parse("Ma̍kāl 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (kss)", () => {
		const samples = [
			"Ma̍kāl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (kss)", () => {
		assert.equal(p.parse("Nāhu᷅m 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nāh 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (kss)", () => {
		const samples = [
			"Nāhu᷅m 1:1",
			"Nāh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (kss)", () => {
		assert.equal(p.parse("Ha̍ba̍ku̍kū 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Ha̍ba̍ 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (kss)", () => {
		const samples = [
			"Ha̍ba̍ku̍kū 1:1",
			"Ha̍ba̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (kss)", () => {
		assert.equal(p.parse("Sɛ̄fāna̍yā 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sɛ̄fā 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (kss)", () => {
		const samples = [
			"Sɛ̄fāna̍yā 1:1",
			"Sɛ̄fā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (kss)", () => {
		assert.equal(p.parse("Ha̍kāī 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (kss)", () => {
		const samples = [
			"Ha̍kāī 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (kss)", () => {
		assert.equal(p.parse("Sɛ̄kāla̍yā 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sɛ̄kā 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (kss)", () => {
		const samples = [
			"Sɛ̄kāla̍yā 1:1",
			"Sɛ̄kā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (kss)", () => {
		assert.equal(p.parse("Māla̍kāī 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Māla̍ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (kss)", () => {
		const samples = [
			"Māla̍kāī 1:1",
			"Māla̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kss)", () => {
		assert.equal(p.parse("Māa̍ti̍u̍ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Ma̍a̍ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kss)", () => {
		const samples = [
			"Māa̍ti̍u̍ 1:1",
			"Ma̍a̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kss)", () => {
		assert.equal(p.parse("Ma̍kī 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kss)", () => {
		const samples = [
			"Ma̍kī 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kss)", () => {
		assert.equal(p.parse("Lu̍kū 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kss)", () => {
		const samples = [
			"Lu̍kū 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kss)", () => {
		assert.equal(p.parse("Chɔ᷄ŋ Tāso̍o̍ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Chɔ᷄ŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Chɔ᷄ŋ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kss)", () => {
		const samples = [
			"Chɔ᷄ŋ Tāso̍o̍ 1:1",
			"1 Chɔ᷄ŋ 1:1",
			"1. Chɔ᷄ŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kss)", () => {
		assert.equal(p.parse("Chɔ᷄ŋ Di̍i̍ŋ Ndɔ̄ɔ̍ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Chɔ᷄ŋ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Chɔ᷄ŋ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kss)", () => {
		const samples = [
			"Chɔ᷄ŋ Di̍i̍ŋ Ndɔ̄ɔ̍ 1:1",
			"2 Chɔ᷄ŋ 1:1",
			"2. Chɔ᷄ŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kss)", () => {
		assert.equal(p.parse("Chɔ᷄ŋ Ŋgāa̍ Ndɔ̄ɔ̍ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Chɔ᷄ŋ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kss)", () => {
		const samples = [
			"Chɔ᷄ŋ Ŋgāa̍ Ndɔ̄ɔ̍ 1:1",
			"3 Chɔ᷄ŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kss)", () => {
		assert.equal(p.parse("Chɔ᷄ŋ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kss)", () => {
		const samples = [
			"Chɔ᷄ŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kss)", () => {
		assert.equal(p.parse("Wa̍lta̍ Wānāa̍ Chi̍i̍sūa̍a̍ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Wa̍lta̍ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kss)", () => {
		const samples = [
			"Wa̍lta̍ Wānāa̍ Chi̍i̍sūa̍a̍ 1:1",
			"Wa̍lta̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kss)", () => {
		assert.equal(p.parse("Lu̍o̍ma᷅ŋnda̍ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Lu̍o̍ma᷅ŋ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kss)", () => {
		const samples = [
			"Lu̍o̍ma᷅ŋnda̍ 1:1",
			"Lu̍o̍ma᷅ŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kss)", () => {
		assert.equal(p.parse("1 Kɔ̄li̍ŋ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔ̄li̍ŋ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kɔ̄li̍ŋtīāŋ Tāso̍o̍ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kss)", () => {
		const samples = [
			"1 Kɔ̄li̍ŋ 1:1",
			"1. Kɔ̄li̍ŋ 1:1",
			"Kɔ̄li̍ŋtīāŋ Tāso̍o̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kss)", () => {
		assert.equal(p.parse("2 Kɔ̄li̍ŋ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔ̄li̍ŋ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Kɔ̄li̍ŋtīāŋ Di̍i̍ŋ Ndɔ̄ɔ̍ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kss)", () => {
		const samples = [
			"2 Kɔ̄li̍ŋ 1:1",
			"2. Kɔ̄li̍ŋ 1:1",
			"Kɔ̄li̍ŋtīāŋ Di̍i̍ŋ Ndɔ̄ɔ̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kss)", () => {
		assert.equal(p.parse("Kōlo̍sīāŋnda̍ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kōlo̍ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kss)", () => {
		const samples = [
			"Kōlo̍sīāŋnda̍ 1:1",
			"Kōlo̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kss)", () => {
		assert.equal(p.parse("Kāle̍e̍sīāŋnda̍ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kāle̍e̍ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kss)", () => {
		const samples = [
			"Kāle̍e̍sīāŋnda̍ 1:1",
			"Kāle̍e̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kss)", () => {
		assert.equal(p.parse("Ɛ̄fi̍sīāŋnda̍ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛ̄fi̍ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kss)", () => {
		const samples = [
			"Ɛ̄fi̍sīāŋnda̍ 1:1",
			"Ɛ̄fi̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kss)", () => {
		assert.equal(p.parse("Fīli̍pīāŋnda̍ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fi̍li̍pī 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kss)", () => {
		const samples = [
			"Fīli̍pīāŋnda̍ 1:1",
			"Fi̍li̍pī 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kss)", () => {
		assert.equal(p.parse("1 Tɛ̄sā 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛ̄sā 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tɛ̄sālo̍nīāŋ Tāso̍o̍ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kss)", () => {
		const samples = [
			"1 Tɛ̄sā 1:1",
			"1. Tɛ̄sā 1:1",
			"Tɛ̄sālo̍nīāŋ Tāso̍o̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kss)", () => {
		assert.equal(p.parse("2 Tɛ̄sā 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛ̄sā 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tɛ̄sālo̍nīāŋ Di̍i̍ŋ Ndɔ̄ɔ̍ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kss)", () => {
		const samples = [
			"2 Tɛ̄sā 1:1",
			"2. Tɛ̄sā 1:1",
			"Tɛ̄sālo̍nīāŋ Di̍i̍ŋ Ndɔ̄ɔ̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kss)", () => {
		assert.equal(p.parse("1 Ti̍mo̍ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti̍mo̍ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Ti̍mo̍tī Tāso̍o̍ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kss)", () => {
		const samples = [
			"1 Ti̍mo̍ 1:1",
			"1. Ti̍mo̍ 1:1",
			"Ti̍mo̍tī Tāso̍o̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kss)", () => {
		assert.equal(p.parse("2 Ti̍mo̍ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti̍mo̍ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Ti̍mo̍tī Di̍i̍ŋ Ndɔ̄ɔ̍ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kss)", () => {
		const samples = [
			"2 Ti̍mo̍ 1:1",
			"2. Ti̍mo̍ 1:1",
			"Ti̍mo̍tī Di̍i̍ŋ Ndɔ̄ɔ̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kss)", () => {
		assert.equal(p.parse("Ta̍i̍tɔ̄ɔ̄ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Ta̍i̍ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kss)", () => {
		const samples = [
			"Ta̍i̍tɔ̄ɔ̄ 1:1",
			"Ta̍i̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kss)", () => {
		assert.equal(p.parse("Fi̍lɛ̍mɔ̄ŋ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fi̍lɛ̍ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kss)", () => {
		const samples = [
			"Fi̍lɛ̍mɔ̄ŋ 1:1",
			"Fi̍lɛ̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kss)", () => {
		assert.equal(p.parse("Hi̍būlūi̍ya̍ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hi̍bū 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kss)", () => {
		const samples = [
			"Hi̍būlūi̍ya̍ 1:1",
			"Hi̍bū 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kss)", () => {
		assert.equal(p.parse("Chēmi̍si̍ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Che᷅m 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kss)", () => {
		const samples = [
			"Chēmi̍si̍ 1:1",
			"Che᷅m 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kss)", () => {
		assert.equal(p.parse("Pītɛ̍ Tāso̍o̍ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pītɛ̍ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pītɛ̍ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kss)", () => {
		const samples = [
			"Pītɛ̍ Tāso̍o̍ 1:1",
			"1 Pītɛ̍ 1:1",
			"1. Pītɛ̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kss)", () => {
		assert.equal(p.parse("Pītɛ̍ Di̍i̍ŋ Ndɔ̄ɔ̍ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pītɛ̍ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pītɛ̍ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kss)", () => {
		const samples = [
			"Pītɛ̍ Di̍i̍ŋ Ndɔ̄ɔ̍ 1:1",
			"2 Pītɛ̍ 1:1",
			"2. Pītɛ̍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kss)", () => {
		assert.equal(p.parse("Chu̍dī 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kss)", () => {
		const samples = [
			"Chu̍dī 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kss)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kss)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Chɔ᷄ŋ Tāso̍o̍ - Chɔ᷄ŋ Ŋgāa̍ Ndɔ̄ɔ̍").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Chɔ᷄ŋ Tāso̍o̍ – Chɔ᷄ŋ Ŋgāa̍ Ndɔ̄ɔ̍").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Chɔ᷄ŋ Tāso̍o̍ — Chɔ᷄ŋ Ŋgāa̍ Ndɔ̄ɔ̍").osis(), "1John.1-3John.1");
	});
});
