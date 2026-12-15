import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/zyb.js";

describe("Localized book Gen (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (zyb)", () => {
		assert.equal(p.parse("Lizsij dih Gaihcij 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ldg 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (zyb)", () => {
		const samples = [
			"Lizsij dih Gaihcij 1:1",
			"Ldg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (zyb)", () => {
		assert.equal(p.parse("Ok Ngaihgiz 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ong 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (zyb)", () => {
		const samples = [
			"Ok Ngaihgiz 1:1",
			"Ong 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (zyb)", () => {
		assert.equal(p.parse("Gihduz Hawj Vunz Rox 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ghv 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (zyb)", () => {
		const samples = [
			"Gihduz Hawj Vunz Rox 1:1",
			"Ghv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (zyb)", () => {
		assert.equal(p.parse("Geiq Luqdwz 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Lud 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (zyb)", () => {
		const samples = [
			"Geiq Luqdwz 1:1",
			"Lud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (zyb)", () => {
		assert.equal(p.parse("Yoznaz Saw 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yns 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (zyb)", () => {
		const samples = [
			"Yoznaz Saw 1:1",
			"Yns 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (zyb)", () => {
		assert.equal(p.parse("Majdaiq Saw 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mds 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (zyb)", () => {
		const samples = [
			"Majdaiq Saw 1:1",
			"Mds 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (zyb)", () => {
		assert.equal(p.parse("Majgoj Saw 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mgs 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (zyb)", () => {
		const samples = [
			"Majgoj Saw 1:1",
			"Mgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (zyb)", () => {
		assert.equal(p.parse("Luqgyah Saw 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lgs 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (zyb)", () => {
		const samples = [
			"Luqgyah Saw 1:1",
			"Lgs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (zyb)", () => {
		assert.equal(p.parse("Yozhanq It 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Yh1 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (zyb)", () => {
		const samples = [
			"Yozhanq It 1:1",
			"Yh1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (zyb)", () => {
		assert.equal(p.parse("Yozhanq Ngeih 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Yh2 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (zyb)", () => {
		const samples = [
			"Yozhanq Ngeih 1:1",
			"Yh2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (zyb)", () => {
		assert.equal(p.parse("Yozhanq Sam 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Yh3 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (zyb)", () => {
		const samples = [
			"Yozhanq Sam 1:1",
			"Yh3 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (zyb)", () => {
		assert.equal(p.parse("Yozhanq Saw 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yhs 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (zyb)", () => {
		const samples = [
			"Yozhanq Saw 1:1",
			"Yhs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (zyb)", () => {
		assert.equal(p.parse("Geiq Dwzbaijyienz 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Dby 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (zyb)", () => {
		const samples = [
			"Geiq Dwzbaijyienz 1:1",
			"Dby 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (zyb)", () => {
		assert.equal(p.parse("Lozmaj Saw 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Lms 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (zyb)", () => {
		const samples = [
			"Lozmaj Saw 1:1",
			"Lms 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (zyb)", () => {
		assert.equal(p.parse("Gohlimzdoh It 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Go1 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (zyb)", () => {
		const samples = [
			"Gohlimzdoh It 1:1",
			"Go1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (zyb)", () => {
		assert.equal(p.parse("Gohlimzdoh Ngeih 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Go2 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (zyb)", () => {
		const samples = [
			"Gohlimzdoh Ngeih 1:1",
			"Go2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (zyb)", () => {
		assert.equal(p.parse("Gohlozsih Saw 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Gls 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (zyb)", () => {
		const samples = [
			"Gohlozsih Saw 1:1",
			"Gls 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (zyb)", () => {
		assert.equal(p.parse("Gyahlahdaiq Saw 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gld 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (zyb)", () => {
		const samples = [
			"Gyahlahdaiq Saw 1:1",
			"Gld 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (zyb)", () => {
		assert.equal(p.parse("Hijfuzsoj Saw 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Hfs 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (zyb)", () => {
		const samples = [
			"Hijfuzsoj Saw 1:1",
			"Hfs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (zyb)", () => {
		assert.equal(p.parse("Feihlizbij Saw 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flb 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (zyb)", () => {
		const samples = [
			"Feihlizbij Saw 1:1",
			"Flb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (zyb)", () => {
		assert.equal(p.parse("Dezsajloznizgyah It 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("De1 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (zyb)", () => {
		const samples = [
			"Dezsajloznizgyah It 1:1",
			"De1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (zyb)", () => {
		assert.equal(p.parse("Dezsajloznizgyah Ngeih 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("De2 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (zyb)", () => {
		const samples = [
			"Dezsajloznizgyah Ngeih 1:1",
			"De2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (zyb)", () => {
		assert.equal(p.parse("Dizmohdaiq It 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Di1 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (zyb)", () => {
		const samples = [
			"Dizmohdaiq It 1:1",
			"Di1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (zyb)", () => {
		assert.equal(p.parse("Dizmohdaiq Ngeih 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Di2 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (zyb)", () => {
		const samples = [
			"Dizmohdaiq Ngeih 1:1",
			"Di2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (zyb)", () => {
		assert.equal(p.parse("Dizdoh Saw 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Dds 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (zyb)", () => {
		const samples = [
			"Dizdoh Saw 1:1",
			"Dds 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (zyb)", () => {
		assert.equal(p.parse("Feihliqmaenz Saw 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (zyb)", () => {
		const samples = [
			"Feihliqmaenz Saw 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (zyb)", () => {
		assert.equal(p.parse("Hihbwzlaiz Saw 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hbl 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (zyb)", () => {
		const samples = [
			"Hihbwzlaiz Saw 1:1",
			"Hbl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (zyb)", () => {
		assert.equal(p.parse("Yajgoz Saw 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ygs 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (zyb)", () => {
		const samples = [
			"Yajgoz Saw 1:1",
			"Ygs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (zyb)", () => {
		assert.equal(p.parse("Bijdwz It 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Bd1 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (zyb)", () => {
		const samples = [
			"Bijdwz It 1:1",
			"Bd1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (zyb)", () => {
		assert.equal(p.parse("Bijdwz Ngeih 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Bd2 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (zyb)", () => {
		const samples = [
			"Bijdwz Ngeih 1:1",
			"Bd2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (zyb)", () => {
		assert.equal(p.parse("Youzdaq Saw 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yds 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (zyb)", () => {
		const samples = [
			"Youzdaq Saw 1:1",
			"Yds 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (zyb)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (zyb)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yozhanq It - Yozhanq Sam").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yozhanq It – Yozhanq Sam").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yozhanq It — Yozhanq Sam").osis(), "1John.1-3John.1");
	});
});
