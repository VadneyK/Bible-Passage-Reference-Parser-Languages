import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/atg.js";

describe("Localized book Rev (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (atg)", () => {
		assert.equal(p.parse("Irọkhasẹ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Irọ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (atg)", () => {
		const samples = [
			"Irọkhasẹ 1:1",
			"Irọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (atg)", () => {
		assert.equal(p.parse("iMatiu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("iMat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (atg)", () => {
		const samples = [
			"iMatiu 1:1",
			"iMat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (atg)", () => {
		assert.equal(p.parse("iMaki 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("iMak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (atg)", () => {
		const samples = [
			"iMaki 1:1",
			"iMak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (atg)", () => {
		assert.equal(p.parse("iLuku 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("iLuk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (atg)", () => {
		const samples = [
			"iLuku 1:1",
			"iLuk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (atg)", () => {
		assert.equal(p.parse("1 iJọni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 iJọn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. iJọni 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. iJọn 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (atg)", () => {
		const samples = [
			"1 iJọni 1:1",
			"1 iJọn 1:1",
			"1. iJọni 1:1",
			"1. iJọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (atg)", () => {
		assert.equal(p.parse("2 iJọni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 iJọn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. iJọni 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. iJọn 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (atg)", () => {
		const samples = [
			"2 iJọni 1:1",
			"2 iJọn 1:1",
			"2. iJọni 1:1",
			"2. iJọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (atg)", () => {
		assert.equal(p.parse("3 iJọni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 iJọn 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. iJọni 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. iJọn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (atg)", () => {
		const samples = [
			"3 iJọni 1:1",
			"3 iJọn 1:1",
			"3. iJọni 1:1",
			"3. iJọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (atg)", () => {
		assert.equal(p.parse("iJọni 1:1").osis(), "John.1.1");
		assert.equal(p.parse("iJọn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (atg)", () => {
		const samples = [
			"iJọni 1:1",
			"iJọn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (atg)", () => {
		assert.equal(p.parse("Ikanya 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ika 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (atg)", () => {
		const samples = [
			"Ikanya 1:1",
			"Ika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (atg)", () => {
		assert.equal(p.parse("iRoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("iRom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (atg)", () => {
		const samples = [
			"iRoma 1:1",
			"iRom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (atg)", () => {
		assert.equal(p.parse("1 iKọritia 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 iKọri 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. iKọritia 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. iKọri 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (atg)", () => {
		const samples = [
			"1 iKọritia 1:1",
			"1 iKọri 1:1",
			"1. iKọritia 1:1",
			"1. iKọri 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (atg)", () => {
		assert.equal(p.parse("2 iKọritia 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 iKọri 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. iKọritia 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. iKọri 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (atg)", () => {
		const samples = [
			"2 iKọritia 1:1",
			"2 iKọri 1:1",
			"2. iKọritia 1:1",
			"2. iKọri 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (atg)", () => {
		assert.equal(p.parse("iKolosha 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("iKolo 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (atg)", () => {
		const samples = [
			"iKolosha 1:1",
			"iKolo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (atg)", () => {
		assert.equal(p.parse("iGalesha 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("iGal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (atg)", () => {
		const samples = [
			"iGalesha 1:1",
			"iGal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (atg)", () => {
		assert.equal(p.parse("Ẹfisha 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ẹfi 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (atg)", () => {
		const samples = [
			"Ẹfisha 1:1",
			"Ẹfi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (atg)", () => {
		assert.equal(p.parse("iFilipia 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("iFili 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (atg)", () => {
		const samples = [
			"iFilipia 1:1",
			"iFili 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (atg)", () => {
		assert.equal(p.parse("1 iTẹsalonia 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 iTẹsa 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. iTẹsalonia 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. iTẹsa 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (atg)", () => {
		const samples = [
			"1 iTẹsalonia 1:1",
			"1 iTẹsa 1:1",
			"1. iTẹsalonia 1:1",
			"1. iTẹsa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (atg)", () => {
		assert.equal(p.parse("2 iTẹsalonia 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 iTẹsa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. iTẹsalonia 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. iTẹsa 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (atg)", () => {
		const samples = [
			"2 iTẹsalonia 1:1",
			"2 iTẹsa 1:1",
			"2. iTẹsalonia 1:1",
			"2. iTẹsa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (atg)", () => {
		assert.equal(p.parse("1 Itimoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 iTimo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Itimoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. iTimo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (atg)", () => {
		const samples = [
			"1 Itimoti 1:1",
			"1 iTimo 1:1",
			"1. Itimoti 1:1",
			"1. iTimo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (atg)", () => {
		assert.equal(p.parse("2 Itimoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 iTimo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Itimoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. iTimo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (atg)", () => {
		const samples = [
			"2 Itimoti 1:1",
			"2 iTimo 1:1",
			"2. Itimoti 1:1",
			"2. iTimo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (atg)", () => {
		assert.equal(p.parse("iTatọsi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("iTatọ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (atg)", () => {
		const samples = [
			"iTatọsi 1:1",
			"iTatọ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (atg)", () => {
		assert.equal(p.parse("iFilẹmọ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("iFilẹ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (atg)", () => {
		const samples = [
			"iFilẹmọ 1:1",
			"iFilẹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (atg)", () => {
		assert.equal(p.parse("Iburu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (atg)", () => {
		const samples = [
			"Iburu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (atg)", () => {
		assert.equal(p.parse("iJemhisi 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("iJem 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (atg)", () => {
		const samples = [
			"iJemhisi 1:1",
			"iJem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (atg)", () => {
		assert.equal(p.parse("1 Ipita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 iPit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Ipita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. iPit 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (atg)", () => {
		const samples = [
			"1 Ipita 1:1",
			"1 iPit 1:1",
			"1. Ipita 1:1",
			"1. iPit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (atg)", () => {
		assert.equal(p.parse("2 Ipita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 iPit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Ipita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. iPit 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (atg)", () => {
		const samples = [
			"2 Ipita 1:1",
			"2 iPit 1:1",
			"2. Ipita 1:1",
			"2. iPit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (atg)", () => {
		assert.equal(p.parse("iJudu 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("iJu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (atg)", () => {
		const samples = [
			"iJudu 1:1",
			"iJu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (atg)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (atg)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 iJọni - 3 iJọni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 iJọni – 3 iJọni").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 iJọni — 3 iJọni").osis(), "1John.1-3John.1");
	});
});
