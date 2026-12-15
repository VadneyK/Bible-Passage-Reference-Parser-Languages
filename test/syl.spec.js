import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/syl.js";

describe("Localized book Gen (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (syl)", () => {
		assert.equal(p.parse("Tourat 1: Foeda Nama 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("তৌরাত ১: পয়দা নামা 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ꠔꠃꠞꠣꠔ ১: ꠙꠄꠖꠣ ꠘꠣꠝꠣ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Foeda 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("পয়দা 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ꠙꠄꠖꠣ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (syl)", () => {
		const samples = [
			"Tourat 1: Foeda Nama 1:1",
			"তৌরাত ১: পয়দা নামা 1:1",
			"ꠔꠃꠞꠣꠔ ১: ꠙꠄꠖꠣ ꠘꠣꠝꠣ 1:1",
			"Foeda 1:1",
			"পয়দা 1:1",
			"ꠙꠄꠖꠣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (syl)", () => {
		assert.equal(p.parse("Tourat 2: Hizrot 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("তৌরাত ২: হিজরত 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ꠔꠃꠞꠣꠔ ২: ꠢꠤꠎꠞꠔ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Hiz 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("হিজ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ꠢꠤꠎ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (syl)", () => {
		const samples = [
			"Tourat 2: Hizrot 1:1",
			"তৌরাত ২: হিজরত 1:1",
			"ꠔꠃꠞꠣꠔ ২: ꠢꠤꠎꠞꠔ 1:1",
			"Hiz 1:1",
			"হিজ 1:1",
			"ꠢꠤꠎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (syl)", () => {
		assert.equal(p.parse("তৌরাত ৩: লেবিয়ান 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Tourat 3: Lebian 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ꠔꠃꠞꠣꠔ ৩: ꠟꠦꠛꠤꠀꠘ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lebi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("লেবি 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ꠟꠦꠛꠤ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (syl)", () => {
		const samples = [
			"তৌরাত ৩: লেবিয়ান 1:1",
			"Tourat 3: Lebian 1:1",
			"ꠔꠃꠞꠣꠔ ৩: ꠟꠦꠛꠤꠀꠘ 1:1",
			"Lebi 1:1",
			"লেবি 1:1",
			"ꠟꠦꠛꠤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (syl)", () => {
		assert.equal(p.parse("Tourat 4: Shumari 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("তৌরাত ৪: শুমারি 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ꠔꠃꠞꠣꠔ ৪: ꠡꠥꠝꠣꠞꠤ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Shumari 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("শুমারি 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ꠡꠥꠝꠣꠞꠤ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (syl)", () => {
		const samples = [
			"Tourat 4: Shumari 1:1",
			"তৌরাত ৪: শুমারি 1:1",
			"ꠔꠃꠞꠣꠔ ৪: ꠡꠥꠝꠣꠞꠤ 1:1",
			"Shumari 1:1",
			"শুমারি 1:1",
			"ꠡꠥꠝꠣꠞꠤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (syl)", () => {
		assert.equal(p.parse("Zaira Kalam 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("জাইরা কালাম 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ꠎꠣꠁꠞꠣ ꠇꠣꠟꠣꠝ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("জাইরা 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Zair 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ꠎꠣꠁꠞ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (syl)", () => {
		const samples = [
			"Zaira Kalam 1:1",
			"জাইরা কালাম 1:1",
			"ꠎꠣꠁꠞꠣ ꠇꠣꠟꠣꠝ 1:1",
			"জাইরা 1:1",
			"Zair 1:1",
			"ꠎꠣꠁꠞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (syl)", () => {
		assert.equal(p.parse("Tourat 5: Dusra-Boyani 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("তৌরাত ৫: দুছরা-বয়ানি 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ꠔꠃꠞꠣꠔ ৫: ꠖꠥꠍꠞꠣ-ꠛꠄꠀꠘꠤ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("2Boyani 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("২বয়ানি 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("২ꠛꠄꠀꠘꠤ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (syl)", () => {
		const samples = [
			"Tourat 5: Dusra-Boyani 1:1",
			"তৌরাত ৫: দুছরা-বয়ানি 1:1",
			"ꠔꠃꠞꠣꠔ ৫: ꠖꠥꠍꠞꠣ-ꠛꠄꠀꠘꠤ 1:1",
			"2Boyani 1:1",
			"২বয়ানি 1:1",
			"২ꠛꠄꠀꠘꠤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (syl)", () => {
		assert.equal(p.parse("Asmani Kitab: Rut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("আছমানি কিতাব: রুত 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ꠀꠍꠝꠣꠘꠤ ꠇꠤꠔꠣꠛ: ꠞꠥꠔ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("রুত 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ꠞꠥꠔ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (syl)", () => {
		const samples = [
			"Asmani Kitab: Rut 1:1",
			"আছমানি কিতাব: রুত 1:1",
			"ꠀꠍꠝꠣꠘꠤ ꠇꠤꠔꠣꠛ: ꠞꠥꠔ 1:1",
			"Rut 1:1",
			"রুত 1:1",
			"ꠞꠥꠔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (syl)", () => {
		assert.equal(p.parse("Zobur Shorif 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("জবুর শরিফ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ꠎꠛꠥꠞ ꠡꠞꠤꠚ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Zobur 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("জবুর 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ꠎꠛꠥꠞ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (syl)", () => {
		const samples = [
			"Zobur Shorif 1:1",
			"জবুর শরিফ 1:1",
			"ꠎꠛꠥꠞ ꠡꠞꠤꠚ 1:1",
			"Zobur 1:1",
			"জবুর 1:1",
			"ꠎꠛꠥꠞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (syl)", () => {
		assert.equal(p.parse("Asmani Kitab: Iunus 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("আছমানি কিতাব: ইউনুছ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ꠀꠍꠝꠣꠘꠤ ꠇꠤꠔꠣꠛ: ꠁꠃꠘꠥꠍ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Iunus 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ইউনুছ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ꠁꠃꠘꠥꠍ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (syl)", () => {
		const samples = [
			"Asmani Kitab: Iunus 1:1",
			"আছমানি কিতাব: ইউনুছ 1:1",
			"ꠀꠍꠝꠣꠘꠤ ꠇꠤꠔꠣꠛ: ꠁꠃꠘꠥꠍ 1:1",
			"Iunus 1:1",
			"ইউনুছ 1:1",
			"ꠁꠃꠘꠥꠍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (syl)", () => {
		assert.equal(p.parse("Asmani Kitab: Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("আছমানি কিতাব: মালাখি 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("মালাখি 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (syl)", () => {
		const samples = [
			"Asmani Kitab: Malaki 1:1",
			"আছমানি কিতাব: মালাখি 1:1",
			"মালাখি 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (syl)", () => {
		assert.equal(p.parse("Moti 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("মথি 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ꠝꠕꠤ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (syl)", () => {
		const samples = [
			"Moti 1:1",
			"মথি 1:1",
			"ꠝꠕꠤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (syl)", () => {
		assert.equal(p.parse("মার্কুছ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ꠝꠣꠞ꠆ꠇꠥꠍ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("মার্ক 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ꠝꠣꠞ꠆ꠇ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (syl)", () => {
		const samples = [
			"মার্কুছ 1:1",
			"ꠝꠣꠞ꠆ꠇꠥꠍ 1:1",
			"Markus 1:1",
			"মার্ক 1:1",
			"ꠝꠣꠞ꠆ꠇ 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (syl)", () => {
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("লুক 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ꠟꠥꠇ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (syl)", () => {
		const samples = [
			"Luk 1:1",
			"লুক 1:1",
			"ꠟꠥꠇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (syl)", () => {
		assert.equal(p.parse("১-হান্নান 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("১-ꠢꠣꠘ꠆ꠘꠣꠘ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1-Hannan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("১হান্ন 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("১ꠢꠣꠘ꠆ꠘ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Han 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (syl)", () => {
		const samples = [
			"১-হান্নান 1:1",
			"১-ꠢꠣꠘ꠆ꠘꠣꠘ 1:1",
			"1-Hannan 1:1",
			"১হান্ন 1:1",
			"১ꠢꠣꠘ꠆ꠘ 1:1",
			"1Han 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (syl)", () => {
		assert.equal(p.parse("২-হান্নান 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("২-ꠢꠣꠘ꠆ꠘꠣꠘ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2-Hannan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("২হান্ন 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("২ꠢꠣꠘ꠆ꠘ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Han 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (syl)", () => {
		const samples = [
			"২-হান্নান 1:1",
			"২-ꠢꠣꠘ꠆ꠘꠣꠘ 1:1",
			"2-Hannan 1:1",
			"২হান্ন 1:1",
			"২ꠢꠣꠘ꠆ꠘ 1:1",
			"2Han 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (syl)", () => {
		assert.equal(p.parse("৩-হান্নান 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("৩-ꠢꠣꠘ꠆ꠘꠣꠘ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3-Hannan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("৩হান্ন 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("৩ꠢꠣꠘ꠆ꠘ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Han 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (syl)", () => {
		const samples = [
			"৩-হান্নান 1:1",
			"৩-ꠢꠣꠘ꠆ꠘꠣꠘ 1:1",
			"3-Hannan 1:1",
			"৩হান্ন 1:1",
			"৩ꠢꠣꠘ꠆ꠘ 1:1",
			"3Han 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (syl)", () => {
		assert.equal(p.parse("হান্নান 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ꠢꠣꠘ꠆ꠘꠣꠘ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Hannan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("হান্ন 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ꠢꠣꠘ꠆ꠘ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Hann 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (syl)", () => {
		const samples = [
			"হান্নান 1:1",
			"ꠢꠣꠘ꠆ꠘꠣꠘ 1:1",
			"Hannan 1:1",
			"হান্ন 1:1",
			"ꠢꠣꠘ꠆ꠘ 1:1",
			"Hann 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (syl)", () => {
		assert.equal(p.parse("Sahabi Nama 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("সাহাবি নামা 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ꠍꠣꠢꠣꠛꠤ ꠘꠣꠝꠣ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("সাহাবি 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Sah 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ꠍꠣꠢ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (syl)", () => {
		const samples = [
			"Sahabi Nama 1:1",
			"সাহাবি নামা 1:1",
			"ꠍꠣꠢꠣꠛꠤ ꠘꠣꠝꠣ 1:1",
			"সাহাবি 1:1",
			"Sah 1:1",
			"ꠍꠣꠢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (syl)", () => {
		assert.equal(p.parse("Ruman 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("রোমান 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ꠞꠥꠝꠣꠘ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rum 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("রোম 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ꠞꠥꠝ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (syl)", () => {
		const samples = [
			"Ruman 1:1",
			"রোমান 1:1",
			"ꠞꠥꠝꠣꠘ 1:1",
			"Rum 1:1",
			"রোম 1:1",
			"ꠞꠥꠝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (syl)", () => {
		assert.equal(p.parse("১-করিন্থিয়া 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1-Korintia 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("১-ꠇꠞꠤꠘ꠆ꠔꠤꠀ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("১কর 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("১ꠇꠞ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (syl)", () => {
		const samples = [
			"১-করিন্থিয়া 1:1",
			"1-Korintia 1:1",
			"১-ꠇꠞꠤꠘ꠆ꠔꠤꠀ 1:1",
			"1Kor 1:1",
			"১কর 1:1",
			"১ꠇꠞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (syl)", () => {
		assert.equal(p.parse("২-করিন্থিয়া 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2-Korintia 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("২-ꠇꠞꠤꠘ꠆ꠔꠤꠀ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("২কর 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("২ꠇꠞ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (syl)", () => {
		const samples = [
			"২-করিন্থিয়া 1:1",
			"2-Korintia 1:1",
			"২-ꠇꠞꠤꠘ꠆ꠔꠤꠀ 1:1",
			"2Kor 1:1",
			"২কর 1:1",
			"২ꠇꠞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (syl)", () => {
		assert.equal(p.parse("কলোছিয়া 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosia 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ꠇꠟ꠆ꠟꠍꠤꠀ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ꠇꠟ꠆ꠟꠍ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("কলছ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (syl)", () => {
		const samples = [
			"কলোছিয়া 1:1",
			"Kolosia 1:1",
			"ꠇꠟ꠆ꠟꠍꠤꠀ 1:1",
			"ꠇꠟ꠆ꠟꠍ 1:1",
			"Kol 1:1",
			"কলছ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (syl)", () => {
		assert.equal(p.parse("গালাতিয়া 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ꠉꠣꠟꠣꠔꠤꠀ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("গালা 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ꠉꠣꠟꠣ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (syl)", () => {
		const samples = [
			"গালাতিয়া 1:1",
			"Galatia 1:1",
			"ꠉꠣꠟꠣꠔꠤꠀ 1:1",
			"গালা 1:1",
			"ꠉꠣꠟꠣ 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (syl)", () => {
		assert.equal(p.parse("ইফিছিয়া 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ifisia 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ꠁꠚꠤꠍꠤꠀ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("iFis 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ইফিছ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ꠁꠚꠤꠍ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (syl)", () => {
		const samples = [
			"ইফিছিয়া 1:1",
			"Ifisia 1:1",
			"ꠁꠚꠤꠍꠤꠀ 1:1",
			"iFis 1:1",
			"ইফিছ 1:1",
			"ꠁꠚꠤꠍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (syl)", () => {
		assert.equal(p.parse("ফিলিপিয়া 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filifia 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ꠚꠤꠟꠤꠙꠤꠀ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Flf 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ফলপ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ꠚꠟꠙ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (syl)", () => {
		const samples = [
			"ফিলিপিয়া 1:1",
			"Filifia 1:1",
			"ꠚꠤꠟꠤꠙꠤꠀ 1:1",
			"Flf 1:1",
			"ফলপ 1:1",
			"ꠚꠟꠙ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (syl)", () => {
		assert.equal(p.parse("১-ꠕꠤꠡꠟꠘꠤꠇꠤꠀ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1-Tishol: 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("১-থিষল: 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tis 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("১থিষ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("১ꠕꠤꠡ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (syl)", () => {
		const samples = [
			"১-ꠕꠤꠡꠟꠘꠤꠇꠤꠀ 1:1",
			"1-Tishol: 1:1",
			"১-থিষল: 1:1",
			"1Tis 1:1",
			"১থিষ 1:1",
			"১ꠕꠤꠡ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (syl)", () => {
		assert.equal(p.parse("২-ꠕꠤꠡꠟꠘꠤꠇꠤꠀ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2-Tishol: 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("২-থিষল: 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tis 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("২থিষ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("২ꠕꠤꠡ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (syl)", () => {
		const samples = [
			"২-ꠕꠤꠡꠟꠘꠤꠇꠤꠀ 1:1",
			"2-Tishol: 1:1",
			"২-থিষল: 1:1",
			"2Tis 1:1",
			"২থিষ 1:1",
			"২ꠕꠤꠡ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (syl)", () => {
		assert.equal(p.parse("1-Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("১-তিমথি 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("১-ꠔꠤꠝꠕꠤ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("১তিম 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("১ꠔꠤꠝ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (syl)", () => {
		const samples = [
			"1-Timoti 1:1",
			"১-তিমথি 1:1",
			"১-ꠔꠤꠝꠕꠤ 1:1",
			"1Tim 1:1",
			"১তিম 1:1",
			"১ꠔꠤꠝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (syl)", () => {
		assert.equal(p.parse("2-Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("২-তিমথি 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("২-ꠔꠤꠝꠕꠤ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("২তিম 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("২ꠔꠤꠝ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (syl)", () => {
		const samples = [
			"2-Timoti 1:1",
			"২-তিমথি 1:1",
			"২-ꠔꠤꠝꠕꠤ 1:1",
			"2Tim 1:1",
			"২তিম 1:1",
			"২ꠔꠤꠝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (syl)", () => {
		assert.equal(p.parse("Titas 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("তীতাছ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ꠔꠤꠔꠣꠍ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("তীত 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ꠔꠤꠔ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (syl)", () => {
		const samples = [
			"Titas 1:1",
			"তীতাছ 1:1",
			"ꠔꠤꠔꠣꠍ 1:1",
			"Tit 1:1",
			"তীত 1:1",
			"ꠔꠤꠔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (syl)", () => {
		assert.equal(p.parse("Filimon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ফিলিমন 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ꠚꠤꠟꠤꠝꠘ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ফলম 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ꠚꠟꠝ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (syl)", () => {
		const samples = [
			"Filimon 1:1",
			"ফিলিমন 1:1",
			"ꠚꠤꠟꠤꠝꠘ 1:1",
			"Flm 1:1",
			"ফলম 1:1",
			"ꠚꠟꠝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (syl)", () => {
		assert.equal(p.parse("Ibrani 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ইবরানি 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ꠁꠛꠞꠣꠘꠤ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ইবর 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ꠁꠛꠞ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (syl)", () => {
		const samples = [
			"Ibrani 1:1",
			"ইবরানি 1:1",
			"ꠁꠛꠞꠣꠘꠤ 1:1",
			"Ibr 1:1",
			"ইবর 1:1",
			"ꠁꠛꠞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (syl)", () => {
		assert.equal(p.parse("ইয়াকুব 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Iakub 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ꠁꠀꠇꠥꠛ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Iak 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ꠁꠀꠇ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (syl)", () => {
		const samples = [
			"ইয়াকুব 1:1",
			"Iakub 1:1",
			"ꠁꠀꠇꠥꠛ 1:1",
			"Iak 1:1",
			"ꠁꠀꠇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (syl)", () => {
		assert.equal(p.parse("1-Fitor 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("১-পিতর 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("১-ꠙꠤꠔꠞ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Fit 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("১পিত 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("১ꠙꠤꠔ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (syl)", () => {
		const samples = [
			"1-Fitor 1:1",
			"১-পিতর 1:1",
			"১-ꠙꠤꠔꠞ 1:1",
			"1Fit 1:1",
			"১পিত 1:1",
			"১ꠙꠤꠔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (syl)", () => {
		assert.equal(p.parse("2-Fitor 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("২-পিতর 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("২-ꠙꠤꠔꠞ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Fit 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("২পিত 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("২ꠙꠤꠔ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (syl)", () => {
		const samples = [
			"2-Fitor 1:1",
			"২-পিতর 1:1",
			"২-ꠙꠤꠔꠞ 1:1",
			"2Fit 1:1",
			"২পিত 1:1",
			"২ꠙꠤꠔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (syl)", () => {
		assert.equal(p.parse("Ehuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("এহুদা 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ꠄꠢꠥꠖꠣ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ꠄꠢꠥꠖ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (syl)", () => {
		const samples = [
			"Ehuda 1:1",
			"এহুদা 1:1",
			"ꠄꠢꠥꠖꠣ 1:1",
			"ꠄꠢꠥꠖ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (syl)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (syl)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("১-হান্নান - ৩-হান্নান").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("১-হান্নান – ৩-হান্নান").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("১-হান্নান — ৩-হান্নান").osis(), "1John.1-3John.1");
	});
});
