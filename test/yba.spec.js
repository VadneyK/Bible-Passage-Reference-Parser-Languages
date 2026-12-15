import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/yba.js";

describe("Localized book Rev (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (yba)", () => {
		assert.equal(p.parse("Ode Hi̍yɛchɛ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (yba)", () => {
		const samples = [
			"Ode Hi̍yɛchɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (yba)", () => {
		assert.equal(p.parse("Ejē Ɔkɔ̄kā 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (yba)", () => {
		const samples = [
			"Ejē Ɔkɔ̄kā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (yba)", () => {
		assert.equal(p.parse("Ima̍tiyu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (yba)", () => {
		const samples = [
			"Ima̍tiyu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (yba)", () => {
		assert.equal(p.parse("Ima̍aki 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (yba)", () => {
		const samples = [
			"Ima̍aki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (yba)", () => {
		assert.equal(p.parse("Ilu̍uku 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (yba)", () => {
		const samples = [
			"Ilu̍uku 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (yba)", () => {
		assert.equal(p.parse("1 Ijɔ̍ɔn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ijɔ̍ɔn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (yba)", () => {
		const samples = [
			"1 Ijɔ̍ɔn 1:1",
			"1. Ijɔ̍ɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (yba)", () => {
		assert.equal(p.parse("2 Ijɔ̍ɔn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ijɔ̍ɔn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (yba)", () => {
		const samples = [
			"2 Ijɔ̍ɔn 1:1",
			"2. Ijɔ̍ɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (yba)", () => {
		assert.equal(p.parse("3 Ijɔ̍ɔn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Ijɔ̍ɔn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (yba)", () => {
		const samples = [
			"3 Ijɔ̍ɔn 1:1",
			"3. Ijɔ̍ɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (yba)", () => {
		assert.equal(p.parse("Ijɔ̍ɔn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (yba)", () => {
		const samples = [
			"Ijɔ̍ɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (yba)", () => {
		assert.equal(p.parse("U̍ku̍rɔ̍ yī Alɛrɔ̄ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (yba)", () => {
		const samples = [
			"U̍ku̍rɔ̍ yī Alɛrɔ̄ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (yba)", () => {
		assert.equal(p.parse("Aliro̍om 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (yba)", () => {
		const samples = [
			"Aliro̍om 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (yba)", () => {
		assert.equal(p.parse("1 Alikɔ̍rīnti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Alikɔ̍rīnti 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (yba)", () => {
		const samples = [
			"1 Alikɔ̍rīnti 1:1",
			"1. Alikɔ̍rīnti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (yba)", () => {
		assert.equal(p.parse("2 Alikɔ̍rīnti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Alikɔ̍rīnti 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (yba)", () => {
		const samples = [
			"2 Alikɔ̍rīnti 1:1",
			"2. Alikɔ̍rīnti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (yba)", () => {
		assert.equal(p.parse("Alikɔlɔ̍sāyi 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (yba)", () => {
		const samples = [
			"Alikɔlɔ̍sāyi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (yba)", () => {
		assert.equal(p.parse("Aligale̍siya 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (yba)", () => {
		const samples = [
			"Aligale̍siya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (yba)", () => {
		assert.equal(p.parse("Alɛ̍fɛ̄susi 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (yba)", () => {
		const samples = [
			"Alɛ̍fɛ̄susi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (yba)", () => {
		assert.equal(p.parse("Alifili̍pāyi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (yba)", () => {
		const samples = [
			"Alifili̍pāyi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (yba)", () => {
		assert.equal(p.parse("1 Alitɛsalona̍yīka 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Alitɛsalona̍yīka 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (yba)", () => {
		const samples = [
			"1 Alitɛsalona̍yīka 1:1",
			"1. Alitɛsalona̍yīka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (yba)", () => {
		assert.equal(p.parse("2 Alitɛsalona̍yīka 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Alitɛsalona̍yīka 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (yba)", () => {
		const samples = [
			"2 Alitɛsalona̍yīka 1:1",
			"2. Alitɛsalona̍yīka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (yba)", () => {
		assert.equal(p.parse("1 Iti̍mōti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Iti̍mōti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (yba)", () => {
		const samples = [
			"1 Iti̍mōti 1:1",
			"1. Iti̍mōti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (yba)", () => {
		assert.equal(p.parse("2 Iti̍mōti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Iti̍mōti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (yba)", () => {
		const samples = [
			"2 Iti̍mōti 1:1",
			"2. Iti̍mōti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (yba)", () => {
		assert.equal(p.parse("Ita̍yi̍tɔ̄ɔsi 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (yba)", () => {
		const samples = [
			"Ita̍yi̍tɔ̄ɔsi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (yba)", () => {
		assert.equal(p.parse("Ifa̍yi̍lɛ̄mɔn 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (yba)", () => {
		const samples = [
			"Ifa̍yi̍lɛ̄mɔn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (yba)", () => {
		assert.equal(p.parse("Ihi̍bru 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (yba)", () => {
		const samples = [
			"Ihi̍bru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (yba)", () => {
		assert.equal(p.parse("Ije̍mēehi 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (yba)", () => {
		const samples = [
			"Ije̍mēehi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (yba)", () => {
		assert.equal(p.parse("1 Ipi̍ta 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Ipi̍ta 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (yba)", () => {
		const samples = [
			"1 Ipi̍ta 1:1",
			"1. Ipi̍ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (yba)", () => {
		assert.equal(p.parse("2 Ipi̍ta 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Ipi̍ta 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (yba)", () => {
		const samples = [
			"2 Ipi̍ta 1:1",
			"2. Ipi̍ta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (yba)", () => {
		assert.equal(p.parse("Iju̍udi 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (yba)", () => {
		const samples = [
			"Iju̍udi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (yba)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (yba)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ijɔ̍ɔn - 3 Ijɔ̍ɔn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ijɔ̍ɔn – 3 Ijɔ̍ɔn").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Ijɔ̍ɔn — 3 Ijɔ̍ɔn").osis(), "1John.1-3John.1");
	});
});
