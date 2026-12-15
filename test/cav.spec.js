import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/cav.js";

describe("Localized book Rev (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (cav)", () => {
		assert.equal(p.parse("Apocalipsis 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ap 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (cav)", () => {
		const samples = [
			"Apocalipsis 1:1",
			"Ap 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (cav)", () => {
		assert.equal(p.parse("Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (cav)", () => {
		const samples = [
			"Mateo 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (cav)", () => {
		assert.equal(p.parse("Marcos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mr 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (cav)", () => {
		const samples = [
			"Marcos 1:1",
			"Mr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (cav)", () => {
		assert.equal(p.parse("Lucas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lc 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (cav)", () => {
		const samples = [
			"Lucas 1:1",
			"Lc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (cav)", () => {
		assert.equal(p.parse("1 Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (cav)", () => {
		const samples = [
			"1 Juan 1:1",
			"1 Jn 1:1",
			"1. Juan 1:1",
			"1. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (cav)", () => {
		assert.equal(p.parse("2 Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (cav)", () => {
		const samples = [
			"2 Juan 1:1",
			"2 Jn 1:1",
			"2. Juan 1:1",
			"2. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (cav)", () => {
		assert.equal(p.parse("3 Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (cav)", () => {
		const samples = [
			"3 Juan 1:1",
			"3 Jn 1:1",
			"3. Juan 1:1",
			"3. Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (cav)", () => {
		assert.equal(p.parse("Juan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (cav)", () => {
		const samples = [
			"Juan 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (cav)", () => {
		assert.equal(p.parse("Hechos 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hch 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (cav)", () => {
		const samples = [
			"Hechos 1:1",
			"Hch 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (cav)", () => {
		assert.equal(p.parse("Romanos 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ro 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (cav)", () => {
		const samples = [
			"Romanos 1:1",
			"Ro 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (cav)", () => {
		assert.equal(p.parse("1 Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Co 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corintios 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Co 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (cav)", () => {
		const samples = [
			"1 Corintios 1:1",
			"1 Co 1:1",
			"1. Corintios 1:1",
			"1. Co 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (cav)", () => {
		assert.equal(p.parse("2 Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Co 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corintios 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Co 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (cav)", () => {
		const samples = [
			"2 Corintios 1:1",
			"2 Co 1:1",
			"2. Corintios 1:1",
			"2. Co 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (cav)", () => {
		assert.equal(p.parse("Colosenses 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (cav)", () => {
		const samples = [
			"Colosenses 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (cav)", () => {
		assert.equal(p.parse("Gálatas 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gál 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (cav)", () => {
		const samples = [
			"Gálatas 1:1",
			"Gál 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (cav)", () => {
		assert.equal(p.parse("Efesios 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (cav)", () => {
		const samples = [
			"Efesios 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (cav)", () => {
		assert.equal(p.parse("Filipenses 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (cav)", () => {
		const samples = [
			"Filipenses 1:1",
			"Flp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (cav)", () => {
		assert.equal(p.parse("1 Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonicenses 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (cav)", () => {
		const samples = [
			"1 Tesalonicenses 1:1",
			"1 Te 1:1",
			"1. Tesalonicenses 1:1",
			"1. Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (cav)", () => {
		assert.equal(p.parse("2 Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonicenses 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (cav)", () => {
		const samples = [
			"2 Tesalonicenses 1:1",
			"2 Te 1:1",
			"2. Tesalonicenses 1:1",
			"2. Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (cav)", () => {
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (cav)", () => {
		const samples = [
			"1 Timoteo 1:1",
			"1 Ti 1:1",
			"1. Timoteo 1:1",
			"1. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (cav)", () => {
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (cav)", () => {
		const samples = [
			"2 Timoteo 1:1",
			"2 Ti 1:1",
			"2. Timoteo 1:1",
			"2. Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (cav)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (cav)", () => {
		const samples = [
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (cav)", () => {
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (cav)", () => {
		const samples = [
			"Filemon 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (cav)", () => {
		assert.equal(p.parse("Hebreos 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (cav)", () => {
		const samples = [
			"Hebreos 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (cav)", () => {
		assert.equal(p.parse("Santiago 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Stg 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (cav)", () => {
		const samples = [
			"Santiago 1:1",
			"Stg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (cav)", () => {
		assert.equal(p.parse("1 Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pe 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pedro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (cav)", () => {
		const samples = [
			"1 Pedro 1:1",
			"1 Pe 1:1",
			"1. Pedro 1:1",
			"1. Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (cav)", () => {
		assert.equal(p.parse("2 Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pe 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pedro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (cav)", () => {
		const samples = [
			"2 Pedro 1:1",
			"2 Pe 1:1",
			"2. Pedro 1:1",
			"2. Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (cav)", () => {
		assert.equal(p.parse("Judas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (cav)", () => {
		const samples = [
			"Judas 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (cav)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (cav)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Juan - 3 Juan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Juan – 3 Juan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Juan — 3 Juan").osis(), "1John.1-3John.1");
	});
});
