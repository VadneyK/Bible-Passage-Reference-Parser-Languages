import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/dyu.js";

describe("Localized book Gen (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (dyu)", () => {
		assert.equal(p.parse("Damina 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Kod 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (dyu)", () => {
		const samples = [
			"Damina 1:1",
			"Kod 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (dyu)", () => {
		assert.equal(p.parse("Bɔri 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Bɔk 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (dyu)", () => {
		const samples = [
			"Bɔri 1:1",
			"Bɔk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (dyu)", () => {
		assert.equal(p.parse("Bɛli Ka Kitabu 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (dyu)", () => {
		const samples = [
			"Bɛli Ka Kitabu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (dyu)", () => {
		assert.equal(p.parse("Sarakalasebagaw 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Sar 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (dyu)", () => {
		const samples = [
			"Sarakalasebagaw 1:1",
			"Sar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (dyu)", () => {
		assert.equal(p.parse("Jateri 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kok 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (dyu)", () => {
		const samples = [
			"Jateri 1:1",
			"Kok 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (dyu)", () => {
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (dyu)", () => {
		const samples = [
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (dyu)", () => {
		assert.equal(p.parse("Lɔn 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (dyu)", () => {
		const samples = [
			"Lɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (dyu)", () => {
		assert.equal(p.parse("Kasikan 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Dusu 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (dyu)", () => {
		const samples = [
			"Kasikan 1:1",
			"Dusu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (dyu)", () => {
		assert.equal(p.parse("Zeb 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (dyu)", () => {
		const samples = [
			"Zeb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (dyu)", () => {
		assert.equal(p.parse("Yirali 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Yirari 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Yir 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (dyu)", () => {
		const samples = [
			"Yirali 1:1",
			"Yirari 1:1",
			"Yir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (dyu)", () => {
		assert.equal(p.parse("Sariya 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Sad 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (dyu)", () => {
		const samples = [
			"Sariya 1:1",
			"Sad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (dyu)", () => {
		assert.equal(p.parse("Yosuwe 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Zoz 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (dyu)", () => {
		const samples = [
			"Yosuwe 1:1",
			"Zoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (dyu)", () => {
		assert.equal(p.parse("Kititigɛbagaw 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Cɛf 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (dyu)", () => {
		const samples = [
			"Kititigɛbagaw 1:1",
			"Cɛf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (dyu)", () => {
		assert.equal(p.parse("Ruti 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Uru 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (dyu)", () => {
		const samples = [
			"Ruti 1:1",
			"Uru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (dyu)", () => {
		assert.equal(p.parse("Ezayi 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Eza 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (dyu)", () => {
		const samples = [
			"Ezayi 1:1",
			"Eza 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (dyu)", () => {
		assert.equal(p.parse("Samawilu fɔlɔ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Sam fɔlɔ 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (dyu)", () => {
		const samples = [
			"Samawilu fɔlɔ 1:1",
			"Sam fɔlɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (dyu)", () => {
		assert.equal(p.parse("Samawilu flanan 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Sam 2nan 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (dyu)", () => {
		const samples = [
			"Samawilu flanan 1:1",
			"Sam 2nan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (dyu)", () => {
		assert.equal(p.parse("Masacɛw fɔlɔ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Mas fɔlɔ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (dyu)", () => {
		const samples = [
			"Masacɛw fɔlɔ 1:1",
			"Mas fɔlɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (dyu)", () => {
		assert.equal(p.parse("Masacɛw flanan 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Mas 2nan 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (dyu)", () => {
		const samples = [
			"Masacɛw flanan 1:1",
			"Mas 2nan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (dyu)", () => {
		assert.equal(p.parse("Kibaroyaw fɔlɔ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Lok fɔlɔ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (dyu)", () => {
		const samples = [
			"Kibaroyaw fɔlɔ 1:1",
			"Lok fɔlɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (dyu)", () => {
		assert.equal(p.parse("Kibaroyaw flanan 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Lok 2nan 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (dyu)", () => {
		const samples = [
			"Kibaroyaw flanan 1:1",
			"Lok 2nan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (dyu)", () => {
		assert.equal(p.parse("Ɛsidarasi 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ɛsi 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (dyu)", () => {
		const samples = [
			"Ɛsidarasi 1:1",
			"Ɛsi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (dyu)", () => {
		assert.equal(p.parse("Nehemi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nee 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (dyu)", () => {
		const samples = [
			"Nehemi 1:1",
			"Nee 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (dyu)", () => {
		assert.equal(p.parse("Ayuba 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Zɔbu 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (dyu)", () => {
		const samples = [
			"Ayuba 1:1",
			"Zɔbu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (dyu)", () => {
		assert.equal(p.parse("Zaburuw 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Zaburu 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Dal 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (dyu)", () => {
		const samples = [
			"Zaburuw 1:1",
			"Zaburu 1:1",
			"Dal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (dyu)", () => {
		assert.equal(p.parse("Zanaw 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Tal 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (dyu)", () => {
		const samples = [
			"Zanaw 1:1",
			"Tal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (dyu)", () => {
		assert.equal(p.parse("Waajurikɛbaga 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Waa 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (dyu)", () => {
		const samples = [
			"Waajurikɛbaga 1:1",
			"Waa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (dyu)", () => {
		assert.equal(p.parse("Dɔnkiriw 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Dus 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (dyu)", () => {
		const samples = [
			"Dɔnkiriw 1:1",
			"Dus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (dyu)", () => {
		assert.equal(p.parse("Yeremi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Zer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (dyu)", () => {
		const samples = [
			"Yeremi 1:1",
			"Zer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (dyu)", () => {
		assert.equal(p.parse("Ezekiyɛli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eze 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (dyu)", () => {
		const samples = [
			"Ezekiyɛli 1:1",
			"Eze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (dyu)", () => {
		assert.equal(p.parse("Daniyɛli 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (dyu)", () => {
		const samples = [
			"Daniyɛli 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (dyu)", () => {
		assert.equal(p.parse("Oze 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (dyu)", () => {
		const samples = [
			"Oze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (dyu)", () => {
		assert.equal(p.parse("Yowɛli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Zow 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (dyu)", () => {
		const samples = [
			"Yowɛli 1:1",
			"Zow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (dyu)", () => {
		assert.equal(p.parse("Amɔsi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amɔ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (dyu)", () => {
		const samples = [
			"Amɔsi 1:1",
			"Amɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (dyu)", () => {
		assert.equal(p.parse("Abidiyasi 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abu 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (dyu)", () => {
		const samples = [
			"Abidiyasi 1:1",
			"Abu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (dyu)", () => {
		assert.equal(p.parse("Yunusu 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Zon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (dyu)", () => {
		const samples = [
			"Yunusu 1:1",
			"Zon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (dyu)", () => {
		assert.equal(p.parse("Mise 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (dyu)", () => {
		const samples = [
			"Mise 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (dyu)", () => {
		assert.equal(p.parse("Nahɔmu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naw 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (dyu)", () => {
		const samples = [
			"Nahɔmu 1:1",
			"Naw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (dyu)", () => {
		assert.equal(p.parse("Habakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Aba 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (dyu)", () => {
		const samples = [
			"Habakuki 1:1",
			"Aba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (dyu)", () => {
		assert.equal(p.parse("Sofoni 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (dyu)", () => {
		const samples = [
			"Sofoni 1:1",
			"Sof 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (dyu)", () => {
		assert.equal(p.parse("Hagize 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Aze 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (dyu)", () => {
		const samples = [
			"Hagize 1:1",
			"Aze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (dyu)", () => {
		assert.equal(p.parse("Jakariya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (dyu)", () => {
		const samples = [
			"Jakariya 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (dyu)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (dyu)", () => {
		const samples = [
			"Malaki 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (dyu)", () => {
		assert.equal(p.parse("Matiyo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matiyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (dyu)", () => {
		const samples = [
			"Matiyo 1:1",
			"Matiyu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (dyu)", () => {
		assert.equal(p.parse("Marika 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mariki 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (dyu)", () => {
		const samples = [
			"Marika 1:1",
			"Mariki 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (dyu)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (dyu)", () => {
		const samples = [
			"Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (dyu)", () => {
		assert.equal(p.parse("Yuhana fɔlɔ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Zan fɔlɔ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (dyu)", () => {
		const samples = [
			"Yuhana fɔlɔ 1:1",
			"Zan fɔlɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (dyu)", () => {
		assert.equal(p.parse("Yuhana flanan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Zan Filanan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Zan 2nan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (dyu)", () => {
		const samples = [
			"Yuhana flanan 1:1",
			"Zan Filanan 1:1",
			"Zan 2nan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (dyu)", () => {
		assert.equal(p.parse("Yuhana sabanan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Zan Sabanan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Zan 3nan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (dyu)", () => {
		const samples = [
			"Yuhana sabanan 1:1",
			"Zan Sabanan 1:1",
			"Zan 3nan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (dyu)", () => {
		assert.equal(p.parse("Yuhana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Zan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (dyu)", () => {
		const samples = [
			"Yuhana 1:1",
			"Zan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (dyu)", () => {
		assert.equal(p.parse("Kɛwalew 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kɛwaliw 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kɛw 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (dyu)", () => {
		const samples = [
			"Kɛwalew 1:1",
			"Kɛwaliw 1:1",
			"Kɛw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (dyu)", () => {
		assert.equal(p.parse("Ɔrɔmukaw 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rɔmukaw 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ɔrɔ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (dyu)", () => {
		const samples = [
			"Ɔrɔmukaw 1:1",
			"Rɔmukaw 1:1",
			"Ɔrɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (dyu)", () => {
		assert.equal(p.parse("Korɛntikaw fɔlɔ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kor fɔlɔ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (dyu)", () => {
		const samples = [
			"Korɛntikaw fɔlɔ 1:1",
			"Kor fɔlɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (dyu)", () => {
		assert.equal(p.parse("Korɛntikaw Filanan 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Korɛntikaw flanan 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Kor 2nan 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (dyu)", () => {
		const samples = [
			"Korɛntikaw Filanan 1:1",
			"Korɛntikaw flanan 1:1",
			"Kor 2nan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (dyu)", () => {
		assert.equal(p.parse("Kɔlɔsikaw 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kɔl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (dyu)", () => {
		const samples = [
			"Kɔlɔsikaw 1:1",
			"Kɔl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (dyu)", () => {
		assert.equal(p.parse("Galasikaw 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatikaw 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (dyu)", () => {
		const samples = [
			"Galasikaw 1:1",
			"Galatikaw 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (dyu)", () => {
		assert.equal(p.parse("Efɛzikaw 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛfɛsikaw 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (dyu)", () => {
		const samples = [
			"Efɛzikaw 1:1",
			"Ɛfɛsikaw 1:1",
			"Efɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (dyu)", () => {
		assert.equal(p.parse("Filipikaw 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (dyu)", () => {
		const samples = [
			"Filipikaw 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (dyu)", () => {
		assert.equal(p.parse("Tesalonikikaw fɔlɔ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tesalonikaw Fɔlɔ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tes fɔlɔ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (dyu)", () => {
		const samples = [
			"Tesalonikikaw fɔlɔ 1:1",
			"Tesalonikaw Fɔlɔ 1:1",
			"Tes fɔlɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (dyu)", () => {
		assert.equal(p.parse("Tesalonikikaw flanan 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tesalonikaw Filanan 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tes Filanan 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tes 2nan 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (dyu)", () => {
		const samples = [
			"Tesalonikikaw flanan 1:1",
			"Tesalonikaw Filanan 1:1",
			"Tes Filanan 1:1",
			"Tes 2nan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (dyu)", () => {
		assert.equal(p.parse("Timote fɔlɔ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Tim fɔlɔ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (dyu)", () => {
		const samples = [
			"Timote fɔlɔ 1:1",
			"Tim fɔlɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (dyu)", () => {
		assert.equal(p.parse("Timote Filanan 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Timote flanan 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Tim 2nan 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (dyu)", () => {
		const samples = [
			"Timote Filanan 1:1",
			"Timote flanan 1:1",
			"Tim 2nan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (dyu)", () => {
		assert.equal(p.parse("Tite 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titi 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (dyu)", () => {
		const samples = [
			"Tite 1:1",
			"Titi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (dyu)", () => {
		assert.equal(p.parse("Filemɔn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (dyu)", () => {
		const samples = [
			"Filemɔn 1:1",
			"File 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (dyu)", () => {
		assert.equal(p.parse("Heburuw 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eburuw 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (dyu)", () => {
		const samples = [
			"Heburuw 1:1",
			"Eburuw 1:1",
			"Ebu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (dyu)", () => {
		assert.equal(p.parse("Yakuba 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Zaki 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (dyu)", () => {
		const samples = [
			"Yakuba 1:1",
			"Zaki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (dyu)", () => {
		assert.equal(p.parse("Piyɛri fɔlɔ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Piy fɔlɔ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (dyu)", () => {
		const samples = [
			"Piyɛri fɔlɔ 1:1",
			"Piy fɔlɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (dyu)", () => {
		assert.equal(p.parse("Piyɛri Filanan 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Piyɛri flanan 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Piy Filanan 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Piy 2nan 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (dyu)", () => {
		const samples = [
			"Piyɛri Filanan 1:1",
			"Piyɛri flanan 1:1",
			"Piy Filanan 1:1",
			"Piy 2nan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (dyu)", () => {
		assert.equal(p.parse("Zude 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (dyu)", () => {
		const samples = [
			"Zude 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (dyu)", () => {
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (dyu)", () => {
		const samples = [
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (dyu)", () => {
		assert.equal(p.parse("Zud 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (dyu)", () => {
		const samples = [
			"Zud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (dyu)", () => {
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (dyu)", () => {
		const samples = [
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (dyu)", () => {
		assert.equal(p.parse("Suzani Ka Koo 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (dyu)", () => {
		const samples = [
			"Suzani Ka Koo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (dyu)", () => {
		assert.equal(p.parse("Makabew Fɔlɔ 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Mak fɔlɔ 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (dyu)", () => {
		const samples = [
			"Makabew Fɔlɔ 1:1",
			"Mak fɔlɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (dyu)", () => {
		assert.equal(p.parse("Makabew Filanan 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Mak 2nan 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (dyu)", () => {
		const samples = [
			"Makabew Filanan 1:1",
			"Mak 2nan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (dyu)", () => {
		assert.equal(p.parse("Ɛst gir 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (dyu)", () => {
		const samples = [
			"Ɛst gir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (dyu)", () => {
		assert.equal(p.parse("Ɛsitɛri 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ɛst 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (dyu)", () => {
		const samples = [
			"Ɛsitɛri 1:1",
			"Ɛst 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (dyu)", () => {
		assert.equal(p.parse("Daniyɛli, girɛkikan na (PrAzar) 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (dyu)", () => {
		const samples = [
			"Daniyɛli, girɛkikan na (PrAzar) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (dyu)", () => {
		assert.equal(p.parse("Daniyɛli, girɛkikan na (SgThree) 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (dyu)", () => {
		const samples = [
			"Daniyɛli, girɛkikan na (SgThree) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (dyu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (dyu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yuhana fɔlɔ - Yuhana sabanan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yuhana fɔlɔ – Yuhana sabanan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yuhana fɔlɔ — Yuhana sabanan").osis(), "1John.1-3John.1");
	});
});
