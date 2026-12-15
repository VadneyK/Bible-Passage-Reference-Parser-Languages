import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ken.js";

describe("Localized book Rev (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ken)", () => {
		assert.equal(p.parse("Kɛnɔ́ Jɔ̌n 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Kj 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ken)", () => {
		const samples = [
			"Kɛnɔ́ Jɔ̌n 1:1",
			"Kj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ken)", () => {
		assert.equal(p.parse("Mátio 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ken)", () => {
		const samples = [
			"Mátio 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ken)", () => {
		assert.equal(p.parse("Mák 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ken)", () => {
		const samples = [
			"Mák 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ken)", () => {
		assert.equal(p.parse("Lúkas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ken)", () => {
		const samples = [
			"Lúkas 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ken)", () => {
		assert.equal(p.parse("1 Jɔ̌n 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jɔ̌n 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ken)", () => {
		const samples = [
			"1 Jɔ̌n 1:1",
			"1 Jn 1:1",
			"1. Jɔ̌n 1:1",
			"1. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ken)", () => {
		assert.equal(p.parse("2 Jɔ̌n 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jɔ̌n 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ken)", () => {
		const samples = [
			"2 Jɔ̌n 1:1",
			"2 Jn 1:1",
			"2. Jɔ̌n 1:1",
			"2. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ken)", () => {
		assert.equal(p.parse("3 Jɔ̌n 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jɔ̌n 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ken)", () => {
		const samples = [
			"3 Jɔ̌n 1:1",
			"3 Jn 1:1",
			"3. Jɔ̌n 1:1",
			"3. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ken)", () => {
		assert.equal(p.parse("Jɔ̌n 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ken)", () => {
		const samples = [
			"Jɔ̌n 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ken)", () => {
		assert.equal(p.parse("Ɛkáti Bɛtɨk Bǒnto 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Bk 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ken)", () => {
		const samples = [
			"Ɛkáti Bɛtɨk Bǒnto 1:1",
			"Bk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ken)", () => {
		assert.equal(p.parse("Nkwɔ Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ken)", () => {
		const samples = [
			"Nkwɔ Rom 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ken)", () => {
		assert.equal(p.parse("1 Nkwɔ Kɔrint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kɔr 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Nkwɔ Kɔrint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔr 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ken)", () => {
		const samples = [
			"1 Nkwɔ Kɔrint 1:1",
			"1 Kɔr 1:1",
			"1. Nkwɔ Kɔrint 1:1",
			"1. Kɔr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ken)", () => {
		assert.equal(p.parse("2 Nkwɔ Kɔrint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kɔr 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Nkwɔ Kɔrint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔr 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ken)", () => {
		const samples = [
			"2 Nkwɔ Kɔrint 1:1",
			"2 Kɔr 1:1",
			"2. Nkwɔ Kɔrint 1:1",
			"2. Kɔr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ken)", () => {
		assert.equal(p.parse("Nkwɔ Kɔlɔse 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kɔl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ken)", () => {
		const samples = [
			"Nkwɔ Kɔlɔse 1:1",
			"Kɔl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ken)", () => {
		assert.equal(p.parse("Nkwɔ Galéshia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ken)", () => {
		const samples = [
			"Nkwɔ Galéshia 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ken)", () => {
		assert.equal(p.parse("Nkwɔ Ɛfɛsɔs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛfɛs 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ken)", () => {
		const samples = [
			"Nkwɔ Ɛfɛsɔs 1:1",
			"Ɛfɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ken)", () => {
		assert.equal(p.parse("Nkwɔ Fílipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ken)", () => {
		const samples = [
			"Nkwɔ Fílipi 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ken)", () => {
		assert.equal(p.parse("1 Nkwɔ Tɛsalónika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tɛs 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Nkwɔ Tɛsalónika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛs 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ken)", () => {
		const samples = [
			"1 Nkwɔ Tɛsalónika 1:1",
			"1 Tɛs 1:1",
			"1. Nkwɔ Tɛsalónika 1:1",
			"1. Tɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ken)", () => {
		assert.equal(p.parse("2 Nkwɔ Tɛsalónika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tɛs 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Nkwɔ Tɛsalónika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛs 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ken)", () => {
		const samples = [
			"2 Nkwɔ Tɛsalónika 1:1",
			"2 Tɛs 1:1",
			"2. Nkwɔ Tɛsalónika 1:1",
			"2. Tɛs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ken)", () => {
		assert.equal(p.parse("1 Timɔti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timɔti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ken)", () => {
		const samples = [
			"1 Timɔti 1:1",
			"1 Tim 1:1",
			"1. Timɔti 1:1",
			"1. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ken)", () => {
		assert.equal(p.parse("2 Timɔti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timɔti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ken)", () => {
		const samples = [
			"2 Timɔti 1:1",
			"2 Tim 1:1",
			"2. Timɔti 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ken)", () => {
		assert.equal(p.parse("Táytɔs 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tat 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ken)", () => {
		const samples = [
			"Táytɔs 1:1",
			"Tat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ken)", () => {
		assert.equal(p.parse("Filɛmɔn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ken)", () => {
		const samples = [
			"Filɛmɔn 1:1",
			"Fm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ken)", () => {
		assert.equal(p.parse("Hibru 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hib 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ken)", () => {
		const samples = [
			"Hibru 1:1",
			"Hib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ken)", () => {
		assert.equal(p.parse("Jems 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jm 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ken)", () => {
		const samples = [
			"Jems 1:1",
			"Jm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ken)", () => {
		assert.equal(p.parse("1 Píta 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Píta 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pi 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ken)", () => {
		const samples = [
			"1 Píta 1:1",
			"1 Pi 1:1",
			"1. Píta 1:1",
			"1. Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ken)", () => {
		assert.equal(p.parse("2 Píta 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Píta 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pi 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ken)", () => {
		const samples = [
			"2 Píta 1:1",
			"2 Pi 1:1",
			"2. Píta 1:1",
			"2. Pi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ken)", () => {
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ken)", () => {
		const samples = [
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ken)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ken)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jɔ̌n - 3 Jɔ̌n").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jɔ̌n – 3 Jɔ̌n").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jɔ̌n — 3 Jɔ̌n").osis(), "1John.1-3John.1");
	});
});
