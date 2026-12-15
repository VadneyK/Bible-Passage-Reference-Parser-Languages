import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/maj.js";

describe("Localized book Rev (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (maj)", () => {
		assert.equal(p.parse("Ni xi y'éjña chji Jesucristo̱ nga ka̱ma 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ap. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (maj)", () => {
		const samples = [
			"Ni xi y'éjña chji Jesucristo̱ nga ka̱ma 1:1",
			"Ap. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (maj)", () => {
		assert.equal(p.parse("Xu̱ju̱n xi y'ét'a Mateo̱ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (maj)", () => {
		const samples = [
			"Xu̱ju̱n xi y'ét'a Mateo̱ 1:1",
			"Mt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (maj)", () => {
		assert.equal(p.parse("Xu̱ju̱n xi y'ét'a Marco̱ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mr. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (maj)", () => {
		const samples = [
			"Xu̱ju̱n xi y'ét'a Marco̱ 1:1",
			"Mr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (maj)", () => {
		assert.equal(p.parse("Xu̱ju̱n xi y'ét'a Luca̱ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lc. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (maj)", () => {
		const samples = [
			"Xu̱ju̱n xi y'ét'a Luca̱ 1:1",
			"Lc. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (maj)", () => {
		assert.equal(p.parse("Xu̱ju̱n xi tjun kits'ínntu nda̱ postru̱ Jua 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jn. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (maj)", () => {
		const samples = [
			"Xu̱ju̱n xi tjun kits'ínntu nda̱ postru̱ Jua 1:1",
			"1 Jn. 1:1",
			"1. Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (maj)", () => {
		assert.equal(p.parse("Xu̱ju̱n xi ma joho xi kits'ínntu nda̱ postru̱ Jua 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jn. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (maj)", () => {
		const samples = [
			"Xu̱ju̱n xi ma joho xi kits'ínntu nda̱ postru̱ Jua 1:1",
			"2 Jn. 1:1",
			"2. Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (maj)", () => {
		assert.equal(p.parse("Xu̱ju̱n xi ma jahan xi kits'ínntu nda̱ postru̱ Jua 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (maj)", () => {
		const samples = [
			"Xu̱ju̱n xi ma jahan xi kits'ínntu nda̱ postru̱ Jua 1:1",
			"3 Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (maj)", () => {
		assert.equal(p.parse("Xu̱ju̱n xi y'ét'a Jua 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (maj)", () => {
		const samples = [
			"Xu̱ju̱n xi y'ét'a Jua 1:1",
			"Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (maj)", () => {
		assert.equal(p.parse("Ni xi kits'ín já postru̱ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hch. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (maj)", () => {
		const samples = [
			"Ni xi kits'ín já postru̱ 1:1",
			"Hch. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (maj)", () => {
		assert.equal(p.parse("Xu̱ju̱n xi kin'ekjíhi̱ xu̱ta̱ ni̱nku̱ Roma̱ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ro. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (maj)", () => {
		const samples = [
			"Xu̱ju̱n xi kin'ekjíhi̱ xu̱ta̱ ni̱nku̱ Roma̱ 1:1",
			"Ro. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (maj)", () => {
		assert.equal(p.parse("1 Co. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Co. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Xu̱ju̱n xi tjun kin'ekjíhi̱ xu̱ta̱ ni̱nku̱ Corinto̱ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (maj)", () => {
		const samples = [
			"1 Co. 1:1",
			"1. Co. 1:1",
			"Xu̱ju̱n xi tjun kin'ekjíhi̱ xu̱ta̱ ni̱nku̱ Corinto̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (maj)", () => {
		assert.equal(p.parse("2 Co. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Co. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Xu̱ju̱n xi ma joho xi kin'ekjíhi̱ xu̱ta̱ ni̱nku̱ Corinto̱ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (maj)", () => {
		const samples = [
			"2 Co. 1:1",
			"2. Co. 1:1",
			"Xu̱ju̱n xi ma joho xi kin'ekjíhi̱ xu̱ta̱ ni̱nku̱ Corinto̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (maj)", () => {
		assert.equal(p.parse("Xu̱ju̱n xi kin'ekjíhi̱ xu̱ta̱ ni̱nku̱ Colosa̱ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (maj)", () => {
		const samples = [
			"Xu̱ju̱n xi kin'ekjíhi̱ xu̱ta̱ ni̱nku̱ Colosa̱ 1:1",
			"Col. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (maj)", () => {
		assert.equal(p.parse("Xu̱ju̱n xi kin'ekjíhi̱ xu̱ta̱ ni̱nku̱ Galaci̱a̱ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gá. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (maj)", () => {
		const samples = [
			"Xu̱ju̱n xi kin'ekjíhi̱ xu̱ta̱ ni̱nku̱ Galaci̱a̱ 1:1",
			"Gá. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (maj)", () => {
		assert.equal(p.parse("Xu̱ju̱n xi kin'ekjíhi̱ xu̱ta̱ ni̱nku̱ Efe̱so̱ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (maj)", () => {
		const samples = [
			"Xu̱ju̱n xi kin'ekjíhi̱ xu̱ta̱ ni̱nku̱ Efe̱so̱ 1:1",
			"Ef. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (maj)", () => {
		assert.equal(p.parse("Xu̱ju̱n xi kin'ekjíhi̱ xu̱ta̱ ni̱nku̱ Filipo̱ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (maj)", () => {
		const samples = [
			"Xu̱ju̱n xi kin'ekjíhi̱ xu̱ta̱ ni̱nku̱ Filipo̱ 1:1",
			"Fil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (maj)", () => {
		assert.equal(p.parse("1 Ts. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ts. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Xu̱ju̱n xi tjun kin'ekjíhi̱ xu̱ta̱ ni̱nku̱ Tesaloni̱ka̱ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (maj)", () => {
		const samples = [
			"1 Ts. 1:1",
			"1. Ts. 1:1",
			"Xu̱ju̱n xi tjun kin'ekjíhi̱ xu̱ta̱ ni̱nku̱ Tesaloni̱ka̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (maj)", () => {
		assert.equal(p.parse("2 Ts. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ts. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Xu̱ju̱n xi ma joho xi kin'ekjíhi̱ xu̱ta̱ ni̱nku̱ Tesaloni̱ka̱ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (maj)", () => {
		const samples = [
			"2 Ts. 1:1",
			"2. Ts. 1:1",
			"Xu̱ju̱n xi ma joho xi kin'ekjíhi̱ xu̱ta̱ ni̱nku̱ Tesaloni̱ka̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (maj)", () => {
		assert.equal(p.parse("1 Ti. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Xu̱ju̱n xi tjun kin'ekjíhi̱ Timoteo̱ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (maj)", () => {
		const samples = [
			"1 Ti. 1:1",
			"1. Ti. 1:1",
			"Xu̱ju̱n xi tjun kin'ekjíhi̱ Timoteo̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (maj)", () => {
		assert.equal(p.parse("2 Ti. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Xu̱ju̱n xi ma joho xi kin'ekjíhi̱ Timoteo̱ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (maj)", () => {
		const samples = [
			"2 Ti. 1:1",
			"2. Ti. 1:1",
			"Xu̱ju̱n xi ma joho xi kin'ekjíhi̱ Timoteo̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (maj)", () => {
		assert.equal(p.parse("Xu̱ju̱n xi kin'ekjíhi̱ Tito̱ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (maj)", () => {
		const samples = [
			"Xu̱ju̱n xi kin'ekjíhi̱ Tito̱ 1:1",
			"Tit. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (maj)", () => {
		assert.equal(p.parse("Xu̱ju̱n xi kin'ekjíhi̱ Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (maj)", () => {
		const samples = [
			"Xu̱ju̱n xi kin'ekjíhi̱ Filemon 1:1",
			"Flm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (maj)", () => {
		assert.equal(p.parse("Xu̱ju̱n xi kin'ekjíhi̱ xu̱ta̱ Hebreo̱ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("He. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (maj)", () => {
		const samples = [
			"Xu̱ju̱n xi kin'ekjíhi̱ xu̱ta̱ Hebreo̱ 1:1",
			"He. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (maj)", () => {
		assert.equal(p.parse("Xu̱ju̱n xi kits'ínntu Santiago̱ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Stg. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (maj)", () => {
		const samples = [
			"Xu̱ju̱n xi kits'ínntu Santiago̱ 1:1",
			"Stg. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (maj)", () => {
		assert.equal(p.parse("1 P. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. P. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Xu̱ju̱n xi tjun kits'ínntu nda̱ postru̱ Pedro̱ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (maj)", () => {
		const samples = [
			"1 P. 1:1",
			"1. P. 1:1",
			"Xu̱ju̱n xi tjun kits'ínntu nda̱ postru̱ Pedro̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (maj)", () => {
		assert.equal(p.parse("2 P. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. P. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Xu̱ju̱n xi ma joho xi kits'ínntu nda̱ postru̱ Pedro̱ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (maj)", () => {
		const samples = [
			"2 P. 1:1",
			"2. P. 1:1",
			"Xu̱ju̱n xi ma joho xi kits'ínntu nda̱ postru̱ Pedro̱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (maj)", () => {
		assert.equal(p.parse("Xu̱ju̱n xi kits'ínntu Juda̱ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (maj)", () => {
		const samples = [
			"Xu̱ju̱n xi kits'ínntu Juda̱ 1:1",
			"Jud. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (maj)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (maj)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Xu̱ju̱n xi tjun kits'ínntu nda̱ postru̱ Jua - Xu̱ju̱n xi ma jahan xi kits'ínntu nda̱ postru̱ Jua").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Xu̱ju̱n xi tjun kits'ínntu nda̱ postru̱ Jua – Xu̱ju̱n xi ma jahan xi kits'ínntu nda̱ postru̱ Jua").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Xu̱ju̱n xi tjun kits'ínntu nda̱ postru̱ Jua — Xu̱ju̱n xi ma jahan xi kits'ínntu nda̱ postru̱ Jua").osis(), "1John.1-3John.1");
	});
});
