import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/xan.js";

describe("Localized book Rev (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (xan)", () => {
		assert.equal(p.parse("ይዃንስት እትለ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("እት. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (xan)", () => {
		const samples = [
			"ይዃንስት እትለ 1:1",
			"እት. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (xan)", () => {
		assert.equal(p.parse("ማቲወስት ወንጌል 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ማቲ. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (xan)", () => {
		const samples = [
			"ማቲወስት ወንጌል 1:1",
			"ማቲ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (xan)", () => {
		assert.equal(p.parse("ማርቈስት ወንጌል 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ማር. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (xan)", () => {
		const samples = [
			"ማርቈስት ወንጌል 1:1",
			"ማር. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (xan)", () => {
		assert.equal(p.parse("ሉቃስት ወንጌል 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ሉቃ. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (xan)", () => {
		const samples = [
			"ሉቃስት ወንጌል 1:1",
			"ሉቃ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (xan)", () => {
		assert.equal(p.parse("1ይዃንስት እፃ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ይዃ. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (xan)", () => {
		const samples = [
			"1ይዃንስት እፃ 1:1",
			"1ይዃ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (xan)", () => {
		assert.equal(p.parse("2ይዃንስት እፃ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ይዃ. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (xan)", () => {
		const samples = [
			"2ይዃንስት እፃ 1:1",
			"2ይዃ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (xan)", () => {
		assert.equal(p.parse("3ይዃንስት እፃ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ይዃ. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (xan)", () => {
		const samples = [
			"3ይዃንስት እፃ 1:1",
			"3ይዃ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (xan)", () => {
		assert.equal(p.parse("ይዃንስት ወንጌል 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ይዃ. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (xan)", () => {
		const samples = [
			"ይዃንስት ወንጌል 1:1",
			"ይዃ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (xan)", () => {
		assert.equal(p.parse("ኻወርየታኒዙ ሰቭ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ኻወ. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (xan)", () => {
		const samples = [
			"ኻወርየታኒዙ ሰቭ 1:1",
			"ኻወ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (xan)", () => {
		assert.equal(p.parse("ረውምየት እቂዝ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ረው. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (xan)", () => {
		const samples = [
			"ረውምየት እቂዝ 1:1",
			"ረው. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (xan)", () => {
		assert.equal(p.parse("1ቈረንተውስት እቂዝ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ቈረ. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (xan)", () => {
		const samples = [
			"1ቈረንተውስት እቂዝ 1:1",
			"1ቈረ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (xan)", () => {
		assert.equal(p.parse("2ቈረንተውስት እቂዝ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ቈረ. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (xan)", () => {
		const samples = [
			"2ቈረንተውስት እቂዝ 1:1",
			"2ቈረ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (xan)", () => {
		assert.equal(p.parse("ቈላስይስት እቂዝ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ቈላ. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (xan)", () => {
		const samples = [
			"ቈላስይስት እቂዝ 1:1",
			"ቈላ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (xan)", () => {
		assert.equal(p.parse("ገላትየት እቂዝ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ገላ. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (xan)", () => {
		const samples = [
			"ገላትየት እቂዝ 1:1",
			"ገላ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (xan)", () => {
		assert.equal(p.parse("እፊሰውንት እቂዝ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("እፊ. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (xan)", () => {
		const samples = [
			"እፊሰውንት እቂዝ 1:1",
			"እፊ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (xan)", () => {
		assert.equal(p.parse("ፍልብስዩስት እቂዝ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ፍልብ. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (xan)", () => {
		const samples = [
			"ፍልብስዩስት እቂዝ 1:1",
			"ፍልብ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (xan)", () => {
		assert.equal(p.parse("1ተሰለቅየት እቂዝ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ተሰ. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (xan)", () => {
		const samples = [
			"1ተሰለቅየት እቂዝ 1:1",
			"1ተሰ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (xan)", () => {
		assert.equal(p.parse("2ተሰለቅየት እቂዝ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ተሰ. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (xan)", () => {
		const samples = [
			"2ተሰለቅየት እቂዝ 1:1",
			"2ተሰ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (xan)", () => {
		assert.equal(p.parse("1ጢመቲወስስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ጢመ. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (xan)", () => {
		const samples = [
			"1ጢመቲወስስ 1:1",
			"1ጢመ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (xan)", () => {
		assert.equal(p.parse("2ጢመቲወስስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ጢመ. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (xan)", () => {
		const samples = [
			"2ጢመቲወስስ 1:1",
			"2ጢመ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (xan)", () => {
		assert.equal(p.parse("ቲተውስ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ቲተ. 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (xan)", () => {
		const samples = [
			"ቲተውስ 1:1",
			"ቲተ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (xan)", () => {
		assert.equal(p.parse("ፊልሙነስ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ፊልሙ. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (xan)", () => {
		const samples = [
			"ፊልሙነስ 1:1",
			"ፊልሙ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (xan)", () => {
		assert.equal(p.parse("እቭራውያኒዝ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("እቭ. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (xan)", () => {
		const samples = [
			"እቭራውያኒዝ 1:1",
			"እቭ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (xan)", () => {
		assert.equal(p.parse("ያይቈቭት እፃ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ያይ. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (xan)", () => {
		const samples = [
			"ያይቈቭት እፃ 1:1",
			"ያይ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (xan)", () => {
		assert.equal(p.parse("1ቢጥሮስት እፃ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ቢጥ. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (xan)", () => {
		const samples = [
			"1ቢጥሮስት እፃ 1:1",
			"1ቢጥ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (xan)", () => {
		assert.equal(p.parse("2ቢጥሮስት እፃ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ቢጥ. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (xan)", () => {
		const samples = [
			"2ቢጥሮስት እፃ 1:1",
			"2ቢጥ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (xan)", () => {
		assert.equal(p.parse("ይዅዳት እፃ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ይዅ. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (xan)", () => {
		const samples = [
			"ይዅዳት እፃ 1:1",
			"ይዅ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (xan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (xan)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1ይዃንስት እፃ - 3ይዃንስት እፃ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1ይዃንስት እፃ – 3ይዃንስት እፃ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1ይዃንስት እፃ — 3ይዃንስት እፃ").osis(), "1John.1-3John.1");
	});
});
