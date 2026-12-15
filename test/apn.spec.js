import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/apn.js";

describe("Localized book Rev (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (apn)", () => {
		assert.equal(p.parse("Apokarip 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ap 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (apn)", () => {
		const samples = [
			"Apokarip 1:1",
			"Ap 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (apn)", () => {
		assert.equal(p.parse("Matêwre 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (apn)", () => {
		const samples = [
			"Matêwre 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (apn)", () => {
		assert.equal(p.parse("Makre 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (apn)", () => {
		const samples = [
			"Makre 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (apn)", () => {
		assert.equal(p.parse("Rukre 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Rk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (apn)", () => {
		const samples = [
			"Rukre 1:1",
			"Rk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (apn)", () => {
		assert.equal(p.parse("1Jw 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Wam Juãw 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Wam. Juãw 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (apn)", () => {
		const samples = [
			"1Jw 1:1",
			"Wam Juãw 1:1",
			"Wam. Juãw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (apn)", () => {
		assert.equal(p.parse("2Jw 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Sikũn Juãw 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Sikũn. Juãw 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (apn)", () => {
		const samples = [
			"2Jw 1:1",
			"Sikũn Juãw 1:1",
			"Sikũn. Juãw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (apn)", () => {
		assert.equal(p.parse("Hapuhã Juãw 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jw 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (apn)", () => {
		const samples = [
			"Hapuhã Juãw 1:1",
			"3Jw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (apn)", () => {
		assert.equal(p.parse("Juãw 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jw 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (apn)", () => {
		const samples = [
			"Juãw 1:1",
			"Jw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (apn)", () => {
		assert.equal(p.parse("Atre 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("At 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (apn)", () => {
		const samples = [
			"Atre 1:1",
			"At 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (apn)", () => {
		assert.equal(p.parse("Rõmãn 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (apn)", () => {
		const samples = [
			"Rõmãn 1:1",
			"Rm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (apn)", () => {
		assert.equal(p.parse("Wam Korĩt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Wam. Korĩt 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (apn)", () => {
		const samples = [
			"Wam Korĩt 1:1",
			"Wam. Korĩt 1:1",
			"1Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (apn)", () => {
		assert.equal(p.parse("Sikũn Korĩt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Sikũn. Korĩt 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (apn)", () => {
		const samples = [
			"Sikũn Korĩt 1:1",
			"Sikũn. Korĩt 1:1",
			"2Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (apn)", () => {
		assert.equal(p.parse("Korosẽ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kr 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (apn)", () => {
		const samples = [
			"Korosẽ 1:1",
			"Kr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (apn)", () => {
		assert.equal(p.parse("Karatas 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kt 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (apn)", () => {
		const samples = [
			"Karatas 1:1",
			"Kt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (apn)", () => {
		assert.equal(p.parse("Epes 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ep 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (apn)", () => {
		const samples = [
			"Epes 1:1",
			"Ep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (apn)", () => {
		assert.equal(p.parse("Piripos 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pp 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (apn)", () => {
		const samples = [
			"Piripos 1:1",
			"Pp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (apn)", () => {
		assert.equal(p.parse("Wam Tesarõn 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Wam. Tesarõn 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Ts 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (apn)", () => {
		const samples = [
			"Wam Tesarõn 1:1",
			"Wam. Tesarõn 1:1",
			"1Ts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (apn)", () => {
		assert.equal(p.parse("Sikũn Tesarõn 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Sikũn. Tesarõn 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Ts 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (apn)", () => {
		const samples = [
			"Sikũn Tesarõn 1:1",
			"Sikũn. Tesarõn 1:1",
			"2Ts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (apn)", () => {
		assert.equal(p.parse("Wam Ximotre 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Wam. Ximotre 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Xm 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (apn)", () => {
		const samples = [
			"Wam Ximotre 1:1",
			"Wam. Ximotre 1:1",
			"1Xm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (apn)", () => {
		assert.equal(p.parse("Sikũn Ximotre 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Sikũn. Ximotre 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Xm 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (apn)", () => {
		const samples = [
			"Sikũn Ximotre 1:1",
			"Sikũn. Ximotre 1:1",
			"2Xm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (apn)", () => {
		assert.equal(p.parse("Xitre 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Xt 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (apn)", () => {
		const samples = [
			"Xitre 1:1",
			"Xt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (apn)", () => {
		assert.equal(p.parse("Piremõ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (apn)", () => {
		const samples = [
			"Piremõ 1:1",
			"Pm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (apn)", () => {
		assert.equal(p.parse("Eprêw 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Epr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (apn)", () => {
		const samples = [
			"Eprêw 1:1",
			"Epr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (apn)", () => {
		assert.equal(p.parse("Xiakre 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Xk 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (apn)", () => {
		const samples = [
			"Xiakre 1:1",
			"Xk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (apn)", () => {
		assert.equal(p.parse("Wam Pêtre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Wam. Pêtre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pt 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (apn)", () => {
		const samples = [
			"Wam Pêtre 1:1",
			"Wam. Pêtre 1:1",
			"1Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (apn)", () => {
		assert.equal(p.parse("Sikũn Pêtre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Sikũn. Pêtre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pt 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (apn)", () => {
		const samples = [
			"Sikũn Pêtre 1:1",
			"Sikũn. Pêtre 1:1",
			"2Pt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (apn)", () => {
		assert.equal(p.parse("Jutre 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jt 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (apn)", () => {
		const samples = [
			"Jutre 1:1",
			"Jt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (apn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (apn)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jw - Hapuhã Juãw").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jw – Hapuhã Juãw").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jw — Hapuhã Juãw").osis(), "1John.1-3John.1");
	});
});
