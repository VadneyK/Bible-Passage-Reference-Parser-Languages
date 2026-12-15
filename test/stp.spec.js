import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/stp.js";

describe("Localized book Rev (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (stp)", () => {
		assert.equal(p.parse("Nat Jax Tɨ Tɨɨ Gu Juan 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ap. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (stp)", () => {
		const samples = [
			"Nat Jax Tɨ Tɨɨ Gu Juan 1:1",
			"Ap. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (stp)", () => {
		assert.equal(p.parse("Mateo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (stp)", () => {
		const samples = [
			"Mateo 1:1",
			"Mt. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (stp)", () => {
		assert.equal(p.parse("Maarkos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mr. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (stp)", () => {
		const samples = [
			"Maarkos 1:1",
			"Mr. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (stp)", () => {
		assert.equal(p.parse("Luukas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lc. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (stp)", () => {
		const samples = [
			"Luukas 1:1",
			"Lc. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (stp)", () => {
		assert.equal(p.parse("1 Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Juan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jn. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (stp)", () => {
		const samples = [
			"1 Juan 1:1",
			"1 Jn. 1:1",
			"1. Juan 1:1",
			"1. Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (stp)", () => {
		assert.equal(p.parse("2 Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Juan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jn. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (stp)", () => {
		const samples = [
			"2 Juan 1:1",
			"2 Jn. 1:1",
			"2. Juan 1:1",
			"2. Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (stp)", () => {
		assert.equal(p.parse("3 Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Juan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jn. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (stp)", () => {
		const samples = [
			"3 Juan 1:1",
			"3 Jn. 1:1",
			"3. Juan 1:1",
			"3. Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (stp)", () => {
		assert.equal(p.parse("Juan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (stp)", () => {
		const samples = [
			"Juan 1:1",
			"Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (stp)", () => {
		assert.equal(p.parse("Gu Noonbiꞌñ Guch Xoiꞌkam 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hch. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (stp)", () => {
		const samples = [
			"Gu Noonbiꞌñ Guch Xoiꞌkam 1:1",
			"Hch. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (stp)", () => {
		assert.equal(p.parse("Rooma Kam 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ro. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (stp)", () => {
		const samples = [
			"Rooma Kam 1:1",
			"Ro. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (stp)", () => {
		assert.equal(p.parse("1 Koriinto Kam 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Co. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Koriinto Kam 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Co. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (stp)", () => {
		const samples = [
			"1 Koriinto Kam 1:1",
			"1 Co. 1:1",
			"1. Koriinto Kam 1:1",
			"1. Co. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (stp)", () => {
		assert.equal(p.parse("2 Koriinto Kam 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Co. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Koriinto Kam 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Co. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (stp)", () => {
		const samples = [
			"2 Koriinto Kam 1:1",
			"2 Co. 1:1",
			"2. Koriinto Kam 1:1",
			"2. Co. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (stp)", () => {
		assert.equal(p.parse("Koloosas Kam 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (stp)", () => {
		const samples = [
			"Koloosas Kam 1:1",
			"Col. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (stp)", () => {
		assert.equal(p.parse("Galaasia Kam 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gá. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (stp)", () => {
		const samples = [
			"Galaasia Kam 1:1",
			"Gá. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (stp)", () => {
		assert.equal(p.parse("Eepeso Kam 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (stp)", () => {
		const samples = [
			"Eepeso Kam 1:1",
			"Ef. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (stp)", () => {
		assert.equal(p.parse("Piliipos Kam 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (stp)", () => {
		const samples = [
			"Piliipos Kam 1:1",
			"Fil. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (stp)", () => {
		assert.equal(p.parse("1 Tesaloonika Kam 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Ts. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloonika Kam 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Ts. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (stp)", () => {
		const samples = [
			"1 Tesaloonika Kam 1:1",
			"1 Ts. 1:1",
			"1. Tesaloonika Kam 1:1",
			"1. Ts. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (stp)", () => {
		assert.equal(p.parse("2 Tesaloonika Kam 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Ts. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloonika Kam 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Ts. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (stp)", () => {
		const samples = [
			"2 Tesaloonika Kam 1:1",
			"2 Ts. 1:1",
			"2. Tesaloonika Kam 1:1",
			"2. Ts. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (stp)", () => {
		assert.equal(p.parse("1 Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ti. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ti. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (stp)", () => {
		const samples = [
			"1 Timoteo 1:1",
			"1 Ti. 1:1",
			"1. Timoteo 1:1",
			"1. Ti. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (stp)", () => {
		assert.equal(p.parse("2 Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ti. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ti. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (stp)", () => {
		const samples = [
			"2 Timoteo 1:1",
			"2 Ti. 1:1",
			"2. Timoteo 1:1",
			"2. Ti. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (stp)", () => {
		assert.equal(p.parse("Tiito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (stp)", () => {
		const samples = [
			"Tiito 1:1",
			"Tit. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (stp)", () => {
		assert.equal(p.parse("Pilimoon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (stp)", () => {
		const samples = [
			"Pilimoon 1:1",
			"Flm. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (stp)", () => {
		assert.equal(p.parse("Israel Kam 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("He. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (stp)", () => {
		const samples = [
			"Israel Kam 1:1",
			"He. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (stp)", () => {
		assert.equal(p.parse("Santiago 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Stg. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (stp)", () => {
		const samples = [
			"Santiago 1:1",
			"Stg. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (stp)", () => {
		assert.equal(p.parse("1 Peegro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 P. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peegro 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. P. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (stp)", () => {
		const samples = [
			"1 Peegro 1:1",
			"1 P. 1:1",
			"1. Peegro 1:1",
			"1. P. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (stp)", () => {
		assert.equal(p.parse("2 Peegro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 P. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peegro 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. P. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (stp)", () => {
		const samples = [
			"2 Peegro 1:1",
			"2 P. 1:1",
			"2. Peegro 1:1",
			"2. P. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (stp)", () => {
		assert.equal(p.parse("Juudas 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (stp)", () => {
		const samples = [
			"Juudas 1:1",
			"Jud. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (stp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (stp)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Juan - 3 Juan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Juan – 3 Juan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Juan — 3 Juan").osis(), "1John.1-3John.1");
	});
});
