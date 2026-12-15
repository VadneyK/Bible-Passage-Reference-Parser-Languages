import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/afr.js";

describe("Localized book Gen (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (afr)", () => {
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Génesis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gén. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (afr)", () => {
		const samples = [
			"Genesis 1:1",
			"Génesis 1:1",
			"Gen. 1:1",
			"Gén. 1:1",
			"Gen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (afr)", () => {
		assert.equal(p.parse("Eksodus 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exodus 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Eks. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Eks 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ex. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (afr)", () => {
		const samples = [
			"Eksodus 1:1",
			"Exodus 1:1",
			"Eks. 1:1",
			"Eks 1:1",
			"Ex. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (afr)", () => {
		assert.equal(p.parse("Levitikus 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levítikus 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (afr)", () => {
		const samples = [
			"Levitikus 1:1",
			"Levítikus 1:1",
			"Lev. 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (afr)", () => {
		assert.equal(p.parse("Numeri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Númeri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Núm. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (afr)", () => {
		const samples = [
			"Numeri 1:1",
			"Númeri 1:1",
			"Num. 1:1",
			"Núm. 1:1",
			"Num 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (afr)", () => {
		assert.equal(p.parse("Klaagliedere van Jeremia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Klaagliedere 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Klaagl. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Klaagl 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (afr)", () => {
		const samples = [
			"Klaagliedere van Jeremia 1:1",
			"Klaagliedere 1:1",
			"Klaagl. 1:1",
			"Klaagl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (afr)", () => {
		assert.equal(p.parse("Die Openbaring 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Openbaring 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Openb. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Openb 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Op. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Op 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (afr)", () => {
		const samples = [
			"Die Openbaring 1:1",
			"Openbaring 1:1",
			"Openb. 1:1",
			"Openb 1:1",
			"Op. 1:1",
			"Op 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (afr)", () => {
		assert.equal(p.parse("Deuteronomium 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deuteronómium 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (afr)", () => {
		const samples = [
			"Deuteronomium 1:1",
			"Deuteronómium 1:1",
			"Deut. 1:1",
			"Deut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (afr)", () => {
		assert.equal(p.parse("Josua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (afr)", () => {
		const samples = [
			"Josua 1:1",
			"Jos. 1:1",
			"Jos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (afr)", () => {
		assert.equal(p.parse("Rigters 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Rigt. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Rig. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Rig 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (afr)", () => {
		const samples = [
			"Rigters 1:1",
			"Rigt. 1:1",
			"Rig. 1:1",
			"Rig 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (afr)", () => {
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (afr)", () => {
		const samples = [
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (afr)", () => {
		assert.equal(p.parse("Jesaja 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jes. 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jes 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (afr)", () => {
		const samples = [
			"Jesaja 1:1",
			"Jes. 1:1",
			"Jes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (afr)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("I. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (afr)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1 Sam. 1:1",
			"1 Sam 1:1",
			"1. Samuel 1:1",
			"1. Sam. 1:1",
			"1. Sam 1:1",
			"I Samuel 1:1",
			"I Sam. 1:1",
			"I Sam 1:1",
			"I. Samuel 1:1",
			"I. Sam. 1:1",
			"I. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (afr)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("II. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (afr)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2 Sam. 1:1",
			"2 Sam 1:1",
			"2. Samuel 1:1",
			"2. Sam. 1:1",
			"2. Sam 1:1",
			"II Samuel 1:1",
			"II Sam. 1:1",
			"II Sam 1:1",
			"II. Samuel 1:1",
			"II. Sam. 1:1",
			"II. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (afr)", () => {
		assert.equal(p.parse("1 Konings 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kon. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kon 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Konings 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kon. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kon 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Konings 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Kon. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I Kon 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Konings 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Kon. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("I. Kon 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (afr)", () => {
		const samples = [
			"1 Konings 1:1",
			"1 Kon. 1:1",
			"1 Kon 1:1",
			"1. Konings 1:1",
			"1. Kon. 1:1",
			"1. Kon 1:1",
			"I Konings 1:1",
			"I Kon. 1:1",
			"I Kon 1:1",
			"I. Konings 1:1",
			"I. Kon. 1:1",
			"I. Kon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (afr)", () => {
		assert.equal(p.parse("2 Konings 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kon. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kon 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Konings 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kon. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kon 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Konings 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Kon. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II Kon 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Konings 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Kon. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("II. Kon 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (afr)", () => {
		const samples = [
			"2 Konings 1:1",
			"2 Kon. 1:1",
			"2 Kon 1:1",
			"2. Konings 1:1",
			"2. Kon. 1:1",
			"2. Kon 1:1",
			"II Konings 1:1",
			"II Kon. 1:1",
			"II Kon 1:1",
			"II. Konings 1:1",
			"II. Kon. 1:1",
			"II. Kon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (afr)", () => {
		assert.equal(p.parse("1 Kronieke 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kron. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kronieke 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kron. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Kronieke 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Kron. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I Kron 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Kronieke 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Kron. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("I. Kron 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (afr)", () => {
		const samples = [
			"1 Kronieke 1:1",
			"1 Kron. 1:1",
			"1 Kron 1:1",
			"1. Kronieke 1:1",
			"1. Kron. 1:1",
			"1. Kron 1:1",
			"I Kronieke 1:1",
			"I Kron. 1:1",
			"I Kron 1:1",
			"I. Kronieke 1:1",
			"I. Kron. 1:1",
			"I. Kron 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (afr)", () => {
		assert.equal(p.parse("2 Kronieke 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kron. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kronieke 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kron. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Kronieke 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Kron. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II Kron 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Kronieke 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Kron. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("II. Kron 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (afr)", () => {
		const samples = [
			"2 Kronieke 1:1",
			"2 Kron. 1:1",
			"2 Kron 1:1",
			"2. Kronieke 1:1",
			"2. Kron. 1:1",
			"2. Kron 1:1",
			"II Kronieke 1:1",
			"II Kron. 1:1",
			"II Kron 1:1",
			"II. Kronieke 1:1",
			"II. Kron. 1:1",
			"II. Kron 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (afr)", () => {
		assert.equal(p.parse("Esra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (afr)", () => {
		const samples = [
			"Esra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (afr)", () => {
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemía 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh. 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (afr)", () => {
		const samples = [
			"Nehemia 1:1",
			"Nehemía 1:1",
			"Neh. 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (afr)", () => {
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est. 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (afr)", () => {
		const samples = [
			"Ester 1:1",
			"Est. 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (afr)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (afr)", () => {
		const samples = [
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (afr)", () => {
		assert.equal(p.parse("Psalms 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psalm 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (afr)", () => {
		const samples = [
			"Psalms 1:1",
			"Ps. 1:1",
			"Ps 1:1",
			"Psalm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (afr)", () => {
		assert.equal(p.parse("Spreuke 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Spr. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Spr 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (afr)", () => {
		const samples = [
			"Spreuke 1:1",
			"Spr. 1:1",
			"Spr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (afr)", () => {
		assert.equal(p.parse("Prediker 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Pred. 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Pred 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (afr)", () => {
		const samples = [
			"Prediker 1:1",
			"Pred. 1:1",
			"Pred 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (afr)", () => {
		assert.equal(p.parse("Hooglied 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Hoogl. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Hoogl 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (afr)", () => {
		const samples = [
			"Hooglied 1:1",
			"Hoogl. 1:1",
			"Hoogl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (afr)", () => {
		assert.equal(p.parse("Jeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (afr)", () => {
		const samples = [
			"Jeremia 1:1",
			"Jer. 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (afr)", () => {
		assert.equal(p.parse("Esegiël 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eségiël 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eseg. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eség. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eseg 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (afr)", () => {
		const samples = [
			"Esegiël 1:1",
			"Eségiël 1:1",
			"Eseg. 1:1",
			"Eség. 1:1",
			"Eseg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (afr)", () => {
		assert.equal(p.parse("Daniël 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (afr)", () => {
		const samples = [
			"Daniël 1:1",
			"Dan. 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (afr)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hoséa 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos. 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (afr)", () => {
		const samples = [
			"Hosea 1:1",
			"Hoséa 1:1",
			"Hos. 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (afr)", () => {
		assert.equal(p.parse("Joël 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (afr)", () => {
		const samples = [
			"Joël 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (afr)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am. 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (afr)", () => {
		const samples = [
			"Amos 1:1",
			"Am. 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (afr)", () => {
		assert.equal(p.parse("Obadja 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obádja 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obád. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ob. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ob 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (afr)", () => {
		const samples = [
			"Obadja 1:1",
			"Obádja 1:1",
			"Obád. 1:1",
			"Ob. 1:1",
			"Ob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (afr)", () => {
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (afr)", () => {
		const samples = [
			"Jona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (afr)", () => {
		assert.equal(p.parse("Miga 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (afr)", () => {
		const samples = [
			"Miga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (afr)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (afr)", () => {
		const samples = [
			"Nahum 1:1",
			"Nah. 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (afr)", () => {
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hábakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Háb. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (afr)", () => {
		const samples = [
			"Habakuk 1:1",
			"Hábakuk 1:1",
			"Hab. 1:1",
			"Háb. 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (afr)", () => {
		assert.equal(p.parse("Sefanja 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sefánja 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef. 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (afr)", () => {
		const samples = [
			"Sefanja 1:1",
			"Sefánja 1:1",
			"Sef. 1:1",
			"Sef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (afr)", () => {
		assert.equal(p.parse("Haggai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag. 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (afr)", () => {
		const samples = [
			"Haggai 1:1",
			"Hag. 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (afr)", () => {
		assert.equal(p.parse("Sagaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sagaría 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sag. 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sag 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (afr)", () => {
		const samples = [
			"Sagaria 1:1",
			"Sagaría 1:1",
			"Sag. 1:1",
			"Sag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (afr)", () => {
		assert.equal(p.parse("Maleagi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Maleági 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (afr)", () => {
		const samples = [
			"Maleagi 1:1",
			"Maleági 1:1",
			"Mal. 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (afr)", () => {
		assert.equal(p.parse("Matthéüs 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matteus 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (afr)", () => {
		const samples = [
			"Matthéüs 1:1",
			"Matteus 1:1",
			"Matt. 1:1",
			"Matt 1:1",
			"Mt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (afr)", () => {
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (afr)", () => {
		const samples = [
			"Markus 1:1",
			"Mark. 1:1",
			"Mark 1:1",
			"Mk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (afr)", () => {
		assert.equal(p.parse("Lukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (afr)", () => {
		const samples = [
			"Lukas 1:1",
			"Luk. 1:1",
			"Lk. 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (afr)", () => {
		assert.equal(p.parse("III Johannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Johannes 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("III Joh. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Joh. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Joh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (afr)", () => {
		const samples = [
			"III Johannes 1:1",
			"3 Johannes 1:1",
			"III Joh. 1:1",
			"3 Joh. 1:1",
			"3 Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (afr)", () => {
		assert.equal(p.parse("1 Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Joh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Joh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I Joh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Johannes 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Joh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("I. Joh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (afr)", () => {
		const samples = [
			"1 Johannes 1:1",
			"1 Joh. 1:1",
			"1 Joh 1:1",
			"1. Johannes 1:1",
			"1. Joh. 1:1",
			"1. Joh 1:1",
			"I Johannes 1:1",
			"I Joh. 1:1",
			"I Joh 1:1",
			"I. Johannes 1:1",
			"I. Joh. 1:1",
			"I. Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (afr)", () => {
		assert.equal(p.parse("2 Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Joh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Joh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II Joh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Johannes 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Joh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("II. Joh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (afr)", () => {
		const samples = [
			"2 Johannes 1:1",
			"2 Joh. 1:1",
			"2 Joh 1:1",
			"2. Johannes 1:1",
			"2. Joh. 1:1",
			"2. Joh 1:1",
			"II Johannes 1:1",
			"II Joh. 1:1",
			"II Joh 1:1",
			"II. Johannes 1:1",
			"II. Joh. 1:1",
			"II. Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (afr)", () => {
		assert.equal(p.parse("Johannes 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joh. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (afr)", () => {
		const samples = [
			"Johannes 1:1",
			"Joh. 1:1",
			"Joh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (afr)", () => {
		assert.equal(p.parse("Handelinge 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hand. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hand 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (afr)", () => {
		const samples = [
			"Handelinge 1:1",
			"Hand. 1:1",
			"Hand 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (afr)", () => {
		assert.equal(p.parse("Romeine 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (afr)", () => {
		const samples = [
			"Romeine 1:1",
			"Rom. 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (afr)", () => {
		assert.equal(p.parse("1 Korinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Korintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korinthiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Korintiërs 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("I. Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (afr)", () => {
		const samples = [
			"1 Korinthiërs 1:1",
			"1 Korintiërs 1:1",
			"1 Kor. 1:1",
			"1 Kor 1:1",
			"1. Korinthiërs 1:1",
			"1. Korintiërs 1:1",
			"1. Kor. 1:1",
			"1. Kor 1:1",
			"I Korinthiërs 1:1",
			"I Korintiërs 1:1",
			"I Kor. 1:1",
			"I Kor 1:1",
			"I. Korinthiërs 1:1",
			"I. Korintiërs 1:1",
			"I. Kor. 1:1",
			"I. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (afr)", () => {
		assert.equal(p.parse("2 Korinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Korintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korinthiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Korintiërs 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("II. Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (afr)", () => {
		const samples = [
			"2 Korinthiërs 1:1",
			"2 Korintiërs 1:1",
			"2 Kor. 1:1",
			"2 Kor 1:1",
			"2. Korinthiërs 1:1",
			"2. Korintiërs 1:1",
			"2. Kor. 1:1",
			"2. Kor 1:1",
			"II Korinthiërs 1:1",
			"II Korintiërs 1:1",
			"II Kor. 1:1",
			"II Kor 1:1",
			"II. Korinthiërs 1:1",
			"II. Korintiërs 1:1",
			"II. Kor. 1:1",
			"II. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (afr)", () => {
		assert.equal(p.parse("Kolossense 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (afr)", () => {
		const samples = [
			"Kolossense 1:1",
			"Kol. 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (afr)", () => {
		assert.equal(p.parse("Galasiërs 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galásiërs 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (afr)", () => {
		const samples = [
			"Galasiërs 1:1",
			"Galásiërs 1:1",
			"Gal. 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (afr)", () => {
		assert.equal(p.parse("Efesiërs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efésiërs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efés. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (afr)", () => {
		const samples = [
			"Efesiërs 1:1",
			"Efésiërs 1:1",
			"Efés. 1:1",
			"Ef. 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (afr)", () => {
		assert.equal(p.parse("Filippense 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (afr)", () => {
		const samples = [
			"Filippense 1:1",
			"Filip. 1:1",
			"Fil. 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (afr)", () => {
		assert.equal(p.parse("1 Thessalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thessalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tessalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tess. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tessalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tess. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thessalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thessalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tessalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tess. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thessalonicense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thessalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tessalonisense 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tess. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("I. Tess 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (afr)", () => {
		const samples = [
			"1 Thessalonicense 1:1",
			"1 Thessalonisense 1:1",
			"1 Tessalonisense 1:1",
			"1 Tess. 1:1",
			"1 Thes. 1:1",
			"1 Thess 1:1",
			"1 Tess 1:1",
			"1. Thessalonicense 1:1",
			"1. Thessalonisense 1:1",
			"1. Tessalonisense 1:1",
			"1. Tess. 1:1",
			"1. Thes. 1:1",
			"1. Thess 1:1",
			"1. Tess 1:1",
			"I Thessalonicense 1:1",
			"I Thessalonisense 1:1",
			"I Tessalonisense 1:1",
			"I Tess. 1:1",
			"I Thes. 1:1",
			"I Thess 1:1",
			"I Tess 1:1",
			"I. Thessalonicense 1:1",
			"I. Thessalonisense 1:1",
			"I. Tessalonisense 1:1",
			"I. Tess. 1:1",
			"I. Thes. 1:1",
			"I. Thess 1:1",
			"I. Tess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (afr)", () => {
		assert.equal(p.parse("2 Thessalonicense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thessalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tessalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tess. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessalonicense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tessalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tess. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thessalonicense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thessalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tessalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tess. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thessalonicense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thessalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tessalonisense 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tess. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("II. Tess 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (afr)", () => {
		const samples = [
			"2 Thessalonicense 1:1",
			"2 Thessalonisense 1:1",
			"2 Tessalonisense 1:1",
			"2 Tess. 1:1",
			"2 Thes. 1:1",
			"2 Thess 1:1",
			"2 Tess 1:1",
			"2. Thessalonicense 1:1",
			"2. Thessalonisense 1:1",
			"2. Tessalonisense 1:1",
			"2. Tess. 1:1",
			"2. Thes. 1:1",
			"2. Thess 1:1",
			"2. Tess 1:1",
			"II Thessalonicense 1:1",
			"II Thessalonisense 1:1",
			"II Tessalonisense 1:1",
			"II Tess. 1:1",
			"II Thes. 1:1",
			"II Thess 1:1",
			"II Tess 1:1",
			"II. Thessalonicense 1:1",
			"II. Thessalonisense 1:1",
			"II. Tessalonisense 1:1",
			"II. Tess. 1:1",
			"II. Thes. 1:1",
			"II. Thess 1:1",
			"II. Tess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (afr)", () => {
		assert.equal(p.parse("1 Timótheüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timótheüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timótheüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timótheüs 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Timoteus 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("I. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (afr)", () => {
		const samples = [
			"1 Timótheüs 1:1",
			"1 Timoteus 1:1",
			"1 Tim. 1:1",
			"1 Tim 1:1",
			"1. Timótheüs 1:1",
			"1. Timoteus 1:1",
			"1. Tim. 1:1",
			"1. Tim 1:1",
			"I Timótheüs 1:1",
			"I Timoteus 1:1",
			"I Tim. 1:1",
			"I Tim 1:1",
			"I. Timótheüs 1:1",
			"I. Timoteus 1:1",
			"I. Tim. 1:1",
			"I. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (afr)", () => {
		assert.equal(p.parse("2 Timótheüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timótheüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timótheüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timótheüs 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Timoteus 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("II. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (afr)", () => {
		const samples = [
			"2 Timótheüs 1:1",
			"2 Timoteus 1:1",
			"2 Tim. 1:1",
			"2 Tim 1:1",
			"2. Timótheüs 1:1",
			"2. Timoteus 1:1",
			"2. Tim. 1:1",
			"2. Tim 1:1",
			"II Timótheüs 1:1",
			"II Timoteus 1:1",
			"II Tim. 1:1",
			"II Tim 1:1",
			"II. Timótheüs 1:1",
			"II. Timoteus 1:1",
			"II. Tim. 1:1",
			"II. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (afr)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (afr)", () => {
		const samples = [
			"Titus 1:1",
			"Tit. 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (afr)", () => {
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filémon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filém. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (afr)", () => {
		const samples = [
			"Filemon 1:1",
			"Filémon 1:1",
			"Filem. 1:1",
			"Filém. 1:1",
			"Filem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (afr)", () => {
		assert.equal(p.parse("Hebreërs 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebr. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (afr)", () => {
		const samples = [
			"Hebreërs 1:1",
			"Hebr. 1:1",
			"Heb. 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (afr)", () => {
		assert.equal(p.parse("Jakobus 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (afr)", () => {
		const samples = [
			"Jakobus 1:1",
			"Jak. 1:1",
			"Jak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (afr)", () => {
		assert.equal(p.parse("1 Petrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petr. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petr. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Petr. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Petr. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("I. Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (afr)", () => {
		const samples = [
			"1 Petrus 1:1",
			"1 Petr. 1:1",
			"1 Pet. 1:1",
			"1 Pet 1:1",
			"1. Petrus 1:1",
			"1. Petr. 1:1",
			"1. Pet. 1:1",
			"1. Pet 1:1",
			"I Petrus 1:1",
			"I Petr. 1:1",
			"I Pet. 1:1",
			"I Pet 1:1",
			"I. Petrus 1:1",
			"I. Petr. 1:1",
			"I. Pet. 1:1",
			"I. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (afr)", () => {
		assert.equal(p.parse("2 Petrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petr. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petr. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Petrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Petr. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Petr. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("II. Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (afr)", () => {
		const samples = [
			"2 Petrus 1:1",
			"2 Petr. 1:1",
			"2 Pet. 1:1",
			"2 Pet 1:1",
			"2. Petrus 1:1",
			"2. Petr. 1:1",
			"2. Pet. 1:1",
			"2. Pet 1:1",
			"II Petrus 1:1",
			"II Petr. 1:1",
			"II Pet. 1:1",
			"II Pet 1:1",
			"II. Petrus 1:1",
			"II. Petr. 1:1",
			"II. Pet. 1:1",
			"II. Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (afr)", () => {
		assert.equal(p.parse("Judas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (afr)", () => {
		const samples = [
			"Judas 1:1",
			"Jud. 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (afr)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1-2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1–2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1—2").osis(), "Matt.1-Matt.2");
	});
});
describe("Parser helper should handle chapters (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (afr)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 chapter 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle titles (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (afr)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle translations (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (afr)", () => {
		assert.deepEqual(p.parse("Lev 1 (AFR53)").osis_and_translations(), [["Lev.1","AFR53"]]);
		assert.deepEqual(p.parse("Lev 1 (AFR83)").osis_and_translations(), [["Lev.1","AFR83"]]);
		assert.deepEqual(p.parse("Lev 1 (ABA)").osis_and_translations(), [["Lev.1","ABA"]]);
		assert.deepEqual(p.parse("Lev 1 (CAB23)").osis_and_translations(), [["Lev.1","CAB23"]]);
		assert.deepEqual(p.parse("Lev 1 (DB)").osis_and_translations(), [["Lev.1","DB"]]);
		assert.deepEqual(p.parse("Lev 1 (AFR20)").osis_and_translations(), [["Lev.1","AFR20"]]);
		assert.deepEqual(p.parse("Lev 1 (NLV)").osis_and_translations(), [["Lev.1","NLV"]]);
	});
});
describe("Parser helper should handle book ranges (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (afr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johannes - III Johannes").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johannes – III Johannes").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Johannes — III Johannes").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (afr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (afr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
