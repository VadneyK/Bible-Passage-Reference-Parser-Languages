import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/dnn.js";

describe("Localized book Rev (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (dnn)", () => {
		assert.equal(p.parse("Goo kpàdèuma rèè 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Gokp 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (dnn)", () => {
		const samples = [
			"Goo kpàdèuma rèè 1:1",
			"Gokp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (dnn)", () => {
		assert.equal(p.parse("Matsiyù 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (dnn)", () => {
		const samples = [
			"Matsiyù 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (dnn)", () => {
		assert.equal(p.parse("Marikì 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (dnn)", () => {
		const samples = [
			"Marikì 1:1",
			"Mar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (dnn)", () => {
		assert.equal(p.parse("Lukì 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (dnn)", () => {
		const samples = [
			"Lukì 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (dnn)", () => {
		assert.equal(p.parse("Yùxanà jɔ̀naà 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Yux1 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (dnn)", () => {
		const samples = [
			"Yùxanà jɔ̀naà 1:1",
			"Yux1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (dnn)", () => {
		assert.equal(p.parse("Yùxanà fiiraa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Yux2 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (dnn)", () => {
		const samples = [
			"Yùxanà fiiraa 1:1",
			"Yux2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (dnn)", () => {
		assert.equal(p.parse("Yùxanà zhììgìraa 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Yux3 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (dnn)", () => {
		const samples = [
			"Yùxanà zhììgìraa 1:1",
			"Yux3 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (dnn)", () => {
		assert.equal(p.parse("Yùxanà 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yux 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (dnn)", () => {
		const samples = [
			"Yùxanà 1:1",
			"Yux 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (dnn)", () => {
		assert.equal(p.parse("Kɛɛradzin neè faadziɛ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kɛf 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (dnn)", () => {
		const samples = [
			"Kɛɛradzin neè faadziɛ 1:1",
			"Kɛf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (dnn)", () => {
		assert.equal(p.parse("Ɔ̀rɔ̀mùnka reè 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Ɔrɔ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (dnn)", () => {
		const samples = [
			"Ɔ̀rɔ̀mùnka reè 1:1",
			"Ɔrɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (dnn)", () => {
		assert.equal(p.parse("Korɛntsika reè jɔ̀naà 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kor1 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (dnn)", () => {
		const samples = [
			"Korɛntsika reè jɔ̀naà 1:1",
			"Kor1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (dnn)", () => {
		assert.equal(p.parse("Korɛntsika reè fiiraa 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Kor2 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (dnn)", () => {
		const samples = [
			"Korɛntsika reè fiiraa 1:1",
			"Kor2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (dnn)", () => {
		assert.equal(p.parse("Kolosika reè 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (dnn)", () => {
		const samples = [
			"Kolosika reè 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (dnn)", () => {
		assert.equal(p.parse("Galatsika reè 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (dnn)", () => {
		const samples = [
			"Galatsika reè 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (dnn)", () => {
		assert.equal(p.parse("Efɛsika reè 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (dnn)", () => {
		const samples = [
			"Efɛsika reè 1:1",
			"Efɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (dnn)", () => {
		assert.equal(p.parse("Filipika reè 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fip 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (dnn)", () => {
		const samples = [
			"Filipika reè 1:1",
			"Fip 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (dnn)", () => {
		assert.equal(p.parse("Tesalonikika reè jɔ̀naà 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tes1 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (dnn)", () => {
		const samples = [
			"Tesalonikika reè jɔ̀naà 1:1",
			"Tes1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (dnn)", () => {
		assert.equal(p.parse("Tesalonikika reè fiiraa 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tes2 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (dnn)", () => {
		const samples = [
			"Tesalonikika reè fiiraa 1:1",
			"Tes2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (dnn)", () => {
		assert.equal(p.parse("Tsìmotè jɔ̀naà 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Tsim1 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (dnn)", () => {
		const samples = [
			"Tsìmotè jɔ̀naà 1:1",
			"Tsim1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (dnn)", () => {
		assert.equal(p.parse("Tsìmotè fiiraa 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Tsim2 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (dnn)", () => {
		const samples = [
			"Tsìmotè fiiraa 1:1",
			"Tsim2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (dnn)", () => {
		assert.equal(p.parse("Tsitè 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tsit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (dnn)", () => {
		const samples = [
			"Tsitè 1:1",
			"Tsit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (dnn)", () => {
		assert.equal(p.parse("Filemɔ̀n 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (dnn)", () => {
		const samples = [
			"Filemɔ̀n 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (dnn)", () => {
		assert.equal(p.parse("Dzyèèsìbee mòdzin neè 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Sɛdz 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (dnn)", () => {
		const samples = [
			"Dzyèèsìbee mòdzin neè 1:1",
			"Sɛdz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (dnn)", () => {
		assert.equal(p.parse("Yàkubà 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (dnn)", () => {
		const samples = [
			"Yàkubà 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (dnn)", () => {
		assert.equal(p.parse("Piyɛrì jɔ̀naà 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Piy1 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (dnn)", () => {
		const samples = [
			"Piyɛrì jɔ̀naà 1:1",
			"Piy1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (dnn)", () => {
		assert.equal(p.parse("Piyɛrì fiiraa 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Piy2 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (dnn)", () => {
		const samples = [
			"Piyɛrì fiiraa 1:1",
			"Piy2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (dnn)", () => {
		assert.equal(p.parse("Yudè 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (dnn)", () => {
		const samples = [
			"Yudè 1:1",
			"Yud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (dnn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (dnn)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yùxanà jɔ̀naà - Yùxanà zhììgìraa").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yùxanà jɔ̀naà – Yùxanà zhììgìraa").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yùxanà jɔ̀naà — Yùxanà zhììgìraa").osis(), "1John.1-3John.1");
	});
});
