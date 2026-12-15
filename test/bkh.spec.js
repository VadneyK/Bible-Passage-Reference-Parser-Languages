import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bkh.js";

describe("Localized book Rev (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bkh)", () => {
		assert.equal(p.parse("Biyɛ́ɛ́léné 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Biy 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bkh)", () => {
		const samples = [
			"Biyɛ́ɛ́léné 1:1",
			"Biy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bkh)", () => {
		assert.equal(p.parse("Matéus 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bkh)", () => {
		const samples = [
			"Matéus 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bkh)", () => {
		assert.equal(p.parse("Málkus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mlk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bkh)", () => {
		const samples = [
			"Málkus 1:1",
			"Mlk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bkh)", () => {
		assert.equal(p.parse("Lúkas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lúk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bkh)", () => {
		const samples = [
			"Lúkas 1:1",
			"Lúk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bkh)", () => {
		assert.equal(p.parse("Yohánɛs 1 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Yh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bkh)", () => {
		const samples = [
			"Yohánɛs 1 1:1",
			"1Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bkh)", () => {
		assert.equal(p.parse("Yohánɛs 2 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Yh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bkh)", () => {
		const samples = [
			"Yohánɛs 2 1:1",
			"2Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bkh)", () => {
		assert.equal(p.parse("Yohánɛs 3 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bkh)", () => {
		const samples = [
			"Yohánɛs 3 1:1",
			"3Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bkh)", () => {
		assert.equal(p.parse("Yohánɛs 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yhn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bkh)", () => {
		const samples = [
			"Yohánɛs 1:1",
			"Yhn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bkh)", () => {
		assert.equal(p.parse("Misɔ́n mí Ɓáōmɓɛ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Mis 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bkh)", () => {
		const samples = [
			"Misɔ́n mí Ɓáōmɓɛ 1:1",
			"Mis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bkh)", () => {
		assert.equal(p.parse("Elōg-Lóma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Lóm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bkh)", () => {
		const samples = [
			"Elōg-Lóma 1:1",
			"Lóm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bkh)", () => {
		assert.equal(p.parse("Elōg-Kɔlínto 1 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kɔ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bkh)", () => {
		const samples = [
			"Elōg-Kɔlínto 1 1:1",
			"1Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bkh)", () => {
		assert.equal(p.parse("Elōg-Kɔlínto 2 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kɔ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bkh)", () => {
		const samples = [
			"Elōg-Kɔlínto 2 1:1",
			"2Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bkh)", () => {
		assert.equal(p.parse("Elōg-Kólóso 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kls 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bkh)", () => {
		const samples = [
			"Elōg-Kólóso 1:1",
			"Kls 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bkh)", () => {
		assert.equal(p.parse("Elōg-Gálátia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bkh)", () => {
		const samples = [
			"Elōg-Gálátia 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bkh)", () => {
		assert.equal(p.parse("Elōg-Éféso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efs 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bkh)", () => {
		const samples = [
			"Elōg-Éféso 1:1",
			"Efs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bkh)", () => {
		assert.equal(p.parse("Elōg-Fílípi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bkh)", () => {
		const samples = [
			"Elōg-Fílípi 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bkh)", () => {
		assert.equal(p.parse("Elōg-Tésaloníka 1 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Té 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bkh)", () => {
		const samples = [
			"Elōg-Tésaloníka 1 1:1",
			"1Té 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bkh)", () => {
		assert.equal(p.parse("Elōg-Tésaloníka 2 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Té 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bkh)", () => {
		const samples = [
			"Elōg-Tésaloníka 2 1:1",
			"2Té 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bkh)", () => {
		assert.equal(p.parse("Timotéo 1 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tm 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bkh)", () => {
		const samples = [
			"Timotéo 1 1:1",
			"1Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bkh)", () => {
		assert.equal(p.parse("Timotéo 2 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tm 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bkh)", () => {
		const samples = [
			"Timotéo 2 1:1",
			"2Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bkh)", () => {
		assert.equal(p.parse("Títo 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tít 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bkh)", () => {
		const samples = [
			"Títo 1:1",
			"Tít 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bkh)", () => {
		assert.equal(p.parse("Filémon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bkh)", () => {
		const samples = [
			"Filémon 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bkh)", () => {
		assert.equal(p.parse("Elōg-Hébɛl 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Héb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bkh)", () => {
		const samples = [
			"Elōg-Hébɛl 1:1",
			"Héb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bkh)", () => {
		assert.equal(p.parse("Yákop 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ykp 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bkh)", () => {
		const samples = [
			"Yákop 1:1",
			"Ykp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bkh)", () => {
		assert.equal(p.parse("Pétlos 1 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pt 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bkh)", () => {
		const samples = [
			"Pétlos 1 1:1",
			"1Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bkh)", () => {
		assert.equal(p.parse("Pétlos 2 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pt 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bkh)", () => {
		const samples = [
			"Pétlos 2 1:1",
			"2Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bkh)", () => {
		assert.equal(p.parse("Yúde 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yúd 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bkh)", () => {
		const samples = [
			"Yúde 1:1",
			"Yúd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bkh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bkh)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yohánɛs 1 - Yohánɛs 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yohánɛs 1 – Yohánɛs 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yohánɛs 1 — Yohánɛs 3").osis(), "1John.1-3John.1");
	});
});
