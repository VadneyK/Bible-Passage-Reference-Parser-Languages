import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/auc.js";

describe("Localized book Rev (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (auc)", () => {
		assert.equal(p.parse("Nänö Odömongaïnö 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("No 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (auc)", () => {
		const samples = [
			"Nänö Odömongaïnö 1:1",
			"No 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (auc)", () => {
		assert.equal(p.parse("Mäateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (auc)", () => {
		const samples = [
			"Mäateo 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (auc)", () => {
		assert.equal(p.parse("Mäadoco 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Md 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (auc)", () => {
		const samples = [
			"Mäadoco 1:1",
			"Md 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (auc)", () => {
		assert.equal(p.parse("Odoca 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Odc 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (auc)", () => {
		const samples = [
			"Odoca 1:1",
			"Odc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (auc)", () => {
		assert.equal(p.parse("1Wä 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Wäö 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Wäö 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (auc)", () => {
		const samples = [
			"1Wä 1:1",
			"1 Wäö 1:1",
			"1. Wäö 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (auc)", () => {
		assert.equal(p.parse("2Wä 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Wäö 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Wäö 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (auc)", () => {
		const samples = [
			"2Wä 1:1",
			"2 Wäö 1:1",
			"2. Wäö 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (auc)", () => {
		assert.equal(p.parse("3 Wäö 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Wä 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (auc)", () => {
		const samples = [
			"3 Wäö 1:1",
			"3Wä 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (auc)", () => {
		assert.equal(p.parse("Wäö 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Wä 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (auc)", () => {
		const samples = [
			"Wäö 1:1",
			"Wä 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (auc)", () => {
		assert.equal(p.parse("Näni Cægaïnö 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Nc 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (auc)", () => {
		const samples = [
			"Näni Cægaïnö 1:1",
			"Nc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (auc)", () => {
		assert.equal(p.parse("Odömänoidi 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Odm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (auc)", () => {
		const samples = [
			"Odömänoidi 1:1",
			"Odm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (auc)", () => {
		assert.equal(p.parse("1 Coodintoidi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Coodintoidi 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Co 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (auc)", () => {
		const samples = [
			"1 Coodintoidi 1:1",
			"1. Coodintoidi 1:1",
			"1Co 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (auc)", () => {
		assert.equal(p.parse("2 Coodintoidi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Coodintoidi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Co 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (auc)", () => {
		const samples = [
			"2 Coodintoidi 1:1",
			"2. Coodintoidi 1:1",
			"2Co 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (auc)", () => {
		assert.equal(p.parse("Codotenteidi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Codo 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (auc)", () => {
		const samples = [
			"Codotenteidi 1:1",
			"Codo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (auc)", () => {
		assert.equal(p.parse("Gadataidi 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gad 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (auc)", () => {
		const samples = [
			"Gadataidi 1:1",
			"Gad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (auc)", () => {
		assert.equal(p.parse("Epetoidi 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ep 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (auc)", () => {
		const samples = [
			"Epetoidi 1:1",
			"Ep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (auc)", () => {
		assert.equal(p.parse("Pidipenteidi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pdp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (auc)", () => {
		const samples = [
			"Pidipenteidi 1:1",
			"Pdp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (auc)", () => {
		assert.equal(p.parse("1 Tetadönitenteidi 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tetadönitenteidi 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (auc)", () => {
		const samples = [
			"1 Tetadönitenteidi 1:1",
			"1. Tetadönitenteidi 1:1",
			"1Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (auc)", () => {
		assert.equal(p.parse("2 Tetadönitenteidi 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tetadönitenteidi 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (auc)", () => {
		const samples = [
			"2 Tetadönitenteidi 1:1",
			"2. Tetadönitenteidi 1:1",
			"2Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (auc)", () => {
		assert.equal(p.parse("1 Tïmoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tïmoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (auc)", () => {
		const samples = [
			"1 Tïmoteo 1:1",
			"1. Tïmoteo 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (auc)", () => {
		assert.equal(p.parse("2 Tïmoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tïmoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (auc)", () => {
		const samples = [
			"2 Tïmoteo 1:1",
			"2. Tïmoteo 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (auc)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (auc)", () => {
		const samples = [
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (auc)", () => {
		assert.equal(p.parse("Pidemöö 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pdm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (auc)", () => {
		const samples = [
			"Pidemöö 1:1",
			"Pdm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (auc)", () => {
		assert.equal(p.parse("Ebedeoidi 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebe 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (auc)", () => {
		const samples = [
			"Ebedeoidi 1:1",
			"Ebe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (auc)", () => {
		assert.equal(p.parse("Tantiago 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Tan 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (auc)", () => {
		const samples = [
			"Tantiago 1:1",
			"Tan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (auc)", () => {
		assert.equal(p.parse("1 Pegodo 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pegodo 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (auc)", () => {
		const samples = [
			"1 Pegodo 1:1",
			"1. Pegodo 1:1",
			"1Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (auc)", () => {
		assert.equal(p.parse("2 Pegodo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pegodo 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (auc)", () => {
		const samples = [
			"2 Pegodo 1:1",
			"2. Pegodo 1:1",
			"2Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (auc)", () => {
		assert.equal(p.parse("Codaa 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Coda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (auc)", () => {
		const samples = [
			"Codaa 1:1",
			"Coda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (auc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (auc)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Wä - 3 Wäö").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Wä – 3 Wäö").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Wä — 3 Wäö").osis(), "1John.1-3John.1");
	});
});
