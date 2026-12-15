import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kfc.js";

describe("Localized book Rev (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kfc)", () => {
		assert.equal(p.parse("ପ୍ରକାଶିତ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ప్రకటన 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kfc)", () => {
		const samples = [
			"ପ୍ରକାଶିତ 1:1",
			"ప్రకటన 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kfc)", () => {
		assert.equal(p.parse("మత్తయి 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ମାତିଉ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kfc)", () => {
		const samples = [
			"మత్తయి 1:1",
			"ମାତିଉ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kfc)", () => {
		assert.equal(p.parse("మార్కు 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ମାର୍କ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kfc)", () => {
		const samples = [
			"మార్కు 1:1",
			"ମାର୍କ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kfc)", () => {
		assert.equal(p.parse("లూకా 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ଲୁକ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kfc)", () => {
		const samples = [
			"లూకా 1:1",
			"ଲୁକ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kfc)", () => {
		assert.equal(p.parse("1యోహాను 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧ ଜୋହନ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("୧. ଜୋହନ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kfc)", () => {
		const samples = [
			"1యోహాను 1:1",
			"୧ ଜୋହନ 1:1",
			"୧. ଜୋହନ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kfc)", () => {
		assert.equal(p.parse("2యోహాను 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨ ଜୋହନ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("୨. ଜୋହନ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kfc)", () => {
		const samples = [
			"2యోహాను 1:1",
			"୨ ଜୋହନ 1:1",
			"୨. ଜୋହନ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kfc)", () => {
		assert.equal(p.parse("3యోహాను 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("୩ ଜୋହନ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kfc)", () => {
		const samples = [
			"3యోహాను 1:1",
			"୩ ଜୋହନ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kfc)", () => {
		assert.equal(p.parse("యోహాను 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ଜୋହନ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kfc)", () => {
		const samples = [
			"యోహాను 1:1",
			"ଜୋହନ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kfc)", () => {
		assert.equal(p.parse("ପ୍ରେରିତ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("అపొస్తు 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kfc)", () => {
		const samples = [
			"ପ୍ରେରିତ 1:1",
			"అపొస్తు 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kfc)", () => {
		assert.equal(p.parse("ରୋମିୟ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("రోమ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kfc)", () => {
		const samples = [
			"ରୋମିୟ 1:1",
			"రోమ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kfc)", () => {
		assert.equal(p.parse("୧ କରିନ୍ତିୟ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("୧. କରିନ୍ତିୟ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1కొరింతి 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kfc)", () => {
		const samples = [
			"୧ କରିନ୍ତିୟ 1:1",
			"୧. କରିନ୍ତିୟ 1:1",
			"1కొరింతి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kfc)", () => {
		assert.equal(p.parse("୨ କରିନ୍ତିୟ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("୨. କରିନ୍ତିୟ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2కొరింతి 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kfc)", () => {
		const samples = [
			"୨ କରିନ୍ତିୟ 1:1",
			"୨. କରିନ୍ତିୟ 1:1",
			"2కొరింతి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kfc)", () => {
		assert.equal(p.parse("కొలొసి 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("କଲସିୟ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kfc)", () => {
		const samples = [
			"కొలొసి 1:1",
			"କଲସିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kfc)", () => {
		assert.equal(p.parse("ଗାଲାତିୟ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("గలతీ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kfc)", () => {
		const samples = [
			"ଗାଲାତିୟ 1:1",
			"గలతీ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kfc)", () => {
		assert.equal(p.parse("ଏପିସିୟ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ఎపెసి 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kfc)", () => {
		const samples = [
			"ଏପିସିୟ 1:1",
			"ఎపెసి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kfc)", () => {
		assert.equal(p.parse("పిలిప్పి 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ପିଲିପିୟ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kfc)", () => {
		const samples = [
			"పిలిప్పి 1:1",
			"ପିଲିପିୟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kfc)", () => {
		assert.equal(p.parse("୧ ତେସଲନିକିୟ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("୧. ତେସଲନିକିୟ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1దెస్స 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kfc)", () => {
		const samples = [
			"୧ ତେସଲନିକିୟ 1:1",
			"୧. ତେସଲନିକିୟ 1:1",
			"1దెస్స 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kfc)", () => {
		assert.equal(p.parse("୨ ତେସଲନିକିୟ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("୨. ତେସଲନିକିୟ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2దెస్స 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kfc)", () => {
		const samples = [
			"୨ ତେସଲନିକିୟ 1:1",
			"୨. ତେସଲନିକିୟ 1:1",
			"2దెస్స 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kfc)", () => {
		assert.equal(p.parse("୧ ତିମତି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("୧. ତିମତି 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1తిమోతి 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kfc)", () => {
		const samples = [
			"୧ ତିମତି 1:1",
			"୧. ତିମତି 1:1",
			"1తిమోతి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kfc)", () => {
		assert.equal(p.parse("୨ ତିମତି 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("୨. ତିମତି 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2తిమోతి 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kfc)", () => {
		const samples = [
			"୨ ତିମତି 1:1",
			"୨. ତିମତି 1:1",
			"2తిమోతి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kfc)", () => {
		assert.equal(p.parse("ତିତସ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("తీతు 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kfc)", () => {
		const samples = [
			"ତିତସ 1:1",
			"తీతు 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kfc)", () => {
		assert.equal(p.parse("ପିଲିମନ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("పిలొమో 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kfc)", () => {
		const samples = [
			"ପିଲିମନ 1:1",
			"పిలొమో 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kfc)", () => {
		assert.equal(p.parse("ଏବ୍ରି 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ఎబ్రి 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kfc)", () => {
		const samples = [
			"ଏବ୍ରି 1:1",
			"ఎబ్రి 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kfc)", () => {
		assert.equal(p.parse("యాకోబు 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ଜାକୁବ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kfc)", () => {
		const samples = [
			"యాకోబు 1:1",
			"ଜାକୁବ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kfc)", () => {
		assert.equal(p.parse("୧ ପିତର 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("୧. ପିତର 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1పేతురు 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kfc)", () => {
		const samples = [
			"୧ ପିତର 1:1",
			"୧. ପିତର 1:1",
			"1పేతురు 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kfc)", () => {
		assert.equal(p.parse("2పేతురు 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kfc)", () => {
		const samples = [
			"2పేతురు 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kfc)", () => {
		assert.equal(p.parse("ଜିହୁଦା 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("యూదా 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kfc)", () => {
		const samples = [
			"ଜିହୁଦା 1:1",
			"యూదా 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kfc)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kfc)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1యోహాను - 3యోహాను").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1యోహాను – 3యోహాను").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1యోహాను — 3యోహాను").osis(), "1John.1-3John.1");
	});
});
