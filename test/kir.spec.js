import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kir.js";

describe("Localized book Gen (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kir)", () => {
		assert.equal(p.parse("Башталыш 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Баш. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kir)", () => {
		const samples = [
			"Башталыш 1:1",
			"Баш. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kir)", () => {
		assert.equal(p.parse("Аян 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kir)", () => {
		const samples = [
			"Аян 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (kir)", () => {
		assert.equal(p.parse("Жашыя 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Жаш. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (kir)", () => {
		const samples = [
			"Жашыя 1:1",
			"Жаш. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (kir)", () => {
		assert.equal(p.parse("Бийлер 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Бий. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (kir)", () => {
		const samples = [
			"Бийлер 1:1",
			"Бий. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (kir)", () => {
		assert.equal(p.parse("Рут 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (kir)", () => {
		const samples = [
			"Рут 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (kir)", () => {
		assert.equal(p.parse("Эстер 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Эст. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (kir)", () => {
		const samples = [
			"Эстер 1:1",
			"Эст. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (kir)", () => {
		assert.equal(p.parse("Жунус 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Жун. 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (kir)", () => {
		const samples = [
			"Жунус 1:1",
			"Жун. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kir)", () => {
		assert.equal(p.parse("Матай 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мт. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kir)", () => {
		const samples = [
			"Матай 1:1",
			"Мт. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kir)", () => {
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мк. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kir)", () => {
		const samples = [
			"Марк 1:1",
			"Мк. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kir)", () => {
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kir)", () => {
		const samples = [
			"Лука 1:1",
			"Лк. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kir)", () => {
		assert.equal(p.parse("1Жкн. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Жакан 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Жакан 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kir)", () => {
		const samples = [
			"1Жкн. 1:1",
			"1 Жакан 1:1",
			"1. Жакан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kir)", () => {
		assert.equal(p.parse("2Жкн. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Жакан 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Жакан 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kir)", () => {
		const samples = [
			"2Жкн. 1:1",
			"2 Жакан 1:1",
			"2. Жакан 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kir)", () => {
		assert.equal(p.parse("3 Жакан 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Жкн. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kir)", () => {
		const samples = [
			"3 Жакан 1:1",
			"3 Жкн. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kir)", () => {
		assert.equal(p.parse("Жакан 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Жкн. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kir)", () => {
		const samples = [
			"Жакан 1:1",
			"Жкн. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kir)", () => {
		assert.equal(p.parse("Элчилер 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Элч. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kir)", () => {
		const samples = [
			"Элчилер 1:1",
			"Элч. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kir)", () => {
		assert.equal(p.parse("Римдиктерге 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Рим. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kir)", () => {
		const samples = [
			"Римдиктерге 1:1",
			"Рим. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kir)", () => {
		assert.equal(p.parse("1 Корунттуктар 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Корунттуктар 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Кор. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kir)", () => {
		const samples = [
			"1 Корунттуктар 1:1",
			"1. Корунттуктар 1:1",
			"1Кор. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kir)", () => {
		assert.equal(p.parse("2 Корунттуктар 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Корунттуктар 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Кор. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kir)", () => {
		const samples = [
			"2 Корунттуктар 1:1",
			"2. Корунттуктар 1:1",
			"2Кор. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kir)", () => {
		assert.equal(p.parse("Колостуктар 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Кол. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kir)", () => {
		const samples = [
			"Колостуктар 1:1",
			"Кол. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kir)", () => {
		assert.equal(p.parse("Галатиялыктар 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Гал. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kir)", () => {
		const samples = [
			"Галатиялыктар 1:1",
			"Гал. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kir)", () => {
		assert.equal(p.parse("Эфестиктер 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Эф. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kir)", () => {
		const samples = [
			"Эфестиктер 1:1",
			"Эф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kir)", () => {
		assert.equal(p.parse("Филипиялыктар 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Флп. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kir)", () => {
		const samples = [
			"Филипиялыктар 1:1",
			"Флп. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kir)", () => {
		assert.equal(p.parse("1 Тесалоникалыктар 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Тесалоникалыктар 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Тес. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kir)", () => {
		const samples = [
			"1 Тесалоникалыктар 1:1",
			"1. Тесалоникалыктар 1:1",
			"1Тес. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kir)", () => {
		assert.equal(p.parse("2 Тесалоникалыктар 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Тесалоникалыктар 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Тес. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kir)", () => {
		const samples = [
			"2 Тесалоникалыктар 1:1",
			"2. Тесалоникалыктар 1:1",
			"2Тес. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kir)", () => {
		assert.equal(p.parse("1 Тиметей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тиметей 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Тим. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kir)", () => {
		const samples = [
			"1 Тиметей 1:1",
			"1. Тиметей 1:1",
			"1Тим. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kir)", () => {
		assert.equal(p.parse("2 Тиметей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тиметей 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Тим. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kir)", () => {
		const samples = [
			"2 Тиметей 1:1",
			"2. Тиметей 1:1",
			"2Тим. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kir)", () => {
		assert.equal(p.parse("Тит 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kir)", () => {
		const samples = [
			"Тит 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kir)", () => {
		assert.equal(p.parse("Филимон 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Флм. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kir)", () => {
		const samples = [
			"Филимон 1:1",
			"Флм. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kir)", () => {
		assert.equal(p.parse("Эврейлер 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Эвр. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kir)", () => {
		const samples = [
			"Эврейлер 1:1",
			"Эвр. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kir)", () => {
		assert.equal(p.parse("Жакып 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Жкп. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kir)", () => {
		const samples = [
			"Жакып 1:1",
			"Жкп. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kir)", () => {
		assert.equal(p.parse("1 Петир 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Петир 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Пет. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kir)", () => {
		const samples = [
			"1 Петир 1:1",
			"1. Петир 1:1",
			"1Пет. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kir)", () => {
		assert.equal(p.parse("2 Петир 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Петир 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Пет. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kir)", () => {
		const samples = [
			"2 Петир 1:1",
			"2. Петир 1:1",
			"2Пет. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kir)", () => {
		assert.equal(p.parse("Иуда 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kir)", () => {
		const samples = [
			"Иуда 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kir)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kir)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Жкн. - 3 Жакан").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Жкн. – 3 Жакан").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Жкн. — 3 Жакан").osis(), "1John.1-3John.1");
	});
});
