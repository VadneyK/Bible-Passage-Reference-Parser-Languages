import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tvu.js";

describe("Localized book Rev (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tvu)", () => {
		assert.equal(p.parse("Bimənyí 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Bim 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tvu)", () => {
		const samples = [
			"Bimənyí 1:1",
			"Bim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tvu)", () => {
		assert.equal(p.parse("Matíó 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tvu)", () => {
		const samples = [
			"Matíó 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tvu)", () => {
		assert.equal(p.parse("Mə́líkusu 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mə́l 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tvu)", () => {
		const samples = [
			"Mə́líkusu 1:1",
			"Mə́l 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tvu)", () => {
		assert.equal(p.parse("Lúkasɛ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lúk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tvu)", () => {
		const samples = [
			"Lúkasɛ 1:1",
			"Lúk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tvu)", () => {
		assert.equal(p.parse("1 Yɔhánɛsɛ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yɔhánɛsɛ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Yɔ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tvu)", () => {
		const samples = [
			"1 Yɔhánɛsɛ 1:1",
			"1. Yɔhánɛsɛ 1:1",
			"1Yɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tvu)", () => {
		assert.equal(p.parse("2 Yɔhánɛsɛ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yɔhánɛsɛ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Yɔ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tvu)", () => {
		const samples = [
			"2 Yɔhánɛsɛ 1:1",
			"2. Yɔhánɛsɛ 1:1",
			"2Yɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tvu)", () => {
		assert.equal(p.parse("3Yɔhánɛsɛ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yɔ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tvu)", () => {
		const samples = [
			"3Yɔhánɛsɛ 1:1",
			"3Yɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tvu)", () => {
		assert.equal(p.parse("Yɔhánɛsɛ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yɔh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tvu)", () => {
		const samples = [
			"Yɔhánɛsɛ 1:1",
			"Yɔh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tvu)", () => {
		assert.equal(p.parse("Bɛnyɛná 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Bɛn 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tvu)", () => {
		const samples = [
			"Bɛnyɛná 1:1",
			"Bɛn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tvu)", () => {
		assert.equal(p.parse("Lɔ́ma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Lɔ́m 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tvu)", () => {
		const samples = [
			"Lɔ́ma 1:1",
			"Lɔ́m 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tvu)", () => {
		assert.equal(p.parse("1 Kɔlɛ́ŋɛ́tɛ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔlɛ́ŋɛ́tɛ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kɔ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tvu)", () => {
		const samples = [
			"1 Kɔlɛ́ŋɛ́tɛ 1:1",
			"1. Kɔlɛ́ŋɛ́tɛ 1:1",
			"1Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tvu)", () => {
		assert.equal(p.parse("2 Kɔlɛ́ŋɛ́tɛ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔlɛ́ŋɛ́tɛ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kɔ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tvu)", () => {
		const samples = [
			"2 Kɔlɛ́ŋɛ́tɛ 1:1",
			"2. Kɔlɛ́ŋɛ́tɛ 1:1",
			"2Kɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tvu)", () => {
		assert.equal(p.parse("Kolósia 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tvu)", () => {
		const samples = [
			"Kolósia 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tvu)", () => {
		assert.equal(p.parse("Kalátɛ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tvu)", () => {
		const samples = [
			"Kalátɛ 1:1",
			"Kal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tvu)", () => {
		assert.equal(p.parse("Ɛfɛ́sɛ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛfɛ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tvu)", () => {
		const samples = [
			"Ɛfɛ́sɛ 1:1",
			"Ɛfɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tvu)", () => {
		assert.equal(p.parse("Filíbo 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tvu)", () => {
		const samples = [
			"Filíbo 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tvu)", () => {
		assert.equal(p.parse("1 Tɛsalɔnɛ́ka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsalɔnɛ́ka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tɛ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tvu)", () => {
		const samples = [
			"1 Tɛsalɔnɛ́ka 1:1",
			"1. Tɛsalɔnɛ́ka 1:1",
			"1Tɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tvu)", () => {
		assert.equal(p.parse("2 Tɛsalɔnɛ́ka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsalɔnɛ́ka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tɛ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tvu)", () => {
		const samples = [
			"2 Tɛsalɔnɛ́ka 1:1",
			"2. Tɛsalɔnɛ́ka 1:1",
			"2Tɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tvu)", () => {
		assert.equal(p.parse("1 Timotíó 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timotíó 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tvu)", () => {
		const samples = [
			"1 Timotíó 1:1",
			"1. Timotíó 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tvu)", () => {
		assert.equal(p.parse("2 Timotíó 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timotíó 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tvu)", () => {
		const samples = [
			"2 Timotíó 1:1",
			"2. Timotíó 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tvu)", () => {
		assert.equal(p.parse("Títi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tít 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tvu)", () => {
		const samples = [
			"Títi 1:1",
			"Tít 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tvu)", () => {
		assert.equal(p.parse("Filómono 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tvu)", () => {
		const samples = [
			"Filómono 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tvu)", () => {
		assert.equal(p.parse("Hɛ́bɛlɛ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hɛ́b 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tvu)", () => {
		const samples = [
			"Hɛ́bɛlɛ 1:1",
			"Hɛ́b 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tvu)", () => {
		assert.equal(p.parse("Yákɔbɔ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yák 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tvu)", () => {
		const samples = [
			"Yákɔbɔ 1:1",
			"Yák 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tvu)", () => {
		assert.equal(p.parse("1 Bíə́lə 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Bíə́lə 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Bi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tvu)", () => {
		const samples = [
			"1 Bíə́lə 1:1",
			"1. Bíə́lə 1:1",
			"1Bi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tvu)", () => {
		assert.equal(p.parse("2 Bíə́lə 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Bíə́lə 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Bi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tvu)", () => {
		const samples = [
			"2 Bíə́lə 1:1",
			"2. Bíə́lə 1:1",
			"2Bi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tvu)", () => {
		assert.equal(p.parse("Yútu 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yút 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tvu)", () => {
		const samples = [
			"Yútu 1:1",
			"Yút 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (tvu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tvu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yɔhánɛsɛ - 3Yɔhánɛsɛ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yɔhánɛsɛ – 3Yɔhánɛsɛ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yɔhánɛsɛ — 3Yɔhánɛsɛ").osis(), "1John.1-3John.1");
	});
});
