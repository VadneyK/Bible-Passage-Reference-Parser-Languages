import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/alt.js";

describe("Localized book Rev (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (alt)", () => {
		assert.equal(p.parse("Ачылта 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (alt)", () => {
		const samples = [
			"Ачылта 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (alt)", () => {
		assert.equal(p.parse("Матфей 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Мф. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (alt)", () => {
		const samples = [
			"Матфей 1:1",
			"Мф. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (alt)", () => {
		assert.equal(p.parse("Марк 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Мк. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (alt)", () => {
		const samples = [
			"Марк 1:1",
			"Мк. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (alt)", () => {
		assert.equal(p.parse("Лука 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Лк. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (alt)", () => {
		const samples = [
			"Лука 1:1",
			"Лк. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (alt)", () => {
		assert.equal(p.parse("Иоанныҥ 1-кы самаразы 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (alt)", () => {
		const samples = [
			"Иоанныҥ 1-кы самаразы 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (alt)", () => {
		assert.equal(p.parse("Иоанныҥ 2-чи самаразы 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (alt)", () => {
		const samples = [
			"Иоанныҥ 2-чи самаразы 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (alt)", () => {
		assert.equal(p.parse("Иоанныҥ 3-чи самаразы 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (alt)", () => {
		const samples = [
			"Иоанныҥ 3-чи самаразы 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (alt)", () => {
		assert.equal(p.parse("Иоанн 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ин. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (alt)", () => {
		const samples = [
			"Иоанн 1:1",
			"Ин. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (alt)", () => {
		assert.equal(p.parse("Апостолдордыҥ керектери 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (alt)", () => {
		const samples = [
			"Апостолдордыҥ керектери 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (alt)", () => {
		assert.equal(p.parse("Римдегилерге 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (alt)", () => {
		const samples = [
			"Римдегилерге 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (alt)", () => {
		assert.equal(p.parse("1 Коринфтегилерге 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Кор. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Коринфтегилерге 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Кор. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (alt)", () => {
		const samples = [
			"1 Коринфтегилерге 1:1",
			"1 Кор. 1:1",
			"1. Коринфтегилерге 1:1",
			"1. Кор. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (alt)", () => {
		assert.equal(p.parse("2 Коринфтегилерге 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Коринфтегилерге 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (alt)", () => {
		const samples = [
			"2 Коринфтегилерге 1:1",
			"2. Коринфтегилерге 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (alt)", () => {
		assert.equal(p.parse("Колоссыдагыларга серкпеге самаразы 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (alt)", () => {
		const samples = [
			"Колоссыдагыларга серкпеге самаразы 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (alt)", () => {
		assert.equal(p.parse("Галаттарга 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (alt)", () => {
		const samples = [
			"Галаттарга 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (alt)", () => {
		assert.equal(p.parse("Ефестегилерге 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (alt)", () => {
		const samples = [
			"Ефестегилерге 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (alt)", () => {
		assert.equal(p.parse("Филиппыдагыларга 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (alt)", () => {
		const samples = [
			"Филиппыдагыларга 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (alt)", () => {
		assert.equal(p.parse("1 Фессалоникадагыларга 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Фессалоникадагыларга 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (alt)", () => {
		const samples = [
			"1 Фессалоникадагыларга 1:1",
			"1. Фессалоникадагыларга 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (alt)", () => {
		assert.equal(p.parse("2 Фессалоникадагыларга 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Фессалоникадагыларга 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (alt)", () => {
		const samples = [
			"2 Фессалоникадагыларга 1:1",
			"2. Фессалоникадагыларга 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (alt)", () => {
		assert.equal(p.parse("1 Тимофейге 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Тимофейге 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (alt)", () => {
		const samples = [
			"1 Тимофейге 1:1",
			"1. Тимофейге 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (alt)", () => {
		assert.equal(p.parse("2 Тимофейге 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Тимофейге 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (alt)", () => {
		const samples = [
			"2 Тимофейге 1:1",
			"2. Тимофейге 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (alt)", () => {
		assert.equal(p.parse("Титке 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (alt)", () => {
		const samples = [
			"Титке 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (alt)", () => {
		assert.equal(p.parse("Филимонго 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (alt)", () => {
		const samples = [
			"Филимонго 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (alt)", () => {
		assert.equal(p.parse("Еврейлерге 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (alt)", () => {
		const samples = [
			"Еврейлерге 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (alt)", () => {
		assert.equal(p.parse("Иаковтыҥ самаразы 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (alt)", () => {
		const samples = [
			"Иаковтыҥ самаразы 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (alt)", () => {
		assert.equal(p.parse("Петрдыҥ 1-кы самаразы 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (alt)", () => {
		const samples = [
			"Петрдыҥ 1-кы самаразы 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (alt)", () => {
		assert.equal(p.parse("Петрдыҥ 2-чи самаразы 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (alt)", () => {
		const samples = [
			"Петрдыҥ 2-чи самаразы 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (alt)", () => {
		assert.equal(p.parse("Иуданыҥ самаразы 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Иуда 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (alt)", () => {
		const samples = [
			"Иуданыҥ самаразы 1:1",
			"Иуда 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (alt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (alt)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Иоанныҥ 1-кы самаразы - Иоанныҥ 3-чи самаразы").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Иоанныҥ 1-кы самаразы – Иоанныҥ 3-чи самаразы").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Иоанныҥ 1-кы самаразы — Иоанныҥ 3-чи самаразы").osis(), "1John.1-3John.1");
	});
});
