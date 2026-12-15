import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gez.js";

describe("Localized book Rev (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gez)", () => {
		assert.equal(p.parse("ራእዩ ለዮሐንስ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ራእ. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gez)", () => {
		const samples = [
			"ራእዩ ለዮሐንስ 1:1",
			"ራእ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gez)", () => {
		assert.equal(p.parse("ወንጌል ዘማቴዎስ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ማቴ. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gez)", () => {
		const samples = [
			"ወንጌል ዘማቴዎስ 1:1",
			"ማቴ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gez)", () => {
		assert.equal(p.parse("ወንጌል ዘማርቆስ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ማር. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gez)", () => {
		const samples = [
			"ወንጌል ዘማርቆስ 1:1",
			"ማር. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gez)", () => {
		assert.equal(p.parse("ወንጌል ዘሉቃስ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ሉቃ. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gez)", () => {
		const samples = [
			"ወንጌል ዘሉቃስ 1:1",
			"ሉቃ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gez)", () => {
		assert.equal(p.parse("መልእክተ ዮሐንስ ሐዋርያ 1 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ዮሐ. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gez)", () => {
		const samples = [
			"መልእክተ ዮሐንስ ሐዋርያ 1 1:1",
			"1ዮሐ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gez)", () => {
		assert.equal(p.parse("መልእክተ ዮሐንስ 2 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ዮሐ. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gez)", () => {
		const samples = [
			"መልእክተ ዮሐንስ 2 1:1",
			"2ዮሐ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gez)", () => {
		assert.equal(p.parse("መልእክተ ዮሐንስ 3 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ዮሐ. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gez)", () => {
		const samples = [
			"መልእክተ ዮሐንስ 3 1:1",
			"3ዮሐ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gez)", () => {
		assert.equal(p.parse("ወንጌል ዘዮሐንስ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ዮሐ. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (gez)", () => {
		const samples = [
			"ወንጌል ዘዮሐንስ 1:1",
			"ዮሐ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gez)", () => {
		assert.equal(p.parse("ግብረ ሐዋርያት 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ግብረ ሐዋ. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gez)", () => {
		const samples = [
			"ግብረ ሐዋርያት 1:1",
			"ግብረ ሐዋ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gez)", () => {
		assert.equal(p.parse("ኀበ ሰብአ ሮሜ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ሮሜ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gez)", () => {
		const samples = [
			"ኀበ ሰብአ ሮሜ 1:1",
			"ሮሜ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gez)", () => {
		assert.equal(p.parse("ኀበ ሰብአ ቆሮንቶስ 1 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ቆሮ. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gez)", () => {
		const samples = [
			"ኀበ ሰብአ ቆሮንቶስ 1 1:1",
			"1ቆሮ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gez)", () => {
		assert.equal(p.parse("ኀበ ሰብአ ቆሮንቶስ 2 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ቆሮ. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gez)", () => {
		const samples = [
			"ኀበ ሰብአ ቆሮንቶስ 2 1:1",
			"2ቆሮ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gez)", () => {
		assert.equal(p.parse("ኀበ ሰብአ ቈላስይስ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ቈላ. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (gez)", () => {
		const samples = [
			"ኀበ ሰብአ ቈላስይስ 1:1",
			"ቈላ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gez)", () => {
		assert.equal(p.parse("ኀበ ሰብአ ገላትያ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ገላ. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gez)", () => {
		const samples = [
			"ኀበ ሰብአ ገላትያ 1:1",
			"ገላ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gez)", () => {
		assert.equal(p.parse("ኀበ ሰብአ ኤፌሶን 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ኤፌ. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gez)", () => {
		const samples = [
			"ኀበ ሰብአ ኤፌሶን 1:1",
			"ኤፌ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gez)", () => {
		assert.equal(p.parse("ኀበ ሰብአ ፊልጵስዩስ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ፊልጵ. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gez)", () => {
		const samples = [
			"ኀበ ሰብአ ፊልጵስዩስ 1:1",
			"ፊልጵ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gez)", () => {
		assert.equal(p.parse("ኀበ ሰብአ ተሰሎንቄ 1 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ተሰ. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gez)", () => {
		const samples = [
			"ኀበ ሰብአ ተሰሎንቄ 1 1:1",
			"1ተሰ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gez)", () => {
		assert.equal(p.parse("ኀበ ሰብአ ተሰሎንቄ 2 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ተሰ. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gez)", () => {
		const samples = [
			"ኀበ ሰብአ ተሰሎንቄ 2 1:1",
			"2ተሰ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gez)", () => {
		assert.equal(p.parse("ኀበ ጢሞቴዎስ 1 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ጢሞ. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gez)", () => {
		const samples = [
			"ኀበ ጢሞቴዎስ 1 1:1",
			"1ጢሞ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gez)", () => {
		assert.equal(p.parse("ኀበ ጢሞቴዎስ 2 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ጢሞ. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gez)", () => {
		const samples = [
			"ኀበ ጢሞቴዎስ 2 1:1",
			"2ጢሞ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gez)", () => {
		assert.equal(p.parse("ኀበ ቲቶ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ቲቶ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gez)", () => {
		const samples = [
			"ኀበ ቲቶ 1:1",
			"ቲቶ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gez)", () => {
		assert.equal(p.parse("ኀበ ፊልሞና 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ፊል. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gez)", () => {
		const samples = [
			"ኀበ ፊልሞና 1:1",
			"ፊል. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gez)", () => {
		assert.equal(p.parse("ኀበ ሰብእ ዕብራውያን 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ዕብ. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gez)", () => {
		const samples = [
			"ኀበ ሰብእ ዕብራውያን 1:1",
			"ዕብ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gez)", () => {
		assert.equal(p.parse("መልእክተ ያዕቆብ ሐዋርያ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ያዕ. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gez)", () => {
		const samples = [
			"መልእክተ ያዕቆብ ሐዋርያ 1:1",
			"ያዕ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gez)", () => {
		assert.equal(p.parse("መልእክተ ጴጥሮስ 1 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ጴጥ. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gez)", () => {
		const samples = [
			"መልእክተ ጴጥሮስ 1 1:1",
			"1ጴጥ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gez)", () => {
		assert.equal(p.parse("መልእክተ ጴጥሮስ 2 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ጴጥ. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gez)", () => {
		const samples = [
			"መልእክተ ጴጥሮስ 2 1:1",
			"2ጴጥ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gez)", () => {
		assert.equal(p.parse("መልእክተ ይሁዳ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ይሁዳ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gez)", () => {
		const samples = [
			"መልእክተ ይሁዳ 1:1",
			"ይሁዳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gez)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("መልእክተ ዮሐንስ ሐዋርያ 1 - መልእክተ ዮሐንስ 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("መልእክተ ዮሐንስ ሐዋርያ 1 – መልእክተ ዮሐንስ 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("መልእክተ ዮሐንስ ሐዋርያ 1 — መልእክተ ዮሐንስ 3").osis(), "1John.1-3John.1");
	});
});
describe("Custom tests (gez)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should read local chapter and verse lists", () => {
		assert.equal(p.parse("ወንጌል ዘዮሐንስ 3፥16፣ 18፤ 4፥1").osis(), "John.3.16,John.3.18,John.4.1");
	});
});
