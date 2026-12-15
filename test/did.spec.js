import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/did.js";

describe("Localized book Gen (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (did)", () => {
		assert.equal(p.parse("ꞌThianaattõ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Tt 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (did)", () => {
		const samples = [
			"ꞌThianaattõ 1:1",
			"Tt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (did)", () => {
		assert.equal(p.parse("Luugithõõ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Lg 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (did)", () => {
		const samples = [
			"Luugithõõ 1:1",
			"Lg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (did)", () => {
		assert.equal(p.parse("Terethiinit 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Te 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (did)", () => {
		const samples = [
			"Terethiinit 1:1",
			"Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (did)", () => {
		assert.equal(p.parse("ꞌRuuth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ru 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (did)", () => {
		const samples = [
			"ꞌRuuth 1:1",
			"Ru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (did)", () => {
		assert.equal(p.parse("Yõõna 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Ya 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (did)", () => {
		const samples = [
			"Yõõna 1:1",
			"Ya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (did)", () => {
		assert.equal(p.parse("Maatteeo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (did)", () => {
		const samples = [
			"Maatteeo 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (did)", () => {
		assert.equal(p.parse("Maarko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (did)", () => {
		const samples = [
			"Maarko 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (did)", () => {
		assert.equal(p.parse("ꞌLuuka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (did)", () => {
		const samples = [
			"ꞌLuuka 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (did)", () => {
		assert.equal(p.parse("1Yn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yõaannẽ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yõaannẽ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (did)", () => {
		const samples = [
			"1Yn 1:1",
			"1 Yõaannẽ 1:1",
			"1. Yõaannẽ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (did)", () => {
		assert.equal(p.parse("2Yn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yõaannẽ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yõaannẽ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (did)", () => {
		const samples = [
			"2Yn 1:1",
			"2 Yõaannẽ 1:1",
			"2. Yõaannẽ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (did)", () => {
		assert.equal(p.parse("3 Yõaannẽ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (did)", () => {
		const samples = [
			"3 Yõaannẽ 1:1",
			"3Yn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (did)", () => {
		assert.equal(p.parse("Yõaannẽ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (did)", () => {
		const samples = [
			"Yõaannẽ 1:1",
			"Yn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (did)", () => {
		assert.equal(p.parse("Dtiicanĩ cĩg ꞌThooyyiahu 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Dh 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (did)", () => {
		const samples = [
			"Dtiicanĩ cĩg ꞌThooyyiahu 1:1",
			"Dh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (did)", () => {
		assert.equal(p.parse("ꞌRooma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (did)", () => {
		const samples = [
			"ꞌRooma 1:1",
			"Rm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (did)", () => {
		assert.equal(p.parse("1 Korinthia 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinthia 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ka 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (did)", () => {
		const samples = [
			"1 Korinthia 1:1",
			"1. Korinthia 1:1",
			"1Ka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (did)", () => {
		assert.equal(p.parse("2 Korinthia 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinthia 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ka 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (did)", () => {
		const samples = [
			"2 Korinthia 1:1",
			"2. Korinthia 1:1",
			"2Ka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (did)", () => {
		assert.equal(p.parse("Kolooꞌthe 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Ke 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (did)", () => {
		const samples = [
			"Kolooꞌthe 1:1",
			"Ke 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (did)", () => {
		assert.equal(p.parse("ꞌGalaaꞌthia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ga 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (did)", () => {
		const samples = [
			"ꞌGalaaꞌthia 1:1",
			"Ga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (did)", () => {
		assert.equal(p.parse("Eevvetho 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ev 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (did)", () => {
		const samples = [
			"Eevvetho 1:1",
			"Ev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (did)", () => {
		assert.equal(p.parse("Pilippi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (did)", () => {
		const samples = [
			"Pilippi 1:1",
			"Pp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (did)", () => {
		assert.equal(p.parse("1 Tẽꞌthaloonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tẽꞌthaloonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Th 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (did)", () => {
		const samples = [
			"1 Tẽꞌthaloonika 1:1",
			"1. Tẽꞌthaloonika 1:1",
			"1Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (did)", () => {
		assert.equal(p.parse("2 Tẽꞌthaloonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tẽꞌthaloonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Th 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (did)", () => {
		const samples = [
			"2 Tẽꞌthaloonika 1:1",
			"2. Tẽꞌthaloonika 1:1",
			"2Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (did)", () => {
		assert.equal(p.parse("1 Timotteeo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotteeo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (did)", () => {
		const samples = [
			"1 Timotteeo 1:1",
			"1. Timotteeo 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (did)", () => {
		assert.equal(p.parse("2 Timotteeo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotteeo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (did)", () => {
		const samples = [
			"2 Timotteeo 1:1",
			"2. Timotteeo 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (did)", () => {
		assert.equal(p.parse("Tiito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (did)", () => {
		const samples = [
			"Tiito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (did)", () => {
		assert.equal(p.parse("Vilõmẽẽnõ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Vi 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (did)", () => {
		const samples = [
			"Vilõmẽẽnõ 1:1",
			"Vi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (did)", () => {
		assert.equal(p.parse("Ebereei 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (did)", () => {
		const samples = [
			"Ebereei 1:1",
			"Eb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (did)", () => {
		assert.equal(p.parse("ꞌJeemith 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jm 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (did)", () => {
		const samples = [
			"ꞌJeemith 1:1",
			"Jm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (did)", () => {
		assert.equal(p.parse("1 Pẽẽtũrũ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pẽẽtũrũ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pt 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (did)", () => {
		const samples = [
			"1 Pẽẽtũrũ 1:1",
			"1. Pẽẽtũrũ 1:1",
			"1Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (did)", () => {
		assert.equal(p.parse("2 Pẽẽtũrũ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pẽẽtũrũ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pt 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (did)", () => {
		const samples = [
			"2 Pẽẽtũrũ 1:1",
			"2. Pẽẽtũrũ 1:1",
			"2Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (did)", () => {
		assert.equal(p.parse("ꞌJuud 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (did)", () => {
		const samples = [
			"ꞌJuud 1:1",
			"Jd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (did)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (did)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yn - 3 Yõaannẽ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yn – 3 Yõaannẽ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yn — 3 Yõaannẽ").osis(), "1John.1-3John.1");
	});
});
