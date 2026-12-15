import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/sbl.js";

describe("Localized book Rev (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (sbl)", () => {
		assert.equal(p.parse("Impatnag 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Imp 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (sbl)", () => {
		const samples = [
			"Impatnag 1:1",
			"Imp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (sbl)", () => {
		assert.equal(p.parse("Kawkanta 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Kaw 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (sbl)", () => {
		const samples = [
			"Kawkanta 1:1",
			"Kaw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (sbl)", () => {
		assert.equal(p.parse("Kawkahalita-an 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Kawn 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (sbl)", () => {
		const samples = [
			"Kawkahalita-an 1:1",
			"Kawn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (sbl)", () => {
		assert.equal(p.parse("Matiyo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (sbl)", () => {
		const samples = [
			"Matiyo 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (sbl)", () => {
		assert.equal(p.parse("Markos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (sbl)", () => {
		const samples = [
			"Markos 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (sbl)", () => {
		assert.equal(p.parse("Lokas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lok 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (sbl)", () => {
		const samples = [
			"Lokas 1:1",
			"Lok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (sbl)", () => {
		assert.equal(p.parse("1 Howan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ho 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Howan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ho 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (sbl)", () => {
		const samples = [
			"1 Howan 1:1",
			"1 Ho 1:1",
			"1. Howan 1:1",
			"1. Ho 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (sbl)", () => {
		assert.equal(p.parse("2 Howan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ho 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Howan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ho 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (sbl)", () => {
		const samples = [
			"2 Howan 1:1",
			"2 Ho 1:1",
			"2. Howan 1:1",
			"2. Ho 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (sbl)", () => {
		assert.equal(p.parse("3 Howan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ho 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Howan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ho 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (sbl)", () => {
		const samples = [
			"3 Howan 1:1",
			"3 Ho 1:1",
			"3. Howan 1:1",
			"3. Ho 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (sbl)", () => {
		assert.equal(p.parse("Howan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("How 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (sbl)", () => {
		const samples = [
			"Howan 1:1",
			"How 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (sbl)", () => {
		assert.equal(p.parse("Gawgawà 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gaw 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (sbl)", () => {
		const samples = [
			"Gawgawà 1:1",
			"Gaw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (sbl)", () => {
		assert.equal(p.parse("Roma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (sbl)", () => {
		const samples = [
			"Roma 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (sbl)", () => {
		assert.equal(p.parse("1 Korinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Ko 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Ko 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (sbl)", () => {
		const samples = [
			"1 Korinto 1:1",
			"1 Ko 1:1",
			"1. Korinto 1:1",
			"1. Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (sbl)", () => {
		assert.equal(p.parse("2 Korinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Ko 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (sbl)", () => {
		const samples = [
			"2 Korinto 1:1",
			"2 Ko 1:1",
			"2. Korinto 1:1",
			"2. Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (sbl)", () => {
		assert.equal(p.parse("Kolosas 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (sbl)", () => {
		const samples = [
			"Kolosas 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (sbl)", () => {
		assert.equal(p.parse("Galasya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (sbl)", () => {
		const samples = [
			"Galasya 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (sbl)", () => {
		assert.equal(p.parse("Ipiso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ipi 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (sbl)", () => {
		const samples = [
			"Ipiso 1:1",
			"Ipi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (sbl)", () => {
		assert.equal(p.parse("Pilipos 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Plp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (sbl)", () => {
		const samples = [
			"Pilipos 1:1",
			"Plp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (sbl)", () => {
		assert.equal(p.parse("1 Tisalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tis 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tisalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tis 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (sbl)", () => {
		const samples = [
			"1 Tisalonika 1:1",
			"1 Tis 1:1",
			"1. Tisalonika 1:1",
			"1. Tis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (sbl)", () => {
		assert.equal(p.parse("2 Tisalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tis 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tisalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tis 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (sbl)", () => {
		const samples = [
			"2 Tisalonika 1:1",
			"2 Tis 1:1",
			"2. Tisalonika 1:1",
			"2. Tis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (sbl)", () => {
		assert.equal(p.parse("1 Timotiyo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotiyo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (sbl)", () => {
		const samples = [
			"1 Timotiyo 1:1",
			"1 Tim 1:1",
			"1. Timotiyo 1:1",
			"1. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (sbl)", () => {
		assert.equal(p.parse("2 Timotiyo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotiyo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (sbl)", () => {
		const samples = [
			"2 Timotiyo 1:1",
			"2 Tim 1:1",
			"2. Timotiyo 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (sbl)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (sbl)", () => {
		const samples = [
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (sbl)", () => {
		assert.equal(p.parse("Pilimon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Plm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (sbl)", () => {
		const samples = [
			"Pilimon 1:1",
			"Plm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (sbl)", () => {
		assert.equal(p.parse("Hibriyo 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hib 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (sbl)", () => {
		const samples = [
			"Hibriyo 1:1",
			"Hib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (sbl)", () => {
		assert.equal(p.parse("Santiyago 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("San 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (sbl)", () => {
		const samples = [
			"Santiyago 1:1",
			"San 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (sbl)", () => {
		assert.equal(p.parse("1 Pidro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pidro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (sbl)", () => {
		const samples = [
			"1 Pidro 1:1",
			"1 Pi 1:1",
			"1. Pidro 1:1",
			"1. Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (sbl)", () => {
		assert.equal(p.parse("2 Pidro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pidro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (sbl)", () => {
		const samples = [
			"2 Pidro 1:1",
			"2 Pi 1:1",
			"2. Pidro 1:1",
			"2. Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (sbl)", () => {
		assert.equal(p.parse("Hodas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Hod 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (sbl)", () => {
		const samples = [
			"Hodas 1:1",
			"Hod 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (sbl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (sbl)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Howan - 3 Howan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Howan – 3 Howan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Howan — 3 Howan").osis(), "1John.1-3John.1");
	});
});
