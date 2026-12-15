import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/vut.js";

describe("Localized book Rev (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (vut)", () => {
		assert.equal(p.parse("Àpòkàlîb 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Àp 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (vut)", () => {
		const samples = [
			"Àpòkàlîb 1:1",
			"Àp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (vut)", () => {
		assert.equal(p.parse("Màtíyò 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mà 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (vut)", () => {
		const samples = [
			"Màtíyò 1:1",
			"Mà 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (vut)", () => {
		assert.equal(p.parse("Máàrk 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Má 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (vut)", () => {
		const samples = [
			"Máàrk 1:1",
			"Má 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (vut)", () => {
		assert.equal(p.parse("Lúkàs 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lú 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (vut)", () => {
		const samples = [
			"Lúkàs 1:1",
			"Lú 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (vut)", () => {
		assert.equal(p.parse("1 Jâŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jâ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jâŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jâ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (vut)", () => {
		const samples = [
			"1 Jâŋ 1:1",
			"1 Jâ 1:1",
			"1. Jâŋ 1:1",
			"1. Jâ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (vut)", () => {
		assert.equal(p.parse("2 Jâŋ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jâ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jâŋ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jâ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (vut)", () => {
		const samples = [
			"2 Jâŋ 1:1",
			"2 Jâ 1:1",
			"2. Jâŋ 1:1",
			"2. Jâ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (vut)", () => {
		assert.equal(p.parse("3 Jâŋ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jâ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jâŋ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Jâ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (vut)", () => {
		const samples = [
			"3 Jâŋ 1:1",
			"3 Jâ 1:1",
			"3. Jâŋ 1:1",
			"3. Jâ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (vut)", () => {
		assert.equal(p.parse("Jâŋ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (vut)", () => {
		const samples = [
			"Jâŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (vut)", () => {
		assert.equal(p.parse("Ə́rɨ́b nùb tómé yi ə́llé 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ə 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (vut)", () => {
		const samples = [
			"Ə́rɨ́b nùb tómé yi ə́llé 1:1",
			"Ə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (vut)", () => {
		assert.equal(p.parse("Nùb róòm 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (vut)", () => {
		const samples = [
			"Nùb róòm 1:1",
			"Rm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (vut)", () => {
		assert.equal(p.parse("1 Nùb Kòréèntə̀ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Nùb Kòréèntə̀ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (vut)", () => {
		const samples = [
			"1 Nùb Kòréèntə̀ 1:1",
			"1. Nùb Kòréèntə̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (vut)", () => {
		assert.equal(p.parse("2 Nùb Kòréèntə̀ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Nùb Kòréèntə̀ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (vut)", () => {
		const samples = [
			"2 Nùb Kòréèntə̀ 1:1",
			"2. Nùb Kòréèntə̀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (vut)", () => {
		assert.equal(p.parse("Nùb Kòlóòs 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (vut)", () => {
		const samples = [
			"Nùb Kòlóòs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (vut)", () => {
		assert.equal(p.parse("Nùb Gàlàtíì 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (vut)", () => {
		const samples = [
			"Nùb Gàlàtíì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (vut)", () => {
		assert.equal(p.parse("Nùb Èféès 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (vut)", () => {
		const samples = [
			"Nùb Èféès 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (vut)", () => {
		assert.equal(p.parse("Nùb Fìlíìb 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (vut)", () => {
		const samples = [
			"Nùb Fìlíìb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (vut)", () => {
		assert.equal(p.parse("1 Nùb Tèsàlòníìk 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Nùb Tèsàlòníìk 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (vut)", () => {
		const samples = [
			"1 Nùb Tèsàlòníìk 1:1",
			"1. Nùb Tèsàlòníìk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (vut)", () => {
		assert.equal(p.parse("2 Nùb Tèsàlòníìk 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Nùb Tèsàlòníìk 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (vut)", () => {
		const samples = [
			"2 Nùb Tèsàlòníìk 1:1",
			"2. Nùb Tèsàlòníìk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (vut)", () => {
		assert.equal(p.parse("1 Tìmòtê 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tì 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tìmòtê 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tì 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (vut)", () => {
		const samples = [
			"1 Tìmòtê 1:1",
			"1 Tì 1:1",
			"1. Tìmòtê 1:1",
			"1. Tì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (vut)", () => {
		assert.equal(p.parse("2 Tìmòtê 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tì 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tìmòtê 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tì 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (vut)", () => {
		const samples = [
			"2 Tìmòtê 1:1",
			"2 Tì 1:1",
			"2. Tìmòtê 1:1",
			"2. Tì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (vut)", () => {
		assert.equal(p.parse("Tît 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tî 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (vut)", () => {
		const samples = [
			"Tît 1:1",
			"Tî 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (vut)", () => {
		assert.equal(p.parse("Fìlèmôŋ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fì 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (vut)", () => {
		const samples = [
			"Fìlèmôŋ 1:1",
			"Fì 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (vut)", () => {
		assert.equal(p.parse("Gbàŋ Èbɨ̀rə́ə̀ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Gb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (vut)", () => {
		const samples = [
			"Gbàŋ Èbɨ̀rə́ə̀ 1:1",
			"Gb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (vut)", () => {
		assert.equal(p.parse("Jâk 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (vut)", () => {
		const samples = [
			"Jâk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (vut)", () => {
		assert.equal(p.parse("1 Píyéèr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pí 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Píyéèr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pí 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (vut)", () => {
		const samples = [
			"1 Píyéèr 1:1",
			"1 Pí 1:1",
			"1. Píyéèr 1:1",
			"1. Pí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (vut)", () => {
		assert.equal(p.parse("2 Píyéèr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pí 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Píyéèr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pí 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (vut)", () => {
		const samples = [
			"2 Píyéèr 1:1",
			"2 Pí 1:1",
			"2. Píyéèr 1:1",
			"2. Pí 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (vut)", () => {
		assert.equal(p.parse("Jûdə̀ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jû 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (vut)", () => {
		const samples = [
			"Jûdə̀ 1:1",
			"Jû 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John,Jas (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John,Jas (vut)", () => {
		assert.equal(p.parse("Jâ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John,Jas (vut)", () => {
		const samples = [
			"Jâ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor,1Thess (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor,1Thess (vut)", () => {
		assert.equal(p.parse("1 Nù 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Nù 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor,1Thess (vut)", () => {
		const samples = [
			"1 Nù 1:1",
			"1. Nù 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor,2Thess (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor,2Thess (vut)", () => {
		assert.equal(p.parse("2 Nù 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Nù 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor,2Thess (vut)", () => {
		const samples = [
			"2 Nù 1:1",
			"2. Nù 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (vut)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (vut)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jâŋ - 3 Jâŋ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jâŋ – 3 Jâŋ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jâŋ — 3 Jâŋ").osis(), "1John.1-3John.1");
	});
});
