import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/fut.js";

describe("Localized book Rev (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (fut)", () => {
		assert.equal(p.parse("Nokofarairo O Anea Keimai, 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Nokofarairo O Anea Keimai 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (fut)", () => {
		const samples = [
			"Nokofarairo O Anea Keimai, 1:1",
			"Nokofarairo O Anea Keimai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (fut)", () => {
		assert.equal(p.parse("Mathius, 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matiu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (fut)", () => {
		const samples = [
			"Mathius, 1:1",
			"Matiu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (fut)", () => {
		assert.equal(p.parse("Markus, 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (fut)", () => {
		const samples = [
			"Markus, 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (fut)", () => {
		assert.equal(p.parse("Lukus, 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (fut)", () => {
		const samples = [
			"Lukus, 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (fut)", () => {
		assert.equal(p.parse("Fakatoru Joanes. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Fakatoru Joan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (fut)", () => {
		const samples = [
			"Fakatoru Joanes. 1:1",
			"Fakatoru Joan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (fut)", () => {
		assert.equal(p.parse("Fakatasi Joanes, 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Fakatasi Joan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Fakatasi. Joanes, 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Fakatasi. Joan 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (fut)", () => {
		const samples = [
			"Fakatasi Joanes, 1:1",
			"Fakatasi Joan 1:1",
			"Fakatasi. Joanes, 1:1",
			"Fakatasi. Joan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (fut)", () => {
		assert.equal(p.parse("Joanes, 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (fut)", () => {
		const samples = [
			"Joanes, 1:1",
			"Joan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (fut)", () => {
		assert.equal(p.parse("Fakarua Joanes. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Fakarua Joan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Fakarua. Joanes. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Fakarua. Joan 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (fut)", () => {
		const samples = [
			"Fakarua Joanes. 1:1",
			"Fakarua Joan 1:1",
			"Fakarua. Joanes. 1:1",
			"Fakarua. Joan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (fut)", () => {
		assert.equal(p.parse("Avere O Apostolo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Avere 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (fut)", () => {
		const samples = [
			"Avere O Apostolo 1:1",
			"Avere 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (fut)", () => {
		assert.equal(p.parse("Romanis, 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roman 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (fut)", () => {
		const samples = [
			"Romanis, 1:1",
			"Roman 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (fut)", () => {
		assert.equal(p.parse("Fakatasi Korinthus, 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Fakatasi Korin 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Fakatasi. Korinthus, 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Fakatasi. Korin 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (fut)", () => {
		const samples = [
			"Fakatasi Korinthus, 1:1",
			"Fakatasi Korin 1:1",
			"Fakatasi. Korinthus, 1:1",
			"Fakatasi. Korin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (fut)", () => {
		assert.equal(p.parse("Fakarua Korinthus, 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Fakarua Korin 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Fakarua. Korinthus, 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Fakarua. Korin 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (fut)", () => {
		const samples = [
			"Fakarua Korinthus, 1:1",
			"Fakarua Korin 1:1",
			"Fakarua. Korinthus, 1:1",
			"Fakarua. Korin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (fut)", () => {
		assert.equal(p.parse("Kolose, 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolose 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (fut)", () => {
		const samples = [
			"Kolose, 1:1",
			"Kolose 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (fut)", () => {
		assert.equal(p.parse("Caleisa, 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Caleisa 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (fut)", () => {
		const samples = [
			"Caleisa, 1:1",
			"Caleisa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (fut)", () => {
		assert.equal(p.parse("Efesus, 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesus 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (fut)", () => {
		const samples = [
			"Efesus, 1:1",
			"Efesus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (fut)", () => {
		assert.equal(p.parse("Felepai, 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Felepai 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (fut)", () => {
		const samples = [
			"Felepai, 1:1",
			"Felepai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (fut)", () => {
		assert.equal(p.parse("Fakatasi Thisalonaika, 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Fakatasi Thisa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Fakatasi. Thisalonaika, 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Fakatasi. Thisa 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (fut)", () => {
		const samples = [
			"Fakatasi Thisalonaika, 1:1",
			"Fakatasi Thisa 1:1",
			"Fakatasi. Thisalonaika, 1:1",
			"Fakatasi. Thisa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (fut)", () => {
		assert.equal(p.parse("Fakarua Thisalonaika, 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Fakarua Thisa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Fakarua. Thisalonaika, 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Fakarua. Thisa 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (fut)", () => {
		const samples = [
			"Fakarua Thisalonaika, 1:1",
			"Fakarua Thisa 1:1",
			"Fakarua. Thisalonaika, 1:1",
			"Fakarua. Thisa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (fut)", () => {
		assert.equal(p.parse("Fakatasi Timotheus, 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Fakatasi Timo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Fakatasi. Timotheus, 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Fakatasi. Timo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (fut)", () => {
		const samples = [
			"Fakatasi Timotheus, 1:1",
			"Fakatasi Timo 1:1",
			"Fakatasi. Timotheus, 1:1",
			"Fakatasi. Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (fut)", () => {
		assert.equal(p.parse("Fakarua Timotaheus, 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Fakarua Timo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Fakarua. Timotaheus, 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Fakarua. Timo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (fut)", () => {
		const samples = [
			"Fakarua Timotaheus, 1:1",
			"Fakarua Timo 1:1",
			"Fakarua. Timotaheus, 1:1",
			"Fakarua. Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (fut)", () => {
		assert.equal(p.parse("Taitus, 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Taitus 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (fut)", () => {
		const samples = [
			"Taitus, 1:1",
			"Taitus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (fut)", () => {
		assert.equal(p.parse("Felimon. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Felimon 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (fut)", () => {
		const samples = [
			"Felimon. 1:1",
			"Felimon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (fut)", () => {
		assert.equal(p.parse("Hibru, 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hibru 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (fut)", () => {
		const samples = [
			"Hibru, 1:1",
			"Hibru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (fut)", () => {
		assert.equal(p.parse("Jacobus, 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jacob 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (fut)", () => {
		const samples = [
			"Jacobus, 1:1",
			"Jacob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (fut)", () => {
		assert.equal(p.parse("Fakatasi Pitrus, 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Fakatasi Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Fakatasi. Pitrus, 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Fakatasi. Pita 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (fut)", () => {
		const samples = [
			"Fakatasi Pitrus, 1:1",
			"Fakatasi Pita 1:1",
			"Fakatasi. Pitrus, 1:1",
			"Fakatasi. Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (fut)", () => {
		assert.equal(p.parse("Fakarua Pitrus, 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Fakarua Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Fakarua. Pitrus, 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Fakarua. Pita 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (fut)", () => {
		const samples = [
			"Fakarua Pitrus, 1:1",
			"Fakarua Pita 1:1",
			"Fakarua. Pitrus, 1:1",
			"Fakarua. Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (fut)", () => {
		assert.equal(p.parse("Jute. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (fut)", () => {
		const samples = [
			"Jute. 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (fut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (fut)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Fakatasi Joanes, - Fakatoru Joanes.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Fakatasi Joanes, – Fakatoru Joanes.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Fakatasi Joanes, — Fakatoru Joanes.").osis(), "1John.1-3John.1");
	});
});
