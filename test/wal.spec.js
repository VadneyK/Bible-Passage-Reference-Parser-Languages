import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/wal.js";

describe("Localized book Gen (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (wal)", () => {
		assert.equal(p.parse("Doomettaabaa 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Dom 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (wal)", () => {
		const samples = [
			"Doomettaabaa 1:1",
			"Dom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (wal)", () => {
		assert.equal(p.parse("Kessaabaa 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kess 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (wal)", () => {
		const samples = [
			"Kessaabaa 1:1",
			"Kess 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (wal)", () => {
		assert.equal(p.parse("Wogaabaa 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Wog 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (wal)", () => {
		const samples = [
			"Wogaabaa 1:1",
			"Wog 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (wal)", () => {
		assert.equal(p.parse("Qoodaabaa 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Qod 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (wal)", () => {
		const samples = [
			"Qoodaabaa 1:1",
			"Qod 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (wal)", () => {
		assert.equal(p.parse("Ermmaasa Zilaassaa 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ErmZ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (wal)", () => {
		const samples = [
			"Ermmaasa Zilaassaa 1:1",
			"Lam 1:1",
			"ErmZ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (wal)", () => {
		assert.equal(p.parse("Ajjuutaa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Aju 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (wal)", () => {
		const samples = [
			"Ajjuutaa 1:1",
			"Aju 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (wal)", () => {
		assert.equal(p.parse("Zaarettido Wogaa 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ZarW 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (wal)", () => {
		const samples = [
			"Zaarettido Wogaa 1:1",
			"ZarW 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (wal)", () => {
		assert.equal(p.parse("Yaasu Maxaafaa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yas 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yaasu 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (wal)", () => {
		const samples = [
			"Yaasu Maxaafaa 1:1",
			"Yas 1:1",
			"Yaasu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (wal)", () => {
		assert.equal(p.parse("Daannatu Maxaafaa 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Dana 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Daannata 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (wal)", () => {
		const samples = [
			"Daannatu Maxaafaa 1:1",
			"Dana 1:1",
			"Daannata 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (wal)", () => {
		assert.equal(p.parse("Uruti Maxaafaa 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Uruto 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Uru 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (wal)", () => {
		const samples = [
			"Uruti Maxaafaa 1:1",
			"Rut 1:1",
			"Uruto 1:1",
			"Uru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (wal)", () => {
		assert.equal(p.parse("Isiyaasa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isiy 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (wal)", () => {
		const samples = [
			"Isiyaasa 1:1",
			"Isiy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (wal)", () => {
		assert.equal(p.parse("Sameela Maxaafaa Koiruwaa 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (wal)", () => {
		const samples = [
			"Sameela Maxaafaa Koiruwaa 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (wal)", () => {
		assert.equal(p.parse("Sameela Maxaafaa Naa77anttuwaa 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (wal)", () => {
		const samples = [
			"Sameela Maxaafaa Naa77anttuwaa 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (wal)", () => {
		assert.equal(p.parse("Kawotu Maxaafaa Koiruwaa 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kaw 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kaw 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (wal)", () => {
		const samples = [
			"Kawotu Maxaafaa Koiruwaa 1:1",
			"1Kaw 1:1",
			"1 Kaw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (wal)", () => {
		assert.equal(p.parse("Kawotu Maxaafaa Naa77anttuwaa 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kaw 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kaw 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (wal)", () => {
		const samples = [
			"Kawotu Maxaafaa Naa77anttuwaa 1:1",
			"2Kaw 1:1",
			"2 Kaw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (wal)", () => {
		assert.equal(p.parse("Hanidabaa Odiya Koiro Maxaafaa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1HanO 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Hanidabaa Odiyaa Koiro Maxaafaa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 HanO 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (wal)", () => {
		const samples = [
			"Hanidabaa Odiya Koiro Maxaafaa 1:1",
			"1HanO 1:1",
			"Hanidabaa Odiyaa Koiro Maxaafaa 1:1",
			"1 HanO 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (wal)", () => {
		assert.equal(p.parse("Hanidabaa Odiya Naa77antto Maxaafaa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2HanO 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 HanO 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (wal)", () => {
		const samples = [
			"Hanidabaa Odiya Naa77antto Maxaafaa 1:1",
			"2HanO 1:1",
			"2 HanO 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (wal)", () => {
		assert.equal(p.parse("Izira Maxaafaa 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Izir 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Izira 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (wal)", () => {
		const samples = [
			"Izira Maxaafaa 1:1",
			"Izir 1:1",
			"Izira 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (wal)", () => {
		assert.equal(p.parse("Nahimiyaa Maxaafaa 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nahi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nahimiyaa 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (wal)", () => {
		const samples = [
			"Nahimiyaa Maxaafaa 1:1",
			"Nahi 1:1",
			"Nahimiyaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (wal)", () => {
		assert.equal(p.parse("Asttiri Maxaafaa 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Asttiro 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (wal)", () => {
		const samples = [
			"Asttiri Maxaafaa 1:1",
			"Asttiro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (wal)", () => {
		assert.equal(p.parse("Iyyooba Maxaafaa 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Iyob 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Iyyooba 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (wal)", () => {
		const samples = [
			"Iyyooba Maxaafaa 1:1",
			"Iyob 1:1",
			"Iyyooba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (wal)", () => {
		assert.equal(p.parse("Mazamure Maxaafaa 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Maz 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (wal)", () => {
		const samples = [
			"Mazamure Maxaafaa 1:1",
			"Maz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (wal)", () => {
		assert.equal(p.parse("Leemiso Maxaafaa 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Lem 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Leemiso 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (wal)", () => {
		const samples = [
			"Leemiso Maxaafaa 1:1",
			"Lem 1:1",
			"Leemiso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (wal)", () => {
		assert.equal(p.parse("Eranchchaa Maxaafaa 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eranchchaa 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Era 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (wal)", () => {
		const samples = [
			"Eranchchaa Maxaafaa 1:1",
			"Eranchchaa 1:1",
			"Era 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (wal)", () => {
		assert.equal(p.parse("Siiquwaa Sabaa 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Siq 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (wal)", () => {
		const samples = [
			"Siiquwaa Sabaa 1:1",
			"Siq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (wal)", () => {
		assert.equal(p.parse("Ermmaasa 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Erm 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (wal)", () => {
		const samples = [
			"Ermmaasa 1:1",
			"Erm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (wal)", () => {
		assert.equal(p.parse("Hizqqeela 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hiz 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (wal)", () => {
		const samples = [
			"Hizqqeela 1:1",
			"Hiz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (wal)", () => {
		assert.equal(p.parse("Daaneela 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dane 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (wal)", () => {
		const samples = [
			"Daaneela 1:1",
			"Dane 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (wal)", () => {
		assert.equal(p.parse("Hoose7a 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (wal)", () => {
		const samples = [
			"Hoose7a 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (wal)", () => {
		assert.equal(p.parse("Yuu7eela 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yu7e 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yuu77eela 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (wal)", () => {
		const samples = [
			"Yuu7eela 1:1",
			"Yu7e 1:1",
			"Yuu77eela 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (wal)", () => {
		assert.equal(p.parse("Amoxa 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amox 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (wal)", () => {
		const samples = [
			"Amoxa 1:1",
			"Amox 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (wal)", () => {
		assert.equal(p.parse("Abddiyyu 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abdi 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (wal)", () => {
		const samples = [
			"Abddiyyu 1:1",
			"Abdi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (wal)", () => {
		assert.equal(p.parse("Yoonaasa 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (wal)", () => {
		const samples = [
			"Yoonaasa 1:1",
			"Yona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (wal)", () => {
		assert.equal(p.parse("Mikiyaasa 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Miki 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (wal)", () => {
		const samples = [
			"Mikiyaasa 1:1",
			"Miki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (wal)", () => {
		assert.equal(p.parse("Naahooma 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naho 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (wal)", () => {
		const samples = [
			"Naahooma 1:1",
			"Naho 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (wal)", () => {
		assert.equal(p.parse("Imbbaaqooma 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Imba 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Irmbbaaqooma 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (wal)", () => {
		const samples = [
			"Imbbaaqooma 1:1",
			"Imba 1:1",
			"Irmbbaaqooma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (wal)", () => {
		assert.equal(p.parse("Sofonaasa 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofo 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (wal)", () => {
		const samples = [
			"Sofonaasa 1:1",
			"Sofo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (wal)", () => {
		assert.equal(p.parse("Hagge 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hagga 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (wal)", () => {
		const samples = [
			"Hagge 1:1",
			"Hagga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (wal)", () => {
		assert.equal(p.parse("Zakkaariyaasa 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zakk 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (wal)", () => {
		const samples = [
			"Zakkaariyaasa 1:1",
			"Zakk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (wal)", () => {
		assert.equal(p.parse("Milkkiyaasa 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Milk 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (wal)", () => {
		const samples = [
			"Milkkiyaasa 1:1",
			"Milk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (wal)", () => {
		assert.equal(p.parse("Maatiyoosa 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (wal)", () => {
		const samples = [
			"Maatiyoosa 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (wal)", () => {
		assert.equal(p.parse("Marqqoosa 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marq 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (wal)", () => {
		const samples = [
			"Marqqoosa 1:1",
			"Marq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (wal)", () => {
		assert.equal(p.parse("Luqaasa 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luq 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (wal)", () => {
		const samples = [
			"Luqaasa 1:1",
			"Luq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (wal)", () => {
		assert.equal(p.parse("1Yoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Koiro Yohaannisa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Koiro. Yohaannisa 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (wal)", () => {
		const samples = [
			"1Yoh 1:1",
			"Koiro Yohaannisa 1:1",
			"Koiro. Yohaannisa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (wal)", () => {
		assert.equal(p.parse("2Yoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Naa77antto Yohaannisa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Naa77antto. Yohaannisa 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (wal)", () => {
		const samples = [
			"2Yoh 1:1",
			"Naa77antto Yohaannisa 1:1",
			"Naa77antto. Yohaannisa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (wal)", () => {
		assert.equal(p.parse("Heezzantto Yohaannisa 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yoh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Hezzantto Yohaannisa 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (wal)", () => {
		const samples = [
			"Heezzantto Yohaannisa 1:1",
			"3Yoh 1:1",
			"Hezzantto Yohaannisa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (wal)", () => {
		assert.equal(p.parse("Yohaannisa 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (wal)", () => {
		const samples = [
			"Yohaannisa 1:1",
			"Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (wal)", () => {
		assert.equal(p.parse("Yesuusi Kiittidoogeetu Oosuwaa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Oos 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Osu 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (wal)", () => {
		const samples = [
			"Yesuusi Kiittidoogeetu Oosuwaa 1:1",
			"Oos 1:1",
			"Osu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (wal)", () => {
		assert.equal(p.parse("Roome 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (wal)", () => {
		const samples = [
			"Roome 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (wal)", () => {
		assert.equal(p.parse("Koiro Qoronttoosa 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Koiro. Qoronttoosa 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Qor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Qor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (wal)", () => {
		const samples = [
			"Koiro Qoronttoosa 1:1",
			"Koiro. Qoronttoosa 1:1",
			"1Qor 1:1",
			"1 Qor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (wal)", () => {
		assert.equal(p.parse("Naa77antto Qoronttoosa 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Naa77antto. Qoronttoosa 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Qor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Qor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (wal)", () => {
		const samples = [
			"Naa77antto Qoronttoosa 1:1",
			"Naa77antto. Qoronttoosa 1:1",
			"2Qor 1:1",
			"2 Qor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (wal)", () => {
		assert.equal(p.parse("Qolasiyaasa 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Qol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (wal)", () => {
		const samples = [
			"Qolasiyaasa 1:1",
			"Qol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (wal)", () => {
		assert.equal(p.parse("Galaatiyaa 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (wal)", () => {
		const samples = [
			"Galaatiyaa 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (wal)", () => {
		assert.equal(p.parse("Efisoona 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efis 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (wal)", () => {
		const samples = [
			"Efisoona 1:1",
			"Efis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (wal)", () => {
		assert.equal(p.parse("Piliphphisiyuusa 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pilp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (wal)", () => {
		const samples = [
			"Piliphphisiyuusa 1:1",
			"Pilp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (wal)", () => {
		assert.equal(p.parse("Koiro Tasalonqqe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Koiro. Tasalonqqe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tas 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tas 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (wal)", () => {
		const samples = [
			"Koiro Tasalonqqe 1:1",
			"Koiro. Tasalonqqe 1:1",
			"1Tas 1:1",
			"1 Tas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (wal)", () => {
		assert.equal(p.parse("Naa77antto Tasalonqqe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Naa77antto. Tasalonqqe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tas 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tas 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (wal)", () => {
		const samples = [
			"Naa77antto Tasalonqqe 1:1",
			"Naa77antto. Tasalonqqe 1:1",
			"2Tas 1:1",
			"2 Tas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (wal)", () => {
		assert.equal(p.parse("Koiro Ximootiyoosa 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Koiro. Ximootiyoosa 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Xim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Xim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (wal)", () => {
		const samples = [
			"Koiro Ximootiyoosa 1:1",
			"Koiro. Ximootiyoosa 1:1",
			"1Xim 1:1",
			"1 Xim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (wal)", () => {
		assert.equal(p.parse("Naa77antto Ximootiyoosa 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Naa77antto. Ximootiyoosa 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Xim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Xim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (wal)", () => {
		const samples = [
			"Naa77antto Ximootiyoosa 1:1",
			"Naa77antto. Ximootiyoosa 1:1",
			"2Xim 1:1",
			"2 Xim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (wal)", () => {
		assert.equal(p.parse("Tiitu 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (wal)", () => {
		const samples = [
			"Tiitu 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (wal)", () => {
		assert.equal(p.parse("Pilimoona 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pilm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (wal)", () => {
		const samples = [
			"Pilimoona 1:1",
			"Pilm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (wal)", () => {
		assert.equal(p.parse("Ibraawe 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibra 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (wal)", () => {
		const samples = [
			"Ibraawe 1:1",
			"Ibra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (wal)", () => {
		assert.equal(p.parse("Yaaqooba 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaq 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (wal)", () => {
		const samples = [
			"Yaaqooba 1:1",
			"Yaq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (wal)", () => {
		assert.equal(p.parse("Koiro Pheexiroosa 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Koiro. Pheexiroosa 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Phe 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 PHe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (wal)", () => {
		const samples = [
			"Koiro Pheexiroosa 1:1",
			"Koiro. Pheexiroosa 1:1",
			"1Phe 1:1",
			"1 PHe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (wal)", () => {
		assert.equal(p.parse("Naa77antto Pheexiroosa 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Naa77antto. Pheexiroosa 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Phe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 PHe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (wal)", () => {
		const samples = [
			"Naa77antto Pheexiroosa 1:1",
			"Naa77antto. Pheexiroosa 1:1",
			"2Phe 1:1",
			"2 PHe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (wal)", () => {
		assert.equal(p.parse("Yihudaa 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yihu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (wal)", () => {
		const samples = [
			"Yihudaa 1:1",
			"Yihu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (wal)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (wal)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoh - Heezzantto Yohaannisa").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoh – Heezzantto Yohaannisa").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yoh — Heezzantto Yohaannisa").osis(), "1John.1-3John.1");
	});
});
