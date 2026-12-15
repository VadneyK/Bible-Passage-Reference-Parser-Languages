import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ttc.js";

describe("Localized book Rev (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ttc)", () => {
		assert.equal(p.parse("Te Tmankbꞌil 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Tmnk 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ttc)", () => {
		const samples = [
			"Te Tmankbꞌil 1:1",
			"Tmnk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ttc)", () => {
		assert.equal(p.parse("Stzꞌibꞌen Matey 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ttc)", () => {
		const samples = [
			"Stzꞌibꞌen Matey 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ttc)", () => {
		assert.equal(p.parse("Stzꞌibꞌen Mak 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ttc)", () => {
		const samples = [
			"Stzꞌibꞌen Mak 1:1",
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ttc)", () => {
		assert.equal(p.parse("Stzꞌibꞌen Luks 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luks 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ttc)", () => {
		const samples = [
			"Stzꞌibꞌen Luks 1:1",
			"Luks 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ttc)", () => {
		assert.equal(p.parse("1Wnch 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Tbꞌay Uꞌj Stzꞌibꞌen Waꞌnch 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Tbꞌay. Uꞌj Stzꞌibꞌen Waꞌnch 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ttc)", () => {
		const samples = [
			"1Wnch 1:1",
			"Tbꞌay Uꞌj Stzꞌibꞌen Waꞌnch 1:1",
			"Tbꞌay. Uꞌj Stzꞌibꞌen Waꞌnch 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ttc)", () => {
		assert.equal(p.parse("2Wnch 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Tkabꞌiꞌ Uꞌj Stzꞌibꞌen Waꞌnch 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Tkabꞌiꞌ. Uꞌj Stzꞌibꞌen Waꞌnch 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ttc)", () => {
		const samples = [
			"2Wnch 1:1",
			"Tkabꞌiꞌ Uꞌj Stzꞌibꞌen Waꞌnch 1:1",
			"Tkabꞌiꞌ. Uꞌj Stzꞌibꞌen Waꞌnch 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ttc)", () => {
		assert.equal(p.parse("Toxiꞌ Uꞌj Stzꞌibꞌen Waꞌnch 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Wnch 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ttc)", () => {
		const samples = [
			"Toxiꞌ Uꞌj Stzꞌibꞌen Waꞌnch 1:1",
			"3Wnch 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ttc)", () => {
		assert.equal(p.parse("Stzꞌibꞌen Waꞌnch 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Wnch 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ttc)", () => {
		const samples = [
			"Stzꞌibꞌen Waꞌnch 1:1",
			"Wnch 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ttc)", () => {
		assert.equal(p.parse("Kyaqꞌumbꞌen Kye Tkyꞌixel Jesus 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kya 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ttc)", () => {
		const samples = [
			"Kyaqꞌumbꞌen Kye Tkyꞌixel Jesus 1:1",
			"Kya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ttc)", () => {
		assert.equal(p.parse("Kye Aj Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ttc)", () => {
		const samples = [
			"Kye Aj Rom 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ttc)", () => {
		assert.equal(p.parse("Tbꞌay Uꞌj Kye Aj Korint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Tbꞌay. Uꞌj Kye Aj Korint 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ttc)", () => {
		const samples = [
			"Tbꞌay Uꞌj Kye Aj Korint 1:1",
			"Tbꞌay. Uꞌj Kye Aj Korint 1:1",
			"1Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ttc)", () => {
		assert.equal(p.parse("Tkabꞌiꞌ Uꞌj Kye Aj Korint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Tkabꞌiꞌ. Uꞌj Kye Aj Korint 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ttc)", () => {
		const samples = [
			"Tkabꞌiꞌ Uꞌj Kye Aj Korint 1:1",
			"Tkabꞌiꞌ. Uꞌj Kye Aj Korint 1:1",
			"2Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ttc)", () => {
		assert.equal(p.parse("Kye Aj Kolosas 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ttc)", () => {
		const samples = [
			"Kye Aj Kolosas 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ttc)", () => {
		assert.equal(p.parse("Kye Aj Galasy 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ttc)", () => {
		const samples = [
			"Kye Aj Galasy 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ttc)", () => {
		assert.equal(p.parse("Kye Aj Efeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ttc)", () => {
		const samples = [
			"Kye Aj Efeso 1:1",
			"Efe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ttc)", () => {
		assert.equal(p.parse("Kye Aj Filipos 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ttc)", () => {
		const samples = [
			"Kye Aj Filipos 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ttc)", () => {
		assert.equal(p.parse("Tbꞌay Uꞌj Kye Aj Tesalonk 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tbꞌay. Uꞌj Kye Aj Tesalonk 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ttc)", () => {
		const samples = [
			"Tbꞌay Uꞌj Kye Aj Tesalonk 1:1",
			"Tbꞌay. Uꞌj Kye Aj Tesalonk 1:1",
			"1Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ttc)", () => {
		assert.equal(p.parse("Tkabꞌiꞌ Uꞌj Kye Aj Tesalonk 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tkabꞌiꞌ. Uꞌj Kye Aj Tesalonk 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ttc)", () => {
		const samples = [
			"Tkabꞌiꞌ Uꞌj Kye Aj Tesalonk 1:1",
			"Tkabꞌiꞌ. Uꞌj Kye Aj Tesalonk 1:1",
			"2Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ttc)", () => {
		assert.equal(p.parse("Tbꞌay Uꞌj Te Timotey 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Tbꞌay. Uꞌj Te Timotey 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ttc)", () => {
		const samples = [
			"Tbꞌay Uꞌj Te Timotey 1:1",
			"Tbꞌay. Uꞌj Te Timotey 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ttc)", () => {
		assert.equal(p.parse("Tkabꞌiꞌ Uꞌj Te Timotey 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Tkabꞌiꞌ. Uꞌj Te Timotey 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ttc)", () => {
		const samples = [
			"Tkabꞌiꞌ Uꞌj Te Timotey 1:1",
			"Tkabꞌiꞌ. Uꞌj Te Timotey 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ttc)", () => {
		assert.equal(p.parse("Te Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ttc)", () => {
		const samples = [
			"Te Tit 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ttc)", () => {
		assert.equal(p.parse("Te Moꞌnch 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Mnch 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ttc)", () => {
		const samples = [
			"Te Moꞌnch 1:1",
			"Mnch 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ttc)", () => {
		assert.equal(p.parse("Kye Ebrey 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ttc)", () => {
		const samples = [
			"Kye Ebrey 1:1",
			"Ebr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ttc)", () => {
		assert.equal(p.parse("Stzꞌibꞌen Chaw 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Chaw 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ttc)", () => {
		const samples = [
			"Stzꞌibꞌen Chaw 1:1",
			"Chaw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ttc)", () => {
		assert.equal(p.parse("Tbꞌay Uꞌj Stzꞌibꞌen Xhpeꞌy 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Tbꞌay. Uꞌj Stzꞌibꞌen Xhpeꞌy 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Xhp 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ttc)", () => {
		const samples = [
			"Tbꞌay Uꞌj Stzꞌibꞌen Xhpeꞌy 1:1",
			"Tbꞌay. Uꞌj Stzꞌibꞌen Xhpeꞌy 1:1",
			"1Xhp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ttc)", () => {
		assert.equal(p.parse("Tkabꞌiꞌ Uꞌj Stzꞌibꞌen Xhpeꞌy 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Tkabꞌiꞌ. Uꞌj Stzꞌibꞌen Xhpeꞌy 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Xhp 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ttc)", () => {
		const samples = [
			"Tkabꞌiꞌ Uꞌj Stzꞌibꞌen Xhpeꞌy 1:1",
			"Tkabꞌiꞌ. Uꞌj Stzꞌibꞌen Xhpeꞌy 1:1",
			"2Xhp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ttc)", () => {
		assert.equal(p.parse("Stzꞌibꞌen Juds 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Juds 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ttc)", () => {
		const samples = [
			"Stzꞌibꞌen Juds 1:1",
			"Juds 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ttc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ttc)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Wnch - Toxiꞌ Uꞌj Stzꞌibꞌen Waꞌnch").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Wnch – Toxiꞌ Uꞌj Stzꞌibꞌen Waꞌnch").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Wnch — Toxiꞌ Uꞌj Stzꞌibꞌen Waꞌnch").osis(), "1John.1-3John.1");
	});
});
