import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/smb.js";

describe("Localized book Gen (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (smb)", () => {
		assert.equal(p.parse("Muuduko 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Mdk. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (smb)", () => {
		const samples = [
			"Muuduko 1:1",
			"Mdk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (smb)", () => {
		assert.equal(p.parse("Mollurolovomato 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Moll. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (smb)", () => {
		const samples = [
			"Mollurolovomato 1:1",
			"Moll. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (smb)", () => {
		assert.equal(p.parse("Pris Womdo 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Pris. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (smb)", () => {
		const samples = [
			"Pris Womdo 1:1",
			"Pris. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (smb)", () => {
		assert.equal(p.parse("Jagillo 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Jag. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (smb)", () => {
		const samples = [
			"Jagillo 1:1",
			"Jag. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (smb)", () => {
		assert.equal(p.parse("Adodolukuu'nosungiko 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ado. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (smb)", () => {
		const samples = [
			"Adodolukuu'nosungiko 1:1",
			"Ado. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (smb)", () => {
		assert.equal(p.parse("Loowo 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Loo. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (smb)", () => {
		const samples = [
			"Loowo 1:1",
			"Loo. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (smb)", () => {
		assert.equal(p.parse("Joosuuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joos. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (smb)", () => {
		const samples = [
			"Joosuuwa 1:1",
			"Joos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (smb)", () => {
		assert.equal(p.parse("A'mwo Mido Mollomwalokwe 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Mido. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (smb)", () => {
		const samples = [
			"A'mwo Mido Mollomwalokwe 1:1",
			"Mido. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (smb)", () => {
		assert.equal(p.parse("Aisaiya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ais. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (smb)", () => {
		const samples = [
			"Aisaiya 1:1",
			"Ais. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (smb)", () => {
		assert.equal(p.parse("1 Samwel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samwel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (smb)", () => {
		const samples = [
			"1 Samwel 1:1",
			"1. Samwel 1:1",
			"1Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (smb)", () => {
		assert.equal(p.parse("2 Samwel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samwel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (smb)", () => {
		const samples = [
			"2 Samwel 1:1",
			"2. Samwel 1:1",
			"2Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (smb)", () => {
		assert.equal(p.parse("2 A'mwo Aguto Kig 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. A'mwo Aguto Kig 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kig. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (smb)", () => {
		const samples = [
			"2 A'mwo Aguto Kig 1:1",
			"2. A'mwo Aguto Kig 1:1",
			"2Kig. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (smb)", () => {
		assert.equal(p.parse("1 Kuuguudo 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kuuguudo 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Kuu. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (smb)", () => {
		const samples = [
			"1 Kuuguudo 1:1",
			"1. Kuuguudo 1:1",
			"1Kuu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (smb)", () => {
		assert.equal(p.parse("2 Kuuguudo 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kuuguudo 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Kuu. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (smb)", () => {
		const samples = [
			"2 Kuuguudo 1:1",
			"2. Kuuguudo 1:1",
			"2Kuu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (smb)", () => {
		assert.equal(p.parse("Da'buukiyo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Da'bk. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (smb)", () => {
		const samples = [
			"Da'buukiyo 1:1",
			"Da'bk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (smb)", () => {
		assert.equal(p.parse("Jeremaiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (smb)", () => {
		const samples = [
			"Jeremaiya 1:1",
			"Jer. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (smb)", () => {
		assert.equal(p.parse("Hooseya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hoos. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (smb)", () => {
		const samples = [
			"Hooseya 1:1",
			"Hoos. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (smb)", () => {
		assert.equal(p.parse("Joona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jna. 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (smb)", () => {
		const samples = [
			"Joona 1:1",
			"Jna. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (smb)", () => {
		assert.equal(p.parse("Maika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mka. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (smb)", () => {
		const samples = [
			"Maika 1:1",
			"Mka. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (smb)", () => {
		assert.equal(p.parse("Sekoraiya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Sek. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (smb)", () => {
		const samples = [
			"Sekoraiya 1:1",
			"Sek. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (smb)", () => {
		assert.equal(p.parse("Matyuu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (smb)", () => {
		const samples = [
			"Matyuu 1:1",
			"Mt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (smb)", () => {
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (smb)", () => {
		const samples = [
			"Mak 1:1",
			"Mk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (smb)", () => {
		assert.equal(p.parse("Luuk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (smb)", () => {
		const samples = [
			"Luuk 1:1",
			"Lk. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (smb)", () => {
		assert.equal(p.parse("1Jn. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Joon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Joon 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (smb)", () => {
		const samples = [
			"1Jn. 1:1",
			"1 Joon 1:1",
			"1. Joon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (smb)", () => {
		assert.equal(p.parse("2Jn. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Joon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Joon 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (smb)", () => {
		const samples = [
			"2Jn. 1:1",
			"2 Joon 1:1",
			"2. Joon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (smb)", () => {
		assert.equal(p.parse("3 Joon 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jn. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (smb)", () => {
		const samples = [
			"3 Joon 1:1",
			"3Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (smb)", () => {
		assert.equal(p.parse("Joon 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (smb)", () => {
		const samples = [
			"Joon 1:1",
			"Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (smb)", () => {
		assert.equal(p.parse("Kuurotokwe 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Krt. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (smb)", () => {
		const samples = [
			"Kuurotokwe 1:1",
			"Krt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (smb)", () => {
		assert.equal(p.parse("Room 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rm. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (smb)", () => {
		const samples = [
			"Room 1:1",
			"Rm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (smb)", () => {
		assert.equal(p.parse("1 Koorin 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Koorin 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Krn. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (smb)", () => {
		const samples = [
			"1 Koorin 1:1",
			"1. Koorin 1:1",
			"1Krn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (smb)", () => {
		assert.equal(p.parse("2 Koorin 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Koorin 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Krn. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (smb)", () => {
		const samples = [
			"2 Koorin 1:1",
			"2. Koorin 1:1",
			"2Krn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (smb)", () => {
		assert.equal(p.parse("Kooloosi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kls. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (smb)", () => {
		const samples = [
			"Kooloosi 1:1",
			"Kls. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (smb)", () => {
		assert.equal(p.parse("Galesiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (smb)", () => {
		const samples = [
			"Galesiya 1:1",
			"Gal. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (smb)", () => {
		assert.equal(p.parse("Efesos 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (smb)", () => {
		const samples = [
			"Efesos 1:1",
			"Ef. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (smb)", () => {
		assert.equal(p.parse("Filipai 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (smb)", () => {
		const samples = [
			"Filipai 1:1",
			"Flp. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (smb)", () => {
		assert.equal(p.parse("1 Tesaloonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloonaika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Ts. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (smb)", () => {
		const samples = [
			"1 Tesaloonaika 1:1",
			"1. Tesaloonaika 1:1",
			"1Ts. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (smb)", () => {
		assert.equal(p.parse("2 Tesaloonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloonaika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Ts. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (smb)", () => {
		const samples = [
			"2 Tesaloonaika 1:1",
			"2. Tesaloonaika 1:1",
			"2Ts. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (smb)", () => {
		assert.equal(p.parse("1 Timooti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timooti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tm. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (smb)", () => {
		const samples = [
			"1 Timooti 1:1",
			"1. Timooti 1:1",
			"1Tm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (smb)", () => {
		assert.equal(p.parse("2 Timooti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timooti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tm. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (smb)", () => {
		const samples = [
			"2 Timooti 1:1",
			"2. Timooti 1:1",
			"2Tm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (smb)", () => {
		assert.equal(p.parse("Taitos 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tai. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (smb)", () => {
		const samples = [
			"Taitos 1:1",
			"Tai. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (smb)", () => {
		assert.equal(p.parse("Filemoon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (smb)", () => {
		const samples = [
			"Filemoon 1:1",
			"Flm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (smb)", () => {
		assert.equal(p.parse("Hibruu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hib. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (smb)", () => {
		const samples = [
			"Hibruu 1:1",
			"Hib. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (smb)", () => {
		assert.equal(p.parse("Jems 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jms. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (smb)", () => {
		const samples = [
			"Jems 1:1",
			"Jms. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (smb)", () => {
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pt. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (smb)", () => {
		const samples = [
			"1 Pita 1:1",
			"1. Pita 1:1",
			"1Pt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (smb)", () => {
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pt. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (smb)", () => {
		const samples = [
			"2 Pita 1:1",
			"2. Pita 1:1",
			"2Pt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (smb)", () => {
		assert.equal(p.parse("Juut 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jt. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (smb)", () => {
		const samples = [
			"Juut 1:1",
			"Jt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (smb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (smb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn. - 3 Joon").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn. – 3 Joon").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jn. — 3 Joon").osis(), "1John.1-3John.1");
	});
});
