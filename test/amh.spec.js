import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/amh.js";

describe("Localized book Gen (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (amh)", () => {
		assert.equal(p.parse("ኦሪት ዘፍ​ጥ​ረት 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ኦሪት ዘፍጥረት 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ዘፍጥረት 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ዘፍ. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ዘፍ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (amh)", () => {
		const samples = [
			"ኦሪት ዘፍ​ጥ​ረት 1:1",
			"ኦሪት ዘፍጥረት 1:1",
			"ዘፍጥረት 1:1",
			"ዘፍ. 1:1",
			"ዘፍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (amh)", () => {
		assert.equal(p.parse("ኦሪት ዘፀ​አት 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ኦሪት ዘጸአት 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ኦሪት ዘፀአት 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ዘፀአት 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ዘፀ. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ዘፀ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (amh)", () => {
		const samples = [
			"ኦሪት ዘፀ​አት 1:1",
			"ኦሪት ዘጸአት 1:1",
			"ኦሪት ዘፀአት 1:1",
			"ዘፀአት 1:1",
			"ዘፀ. 1:1",
			"ዘፀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (amh)", () => {
		assert.equal(p.parse("ኦሪት ዘሌ​ዋ​ው​ያን 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ኦሪት ዘሌዋውያን 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ዘሌዋውያን 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ዘሌ. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ዘሌ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (amh)", () => {
		const samples = [
			"ኦሪት ዘሌ​ዋ​ው​ያን 1:1",
			"ኦሪት ዘሌዋውያን 1:1",
			"ዘሌዋውያን 1:1",
			"ዘሌ. 1:1",
			"ዘሌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (amh)", () => {
		assert.equal(p.parse("ኦሪት ዘኍ​ልቍ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ኦሪት ዘኊልቊ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ኦሪት ዘኍልቊ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ኦሪት ዘኍልቍ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ዘኍ​. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ዘኍልቍ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ዘኍ. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ዘኍል 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ዘኍ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (amh)", () => {
		const samples = [
			"ኦሪት ዘኍ​ልቍ 1:1",
			"ኦሪት ዘኊልቊ 1:1",
			"ኦሪት ዘኍልቊ 1:1",
			"ኦሪት ዘኍልቍ 1:1",
			"ዘኍ​. 1:1",
			"ዘኍልቍ 1:1",
			"ዘኍ. 1:1",
			"ዘኍል 1:1",
			"ዘኍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ ሲራክ 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("መጽሐፈ ሲራክ 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("ሲራ. 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (amh)", () => {
		const samples = [
			"መጽ​ሐፈ ሲራክ 1:1",
			"መጽሐፈ ሲራክ 1:1",
			"ሲራ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ ጥበብ 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("መጽሐፈ ጥበብ 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("ጥበ. 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (amh)", () => {
		const samples = [
			"መጽ​ሐፈ ጥበብ 1:1",
			"መጽሐፈ ጥበብ 1:1",
			"ጥበ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (amh)", () => {
		assert.equal(p.parse("ሰቆ​ቃወ ኤር​ም​ያስ ነቢይ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ሰቆቃወ ኤርምያስ ነቢይ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ሰቈቃወ ኤርምያስ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ሰቆ.ኤ. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ሰ.ኤ. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ሰቈቃወ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ሰቈ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (amh)", () => {
		const samples = [
			"ሰቆ​ቃወ ኤር​ም​ያስ ነቢይ 1:1",
			"ሰቆቃወ ኤርምያስ ነቢይ 1:1",
			"ሰቈቃወ ኤርምያስ 1:1",
			"ሰቆ.ኤ. 1:1",
			"ሰ.ኤ. 1:1",
			"ሰቈቃወ 1:1",
			"ሰቈ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (amh)", () => {
		assert.equal(p.parse("ተረፈ ኤር​ም​ያስ 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("ተረፈ ኤርምያስ 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("ተረ.ኤር. 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (amh)", () => {
		const samples = [
			"ተረፈ ኤር​ም​ያስ 1:1",
			"ተረፈ ኤርምያስ 1:1",
			"ተረ.ኤር. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (amh)", () => {
		assert.equal(p.parse("የዮ​ሐ​ንስ ራእይ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("የዮሐንስ ራእይ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ራእ. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ራእይ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ራዕ. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ራእ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (amh)", () => {
		const samples = [
			"የዮ​ሐ​ንስ ራእይ 1:1",
			"የዮሐንስ ራእይ 1:1",
			"ራእ. 1:1",
			"ራእይ 1:1",
			"ራዕ. 1:1",
			"ራእ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (amh)", () => {
		assert.equal(p.parse("ኦሪት ዘዳ​ግም 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ኦሪት ዘዳግም 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ዘዳግም 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ዘዳ. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ዘዳ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (amh)", () => {
		const samples = [
			"ኦሪት ዘዳ​ግም 1:1",
			"ኦሪት ዘዳግም 1:1",
			"ዘዳግም 1:1",
			"ዘዳ. 1:1",
			"ዘዳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ ኢያሱ ወልደ ነዌ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("መጽሐፈ ኢያሱ ወልደ ነዌ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("መጽሐፈ ኢያሱ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ኢያ. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ኢያሱ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ኢያ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (amh)", () => {
		const samples = [
			"መጽ​ሐፈ ኢያሱ ወልደ ነዌ 1:1",
			"መጽሐፈ ኢያሱ ወልደ ነዌ 1:1",
			"መጽሐፈ ኢያሱ 1:1",
			"ኢያ. 1:1",
			"ኢያሱ 1:1",
			"ኢያ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ መሳ​ፍ​ንት 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("መጽሐፈ መሳፍንት 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("መሳፍንት 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("መሳ. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("መሳ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (amh)", () => {
		const samples = [
			"መጽ​ሐፈ መሳ​ፍ​ንት 1:1",
			"መጽሐፈ መሳፍንት 1:1",
			"መሳፍንት 1:1",
			"መሳ. 1:1",
			"መሳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ ሩት 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("መጽሐፈ ሩት 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ሩት 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (amh)", () => {
		const samples = [
			"መጽ​ሐፈ ሩት 1:1",
			"መጽሐፈ ሩት 1:1",
			"ሩት 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ ዕዝራ ሱቱ​ኤል 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("መጽሐፈ ዕዝራ ሱቱኤል 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("ዕዝ.ሱቱ. 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (amh)", () => {
		const samples = [
			"መጽ​ሐፈ ዕዝራ ሱቱ​ኤል 1:1",
			"መጽሐፈ ዕዝራ ሱቱኤል 1:1",
			"ዕዝ.ሱቱ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ ዕዝራ ካልእ 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("መጽሐፈ ዕዝራ ካልእ 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("ዕዝ.ካል. 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (amh)", () => {
		const samples = [
			"መጽ​ሐፈ ዕዝራ ካልእ 1:1",
			"መጽሐፈ ዕዝራ ካልእ 1:1",
			"ዕዝ.ካል. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (amh)", () => {
		assert.equal(p.parse("ትን​ቢተ ኢሳ​ይ​ያስ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ትንቢተ ኢሳይያስ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ኢሳይያስ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ኢሳ. 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ኢሳ 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (amh)", () => {
		const samples = [
			"ትን​ቢተ ኢሳ​ይ​ያስ 1:1",
			"ትንቢተ ኢሳይያስ 1:1",
			"ኢሳይያስ 1:1",
			"ኢሳ. 1:1",
			"ኢሳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ ሳሙ​ኤል ቀዳ​ማዊ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("መጽሐፈ ሳሙኤል ቀዳማዊ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ሳሙ. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ሳሙ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 መጽሐፈ ሳሙኤል 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ሳሙኤል 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. መጽሐፈ ሳሙኤል 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ሳሙኤል 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ኛ መጽሐፈ ሳሙኤል 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ኛ ሳሙኤል 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ኛ. መጽሐፈ ሳሙኤል 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ኛ. ሳሙኤል 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("አንደኛ መጽሐፈ ሳሙኤል 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("አንደኛ ሳሙኤል 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("አንደኛ. መጽሐፈ ሳሙኤል 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("አንደኛ. ሳሙኤል 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (amh)", () => {
		const samples = [
			"መጽ​ሐፈ ሳሙ​ኤል ቀዳ​ማዊ 1:1",
			"መጽሐፈ ሳሙኤል ቀዳማዊ 1:1",
			"1ሳሙ. 1:1",
			"1ሳሙ 1:1",
			"1 መጽሐፈ ሳሙኤል 1:1",
			"1 ሳሙኤል 1:1",
			"1. መጽሐፈ ሳሙኤል 1:1",
			"1. ሳሙኤል 1:1",
			"1ኛ መጽሐፈ ሳሙኤል 1:1",
			"1ኛ ሳሙኤል 1:1",
			"1ኛ. መጽሐፈ ሳሙኤል 1:1",
			"1ኛ. ሳሙኤል 1:1",
			"አንደኛ መጽሐፈ ሳሙኤል 1:1",
			"አንደኛ ሳሙኤል 1:1",
			"አንደኛ. መጽሐፈ ሳሙኤል 1:1",
			"አንደኛ. ሳሙኤል 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ ሳሙ​ኤል ካልእ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("መጽሐፈ ሳሙኤል ካልእ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ሳሙ. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ሳሙ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 መጽሐፈ ሳሙኤል 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ሳሙኤል 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. መጽሐፈ ሳሙኤል 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ሳሙኤል 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ኛ መጽሐፈ ሳሙኤል 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ኛ ሳሙኤል 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ኛ. መጽሐፈ ሳሙኤል 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ኛ. ሳሙኤል 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ሁለተኛ መጽሐፈ ሳሙኤል 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ሁለተኛ ሳሙኤል 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ሁለተኛ. መጽሐፈ ሳሙኤል 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ሁለተኛ. ሳሙኤል 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (amh)", () => {
		const samples = [
			"መጽ​ሐፈ ሳሙ​ኤል ካልእ 1:1",
			"መጽሐፈ ሳሙኤል ካልእ 1:1",
			"2ሳሙ. 1:1",
			"2ሳሙ 1:1",
			"2 መጽሐፈ ሳሙኤል 1:1",
			"2 ሳሙኤል 1:1",
			"2. መጽሐፈ ሳሙኤል 1:1",
			"2. ሳሙኤል 1:1",
			"2ኛ መጽሐፈ ሳሙኤል 1:1",
			"2ኛ ሳሙኤል 1:1",
			"2ኛ. መጽሐፈ ሳሙኤል 1:1",
			"2ኛ. ሳሙኤል 1:1",
			"ሁለተኛ መጽሐፈ ሳሙኤል 1:1",
			"ሁለተኛ ሳሙኤል 1:1",
			"ሁለተኛ. መጽሐፈ ሳሙኤል 1:1",
			"ሁለተኛ. ሳሙኤል 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ ነገ​ሥት ቀዳ​ማዊ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("መጽሐፈ ነገሥት ቀዳማዊ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ነገ. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ነገ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 መጽሐፈ ነገሥት 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 ነገሥት 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. መጽሐፈ ነገሥት 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ነገሥት 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ኛ መጽሐፈ ነገሥት 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ኛ ነገሥት 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ኛ. መጽሐፈ ነገሥት 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ኛ. ነገሥት 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("አንደኛ መጽሐፈ ነገሥት 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("አንደኛ ነገሥት 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("አንደኛ. መጽሐፈ ነገሥት 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("አንደኛ. ነገሥት 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (amh)", () => {
		const samples = [
			"መጽ​ሐፈ ነገ​ሥት ቀዳ​ማዊ 1:1",
			"መጽሐፈ ነገሥት ቀዳማዊ 1:1",
			"1ነገ. 1:1",
			"1ነገ 1:1",
			"1 መጽሐፈ ነገሥት 1:1",
			"1 ነገሥት 1:1",
			"1. መጽሐፈ ነገሥት 1:1",
			"1. ነገሥት 1:1",
			"1ኛ መጽሐፈ ነገሥት 1:1",
			"1ኛ ነገሥት 1:1",
			"1ኛ. መጽሐፈ ነገሥት 1:1",
			"1ኛ. ነገሥት 1:1",
			"አንደኛ መጽሐፈ ነገሥት 1:1",
			"አንደኛ ነገሥት 1:1",
			"አንደኛ. መጽሐፈ ነገሥት 1:1",
			"አንደኛ. ነገሥት 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ ነገ​ሥት ካልእ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("መጽሐፈ ነገሥት ካልእ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ነገ. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ነገ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 መጽሐፈ ነገሥት 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 ነገሥት 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. መጽሐፈ ነገሥት 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ነገሥት 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ኛ መጽሐፈ ነገሥት 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ኛ ነገሥት 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ኛ. መጽሐፈ ነገሥት 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ኛ. ነገሥት 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ሁለተኛ መጽሐፈ ነገሥት 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ሁለተኛ ነገሥት 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ሁለተኛ. መጽሐፈ ነገሥት 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ሁለተኛ. ነገሥት 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (amh)", () => {
		const samples = [
			"መጽ​ሐፈ ነገ​ሥት ካልእ 1:1",
			"መጽሐፈ ነገሥት ካልእ 1:1",
			"2ነገ. 1:1",
			"2ነገ 1:1",
			"2 መጽሐፈ ነገሥት 1:1",
			"2 ነገሥት 1:1",
			"2. መጽሐፈ ነገሥት 1:1",
			"2. ነገሥት 1:1",
			"2ኛ መጽሐፈ ነገሥት 1:1",
			"2ኛ ነገሥት 1:1",
			"2ኛ. መጽሐፈ ነገሥት 1:1",
			"2ኛ. ነገሥት 1:1",
			"ሁለተኛ መጽሐፈ ነገሥት 1:1",
			"ሁለተኛ ነገሥት 1:1",
			"ሁለተኛ. መጽሐፈ ነገሥት 1:1",
			"ሁለተኛ. ነገሥት 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ ዜና መዋ​ዕል ቀዳ​ማዊ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("መጽሐፈ ዜና መዋዕል ቀዳማዊ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ዜ.መ. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ዜና 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 መጽሐፈ ዜና መዋዕል 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 ዜና መዋዕል 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. መጽሐፈ ዜና መዋዕል 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ዜና መዋዕል 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ኛ መጽሐፈ ዜና መዋዕል 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ኛ ዜና መዋዕል 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ኛ. መጽሐፈ ዜና መዋዕል 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ኛ. ዜና መዋዕል 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("አንደኛ መጽሐፈ ዜና መዋዕል 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("አንደኛ ዜና መዋዕል 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("አንደኛ. መጽሐፈ ዜና መዋዕል 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("አንደኛ. ዜና መዋዕል 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (amh)", () => {
		const samples = [
			"መጽ​ሐፈ ዜና መዋ​ዕል ቀዳ​ማዊ 1:1",
			"መጽሐፈ ዜና መዋዕል ቀዳማዊ 1:1",
			"1ዜ.መ. 1:1",
			"1ዜና 1:1",
			"1 መጽሐፈ ዜና መዋዕል 1:1",
			"1 ዜና መዋዕል 1:1",
			"1. መጽሐፈ ዜና መዋዕል 1:1",
			"1. ዜና መዋዕል 1:1",
			"1ኛ መጽሐፈ ዜና መዋዕል 1:1",
			"1ኛ ዜና መዋዕል 1:1",
			"1ኛ. መጽሐፈ ዜና መዋዕል 1:1",
			"1ኛ. ዜና መዋዕል 1:1",
			"አንደኛ መጽሐፈ ዜና መዋዕል 1:1",
			"አንደኛ ዜና መዋዕል 1:1",
			"አንደኛ. መጽሐፈ ዜና መዋዕል 1:1",
			"አንደኛ. ዜና መዋዕል 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ ዜና መዋ​ዕል ካልእ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("መጽሐፈ ዜና መዋዕል ካልእ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ዜ.መ. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ዜና 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 መጽሐፈ ዜና መዋዕል 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 ዜና መዋዕል 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. መጽሐፈ ዜና መዋዕል 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ዜና መዋዕል 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ኛ መጽሐፈ ዜና መዋዕል 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ኛ ዜና መዋዕል 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ኛ. መጽሐፈ ዜና መዋዕል 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ኛ. ዜና መዋዕል 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ሁለተኛ መጽሐፈ ዜና መዋዕል 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ሁለተኛ ዜና መዋዕል 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ሁለተኛ. መጽሐፈ ዜና መዋዕል 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ሁለተኛ. ዜና መዋዕል 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (amh)", () => {
		const samples = [
			"መጽ​ሐፈ ዜና መዋ​ዕል ካልእ 1:1",
			"መጽሐፈ ዜና መዋዕል ካልእ 1:1",
			"2ዜ.መ. 1:1",
			"2ዜና 1:1",
			"2 መጽሐፈ ዜና መዋዕል 1:1",
			"2 ዜና መዋዕል 1:1",
			"2. መጽሐፈ ዜና መዋዕል 1:1",
			"2. ዜና መዋዕል 1:1",
			"2ኛ መጽሐፈ ዜና መዋዕል 1:1",
			"2ኛ ዜና መዋዕል 1:1",
			"2ኛ. መጽሐፈ ዜና መዋዕል 1:1",
			"2ኛ. ዜና መዋዕል 1:1",
			"ሁለተኛ መጽሐፈ ዜና መዋዕል 1:1",
			"ሁለተኛ ዜና መዋዕል 1:1",
			"ሁለተኛ. መጽሐፈ ዜና መዋዕል 1:1",
			"ሁለተኛ. ዜና መዋዕል 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ ዕዝራ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("መጽሐፈ ዕዝራ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ዕዝ. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ዕዝራ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ዕዝ 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (amh)", () => {
		const samples = [
			"መጽ​ሐፈ ዕዝራ 1:1",
			"መጽሐፈ ዕዝራ 1:1",
			"ዕዝ. 1:1",
			"ዕዝራ 1:1",
			"ዕዝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ ነህ​ምያ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("መጽሐፈ ነህምያ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ነህምያ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ነህ. 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ነህ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (amh)", () => {
		const samples = [
			"መጽ​ሐፈ ነህ​ምያ 1:1",
			"መጽሐፈ ነህምያ 1:1",
			"ነህምያ 1:1",
			"ነህ. 1:1",
			"ነህ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ ኢዮብ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("መጽሐፈ ኢዮብ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ኢዮብ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ኢዮ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (amh)", () => {
		const samples = [
			"መጽ​ሐፈ ኢዮብ 1:1",
			"መጽሐፈ ኢዮብ 1:1",
			"ኢዮብ 1:1",
			"ኢዮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (amh)", () => {
		assert.equal(p.parse("መዝ​ሙረ ዳዊት 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("መጽሐፈ መዝሙር 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("መዝሙረ ዳዊት 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("መዝሙር 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("መዝ. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("መዝ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (amh)", () => {
		const samples = [
			"መዝ​ሙረ ዳዊት 1:1",
			"መጽሐፈ መዝሙር 1:1",
			"መዝሙረ ዳዊት 1:1",
			"መዝሙር 1:1",
			"መዝ. 1:1",
			"መዝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (amh)", () => {
		assert.equal(p.parse("መጽሐፈ ምሳሌ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ምሳ. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ምሳሌ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ምሳ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (amh)", () => {
		const samples = [
			"መጽሐፈ ምሳሌ 1:1",
			"ምሳ. 1:1",
			"ምሳሌ 1:1",
			"ምሳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ መክ​ብብ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("መጽሐፈ መክብብ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("መክብብ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("መክ. 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("መክ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (amh)", () => {
		const samples = [
			"መጽ​ሐፈ መክ​ብብ 1:1",
			"መጽሐፈ መክብብ 1:1",
			"መክብብ 1:1",
			"መክ. 1:1",
			"መክ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (amh)", () => {
		assert.equal(p.parse("መሓ​ልየ መሓ​ልይ ዘሰ​ሎ​ሞን 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("መሓልየ መሓልይ ዘሰሎሞን 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("መኃልየ መኃልይ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ማሕልየ መሓልይ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("መኃ. መኃ. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("መሓ. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ማሕ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (amh)", () => {
		const samples = [
			"መሓ​ልየ መሓ​ልይ ዘሰ​ሎ​ሞን 1:1",
			"መሓልየ መሓልይ ዘሰሎሞን 1:1",
			"መኃልየ መኃልይ 1:1",
			"ማሕልየ መሓልይ 1:1",
			"መኃ. መኃ. 1:1",
			"መሓ. 1:1",
			"ማሕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (amh)", () => {
		assert.equal(p.parse("ትን​ቢተ ኤር​ም​ያስ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ትንቢተ ኤርምያስ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ኤርምያስ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ኤር. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ኤር 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (amh)", () => {
		const samples = [
			"ትን​ቢተ ኤር​ም​ያስ 1:1",
			"ትንቢተ ኤርምያስ 1:1",
			"ኤርምያስ 1:1",
			"ኤር. 1:1",
			"ኤር 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (amh)", () => {
		assert.equal(p.parse("ትን​ቢተ ሕዝ​ቅ​ኤል 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ትንቢተ ሕዝቅኤል 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ሕዝቅኤል 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ሕዝ. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ሕዝ 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (amh)", () => {
		const samples = [
			"ትን​ቢተ ሕዝ​ቅ​ኤል 1:1",
			"ትንቢተ ሕዝቅኤል 1:1",
			"ሕዝቅኤል 1:1",
			"ሕዝ. 1:1",
			"ሕዝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (amh)", () => {
		assert.equal(p.parse("ትን​ቢተ ሆሴዕ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ትንቢተ ሆሴዕ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ሆሴዕ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ሆሴ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (amh)", () => {
		const samples = [
			"ትን​ቢተ ሆሴዕ 1:1",
			"ትንቢተ ሆሴዕ 1:1",
			"ሆሴዕ 1:1",
			"ሆሴ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (amh)", () => {
		assert.equal(p.parse("ትን​ቢተ ኢዩ​ኤል 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ትንቢተ ኢዩኤል 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ኢዩኤል 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ኢዩ. 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ኢዩ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (amh)", () => {
		const samples = [
			"ትን​ቢተ ኢዩ​ኤል 1:1",
			"ትንቢተ ኢዩኤል 1:1",
			"ኢዩኤል 1:1",
			"ኢዩ. 1:1",
			"ኢዩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (amh)", () => {
		assert.equal(p.parse("ትን​ቢተ አሞጽ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ትንቢተ አሞጽ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("አሞ. 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("አሞጽ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("አሞ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (amh)", () => {
		const samples = [
			"ትን​ቢተ አሞጽ 1:1",
			"ትንቢተ አሞጽ 1:1",
			"አሞ. 1:1",
			"አሞጽ 1:1",
			"አሞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (amh)", () => {
		assert.equal(p.parse("ትን​ቢተ አብ​ድዩ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ትንቢተ አብድዩ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("አብድዩ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("አብ. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("አብ 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (amh)", () => {
		const samples = [
			"ትን​ቢተ አብ​ድዩ 1:1",
			"ትንቢተ አብድዩ 1:1",
			"አብድዩ 1:1",
			"አብ. 1:1",
			"አብ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (amh)", () => {
		assert.equal(p.parse("ትን​ቢተ ዮናስ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ትንቢተ ዮናስ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ዮና. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ዮናስ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ዮና 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (amh)", () => {
		const samples = [
			"ትን​ቢተ ዮናስ 1:1",
			"ትንቢተ ዮናስ 1:1",
			"ዮና. 1:1",
			"ዮናስ 1:1",
			"ዮና 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (amh)", () => {
		assert.equal(p.parse("ትን​ቢተ ሚክ​ያስ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ትንቢተ ሚክያስ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ሚክያስ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ሚክ. 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ሚክ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (amh)", () => {
		const samples = [
			"ትን​ቢተ ሚክ​ያስ 1:1",
			"ትንቢተ ሚክያስ 1:1",
			"ሚክያስ 1:1",
			"ሚክ. 1:1",
			"ሚክ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (amh)", () => {
		assert.equal(p.parse("ትን​ቢተ ናሆም 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ትንቢተ ናሆም 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ናሆ. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ናሆም 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ናሆ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (amh)", () => {
		const samples = [
			"ትን​ቢተ ናሆም 1:1",
			"ትንቢተ ናሆም 1:1",
			"ናሆ. 1:1",
			"ናሆም 1:1",
			"ናሆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (amh)", () => {
		assert.equal(p.parse("ትን​ቢተ ዕን​ባ​ቆም 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ትንቢተ ዕንባቆም 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ዕንባቆም 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ዕን. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ዕን 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (amh)", () => {
		const samples = [
			"ትን​ቢተ ዕን​ባ​ቆም 1:1",
			"ትንቢተ ዕንባቆም 1:1",
			"ዕንባቆም 1:1",
			"ዕን. 1:1",
			"ዕን 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (amh)", () => {
		assert.equal(p.parse("ትን​ቢተ ሶፎ​ን​ያስ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ትንቢተ ሶፎንያስ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ሶፎንያስ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ሶፎ. 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ሶፎ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (amh)", () => {
		const samples = [
			"ትን​ቢተ ሶፎ​ን​ያስ 1:1",
			"ትንቢተ ሶፎንያስ 1:1",
			"ሶፎንያስ 1:1",
			"ሶፎ. 1:1",
			"ሶፎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (amh)", () => {
		assert.equal(p.parse("ትን​ቢተ ሐጌ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ትንቢተ ሐጌ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ሐጌ. 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ሐጌ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (amh)", () => {
		const samples = [
			"ትን​ቢተ ሐጌ 1:1",
			"ትንቢተ ሐጌ 1:1",
			"ሐጌ. 1:1",
			"ሐጌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (amh)", () => {
		assert.equal(p.parse("ትን​ቢተ ዘካ​ር​ያስ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ትንቢተ ዘካርያስ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ዘካርያስ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ዘካ. 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ዘካ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (amh)", () => {
		const samples = [
			"ትን​ቢተ ዘካ​ር​ያስ 1:1",
			"ትንቢተ ዘካርያስ 1:1",
			"ዘካርያስ 1:1",
			"ዘካ. 1:1",
			"ዘካ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (amh)", () => {
		assert.equal(p.parse("ትን​ቢተ ሚል​ክ​ያስ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ትንቢተ ሚልክያስ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ሚልክያስ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ሚል. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ሚል 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (amh)", () => {
		const samples = [
			"ትን​ቢተ ሚል​ክ​ያስ 1:1",
			"ትንቢተ ሚልክያስ 1:1",
			"ሚልክያስ 1:1",
			"ሚል. 1:1",
			"ሚል 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (amh)", () => {
		assert.equal(p.parse("የማ​ቴ​ዎስ ወን​ጌል 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("የማቴዎስ ወንጌል 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ማቴዎስ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ማቴ. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ማቴ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (amh)", () => {
		const samples = [
			"የማ​ቴ​ዎስ ወን​ጌል 1:1",
			"የማቴዎስ ወንጌል 1:1",
			"ማቴዎስ 1:1",
			"ማቴ. 1:1",
			"ማቴ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (amh)", () => {
		assert.equal(p.parse("የማ​ር​ቆስ ወን​ጌል 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("የማርቆስ ወንጌል 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ማርቆስ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ማር. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ማር 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (amh)", () => {
		const samples = [
			"የማ​ር​ቆስ ወን​ጌል 1:1",
			"የማርቆስ ወንጌል 1:1",
			"ማርቆስ 1:1",
			"ማር. 1:1",
			"ማር 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (amh)", () => {
		assert.equal(p.parse("የሉ​ቃስ ወን​ጌል 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("የሉቃስ ወንጌል 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ሉቃ. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ሉቃስ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ሉቃ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (amh)", () => {
		const samples = [
			"የሉ​ቃስ ወን​ጌል 1:1",
			"የሉቃስ ወንጌል 1:1",
			"ሉቃ. 1:1",
			"ሉቃስ 1:1",
			"ሉቃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (amh)", () => {
		assert.equal(p.parse("የዮ​ሐ​ንስ መል​እ​ክት 1 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("የዮሐንስ መልእክት 1 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ዮሐ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ዮሐ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 የዮሐንስ መልእክት 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ዮሐንስ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. የዮሐንስ መልእክት 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ዮሐንስ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ኛ የዮሐንስ መልእክት 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ኛ ዮሐንስ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ኛ. የዮሐንስ መልእክት 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ኛ. ዮሐንስ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("አንደኛ የዮሐንስ መልእክት 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("አንደኛ ዮሐንስ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("አንደኛ. የዮሐንስ መልእክት 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("አንደኛ. ዮሐንስ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (amh)", () => {
		const samples = [
			"የዮ​ሐ​ንስ መል​እ​ክት 1 1:1",
			"የዮሐንስ መልእክት 1 1:1",
			"1ዮሐ. 1:1",
			"1ዮሐ 1:1",
			"1 የዮሐንስ መልእክት 1:1",
			"1 ዮሐንስ 1:1",
			"1. የዮሐንስ መልእክት 1:1",
			"1. ዮሐንስ 1:1",
			"1ኛ የዮሐንስ መልእክት 1:1",
			"1ኛ ዮሐንስ 1:1",
			"1ኛ. የዮሐንስ መልእክት 1:1",
			"1ኛ. ዮሐንስ 1:1",
			"አንደኛ የዮሐንስ መልእክት 1:1",
			"አንደኛ ዮሐንስ 1:1",
			"አንደኛ. የዮሐንስ መልእክት 1:1",
			"አንደኛ. ዮሐንስ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (amh)", () => {
		assert.equal(p.parse("የዮ​ሐ​ንስ መእ​ል​ክት 2 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("የዮሐንስ መእልክት 2 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ዮሐ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ዮሐ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 የዮሐንስ መልእክት 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ዮሐንስ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. የዮሐንስ መልእክት 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ዮሐንስ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ኛ የዮሐንስ መልእክት 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ኛ ዮሐንስ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ኛ. የዮሐንስ መልእክት 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ኛ. ዮሐንስ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ሁለተኛ የዮሐንስ መልእክት 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ሁለተኛ ዮሐንስ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ሁለተኛ. የዮሐንስ መልእክት 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ሁለተኛ. ዮሐንስ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (amh)", () => {
		const samples = [
			"የዮ​ሐ​ንስ መእ​ል​ክት 2 1:1",
			"የዮሐንስ መእልክት 2 1:1",
			"2ዮሐ. 1:1",
			"2ዮሐ 1:1",
			"2 የዮሐንስ መልእክት 1:1",
			"2 ዮሐንስ 1:1",
			"2. የዮሐንስ መልእክት 1:1",
			"2. ዮሐንስ 1:1",
			"2ኛ የዮሐንስ መልእክት 1:1",
			"2ኛ ዮሐንስ 1:1",
			"2ኛ. የዮሐንስ መልእክት 1:1",
			"2ኛ. ዮሐንስ 1:1",
			"ሁለተኛ የዮሐንስ መልእክት 1:1",
			"ሁለተኛ ዮሐንስ 1:1",
			"ሁለተኛ. የዮሐንስ መልእክት 1:1",
			"ሁለተኛ. ዮሐንስ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (amh)", () => {
		assert.equal(p.parse("የዮ​ሐ​ንስ መል​እ​ክት 3 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ኛ የዮሐንስ መልእክት 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 የዮሐንስ መልእክት 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("የዮሐንስ መልእክት 3 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ዮሐንስ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ዮሐ. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ዮሐ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (amh)", () => {
		const samples = [
			"የዮ​ሐ​ንስ መል​እ​ክት 3 1:1",
			"3ኛ የዮሐንስ መልእክት 1:1",
			"3 የዮሐንስ መልእክት 1:1",
			"የዮሐንስ መልእክት 3 1:1",
			"3 ዮሐንስ 1:1",
			"3ዮሐ. 1:1",
			"3ዮሐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (amh)", () => {
		assert.equal(p.parse("የዮ​ሐ​ንስ ወን​ጌል 1:1").osis(), "John.1.1");
		assert.equal(p.parse("የዮሐንስ ወንጌል 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ዮሐንስ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ዮሐ. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ዮሐ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (amh)", () => {
		const samples = [
			"የዮ​ሐ​ንስ ወን​ጌል 1:1",
			"የዮሐንስ ወንጌል 1:1",
			"ዮሐንስ 1:1",
			"ዮሐ. 1:1",
			"ዮሐ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (amh)", () => {
		assert.equal(p.parse("የሐ​ዋ​ር​ያት ሥራ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("የሐዋርያት ሥራ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ሐዋርያት ሥራ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ሐ.ሥ. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("የሐዋ. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ሐሥ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (amh)", () => {
		const samples = [
			"የሐ​ዋ​ር​ያት ሥራ 1:1",
			"የሐዋርያት ሥራ 1:1",
			"ሐዋርያት ሥራ 1:1",
			"ሐ.ሥ. 1:1",
			"የሐዋ. 1:1",
			"ሐሥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (amh)", () => {
		assert.equal(p.parse("ወደ ሮሜ ሰዎች 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ወደ ሮም ሰዎች 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ሮሜ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ሮም 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (amh)", () => {
		const samples = [
			"ወደ ሮሜ ሰዎች 1:1",
			"ወደ ሮም ሰዎች 1:1",
			"ሮሜ 1:1",
			"ሮም 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (amh)", () => {
		assert.equal(p.parse("ወደ ቆሮ​ን​ቶስ ሰዎች 1 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ወደ ቆሮንቶስ ሰዎች 1 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ቆሮ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ቆሮ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ወደ ቆሮንቶስ ሰዎች 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ቆሮንቶስ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ወደ ቆሮንቶስ ሰዎች 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ቆሮንቶስ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ኛ ወደ ቆሮንቶስ ሰዎች 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ኛ ቆሮንቶስ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ኛ. ወደ ቆሮንቶስ ሰዎች 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ኛ. ቆሮንቶስ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("አንደኛ ወደ ቆሮንቶስ ሰዎች 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("አንደኛ ቆሮንቶስ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("አንደኛ. ወደ ቆሮንቶስ ሰዎች 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("አንደኛ. ቆሮንቶስ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (amh)", () => {
		const samples = [
			"ወደ ቆሮ​ን​ቶስ ሰዎች 1 1:1",
			"ወደ ቆሮንቶስ ሰዎች 1 1:1",
			"1ቆሮ. 1:1",
			"1ቆሮ 1:1",
			"1 ወደ ቆሮንቶስ ሰዎች 1:1",
			"1 ቆሮንቶስ 1:1",
			"1. ወደ ቆሮንቶስ ሰዎች 1:1",
			"1. ቆሮንቶስ 1:1",
			"1ኛ ወደ ቆሮንቶስ ሰዎች 1:1",
			"1ኛ ቆሮንቶስ 1:1",
			"1ኛ. ወደ ቆሮንቶስ ሰዎች 1:1",
			"1ኛ. ቆሮንቶስ 1:1",
			"አንደኛ ወደ ቆሮንቶስ ሰዎች 1:1",
			"አንደኛ ቆሮንቶስ 1:1",
			"አንደኛ. ወደ ቆሮንቶስ ሰዎች 1:1",
			"አንደኛ. ቆሮንቶስ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (amh)", () => {
		assert.equal(p.parse("ወደ ቆሮ​ን​ቶስ ሰዎች 2 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ወደ ቆሮንቶስ ሰዎች 2 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ቆሮ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ቆሮ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ወደ ቆሮንቶስ ሰዎች 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ቆሮንቶስ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ወደ ቆሮንቶስ ሰዎች 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ቆሮንቶስ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ኛ ወደ ቆሮንቶስ ሰዎች 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ኛ ቆሮንቶስ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ኛ. ወደ ቆሮንቶስ ሰዎች 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ኛ. ቆሮንቶስ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ሁለተኛ ወደ ቆሮንቶስ ሰዎች 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ሁለተኛ ቆሮንቶስ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ሁለተኛ. ወደ ቆሮንቶስ ሰዎች 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ሁለተኛ. ቆሮንቶስ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (amh)", () => {
		const samples = [
			"ወደ ቆሮ​ን​ቶስ ሰዎች 2 1:1",
			"ወደ ቆሮንቶስ ሰዎች 2 1:1",
			"2ቆሮ. 1:1",
			"2ቆሮ 1:1",
			"2 ወደ ቆሮንቶስ ሰዎች 1:1",
			"2 ቆሮንቶስ 1:1",
			"2. ወደ ቆሮንቶስ ሰዎች 1:1",
			"2. ቆሮንቶስ 1:1",
			"2ኛ ወደ ቆሮንቶስ ሰዎች 1:1",
			"2ኛ ቆሮንቶስ 1:1",
			"2ኛ. ወደ ቆሮንቶስ ሰዎች 1:1",
			"2ኛ. ቆሮንቶስ 1:1",
			"ሁለተኛ ወደ ቆሮንቶስ ሰዎች 1:1",
			"ሁለተኛ ቆሮንቶስ 1:1",
			"ሁለተኛ. ወደ ቆሮንቶስ ሰዎች 1:1",
			"ሁለተኛ. ቆሮንቶስ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (amh)", () => {
		assert.equal(p.parse("ወደ ቈላ​ስ​ይስ ሰዎች 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ወደ ቆላስይስ ሰዎች 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ወደ ቈላስይስ ሰዎች 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ቈላስይስ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ቈላ​. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ቆላ. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ቈላ. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ቈላ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (amh)", () => {
		const samples = [
			"ወደ ቈላ​ስ​ይስ ሰዎች 1:1",
			"ወደ ቆላስይስ ሰዎች 1:1",
			"ወደ ቈላስይስ ሰዎች 1:1",
			"ቈላስይስ 1:1",
			"ቈላ​. 1:1",
			"ቆላ. 1:1",
			"ቈላ. 1:1",
			"ቈላ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (amh)", () => {
		assert.equal(p.parse("ወደ ገላ​ትያ ሰዎች 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ወደ ገላትያ ሰዎች 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ገላትያ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ገላ. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ገላ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (amh)", () => {
		const samples = [
			"ወደ ገላ​ትያ ሰዎች 1:1",
			"ወደ ገላትያ ሰዎች 1:1",
			"ገላትያ 1:1",
			"ገላ. 1:1",
			"ገላ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (amh)", () => {
		assert.equal(p.parse("ወደ ኤፌ​ሶን ሰዎች 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ወደ ኤፌሶን ሰዎች 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ኤፌሶን 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ኤፌ. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ኤፌ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (amh)", () => {
		const samples = [
			"ወደ ኤፌ​ሶን ሰዎች 1:1",
			"ወደ ኤፌሶን ሰዎች 1:1",
			"ኤፌሶን 1:1",
			"ኤፌ. 1:1",
			"ኤፌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (amh)", () => {
		assert.equal(p.parse("ወደ ፊል​ጵ​ስ​ዩስ ሰዎች 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ወደ ፊልጵስዩስ ሰዎች 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ፊልጵስዩስ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ፊልጵ. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ፊል. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ፊል 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (amh)", () => {
		const samples = [
			"ወደ ፊል​ጵ​ስ​ዩስ ሰዎች 1:1",
			"ወደ ፊልጵስዩስ ሰዎች 1:1",
			"ፊልጵስዩስ 1:1",
			"ፊልጵ. 1:1",
			"ፊል. 1:1",
			"ፊል 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (amh)", () => {
		assert.equal(p.parse("ወደ ተሰ​ሎ​ንቄ ሰዎች 1 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ወደ ተሰሎንቄ ሰዎች 1 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ተሰ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ተሰ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ወደ ተሰሎንቄ ሰዎች 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ተሰሎንቄ ሰዎች 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ተሰሎንቄ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ወደ ተሰሎንቄ ሰዎች 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ተሰሎንቄ ሰዎች 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ተሰሎንቄ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ኛ ወደ ተሰሎንቄ ሰዎች 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ኛ ተሰሎንቄ ሰዎች 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ኛ ተሰሎንቄ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ኛ. ወደ ተሰሎንቄ ሰዎች 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ኛ. ተሰሎንቄ ሰዎች 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ኛ. ተሰሎንቄ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("አንደኛ ወደ ተሰሎንቄ ሰዎች 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("አንደኛ ተሰሎንቄ ሰዎች 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("አንደኛ ተሰሎንቄ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("አንደኛ. ወደ ተሰሎንቄ ሰዎች 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("አንደኛ. ተሰሎንቄ ሰዎች 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("አንደኛ. ተሰሎንቄ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (amh)", () => {
		const samples = [
			"ወደ ተሰ​ሎ​ንቄ ሰዎች 1 1:1",
			"ወደ ተሰሎንቄ ሰዎች 1 1:1",
			"1ተሰ. 1:1",
			"1ተሰ 1:1",
			"1 ወደ ተሰሎንቄ ሰዎች 1:1",
			"1 ተሰሎንቄ ሰዎች 1:1",
			"1 ተሰሎንቄ 1:1",
			"1. ወደ ተሰሎንቄ ሰዎች 1:1",
			"1. ተሰሎንቄ ሰዎች 1:1",
			"1. ተሰሎንቄ 1:1",
			"1ኛ ወደ ተሰሎንቄ ሰዎች 1:1",
			"1ኛ ተሰሎንቄ ሰዎች 1:1",
			"1ኛ ተሰሎንቄ 1:1",
			"1ኛ. ወደ ተሰሎንቄ ሰዎች 1:1",
			"1ኛ. ተሰሎንቄ ሰዎች 1:1",
			"1ኛ. ተሰሎንቄ 1:1",
			"አንደኛ ወደ ተሰሎንቄ ሰዎች 1:1",
			"አንደኛ ተሰሎንቄ ሰዎች 1:1",
			"አንደኛ ተሰሎንቄ 1:1",
			"አንደኛ. ወደ ተሰሎንቄ ሰዎች 1:1",
			"አንደኛ. ተሰሎንቄ ሰዎች 1:1",
			"አንደኛ. ተሰሎንቄ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (amh)", () => {
		assert.equal(p.parse("ወደ ተሰ​ሎ​ንቄ ሰዎች 2 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ወደ ተሰሎንቄ ሰዎች 2 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ተሰ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ተሰ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ወደ ተሰሎንቄ ሰዎች 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ተሰሎንቄ ሰዎች 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ተሰሎንቄ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ወደ ተሰሎንቄ ሰዎች 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ተሰሎንቄ ሰዎች 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ተሰሎንቄ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ኛ ወደ ተሰሎንቄ ሰዎች 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ኛ ተሰሎንቄ ሰዎች 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ኛ ተሰሎንቄ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ኛ. ወደ ተሰሎንቄ ሰዎች 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ኛ. ተሰሎንቄ ሰዎች 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ኛ. ተሰሎንቄ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ሁለተኛ ወደ ተሰሎንቄ ሰዎች 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ሁለተኛ ተሰሎንቄ ሰዎች 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ሁለተኛ ተሰሎንቄ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ሁለተኛ. ወደ ተሰሎንቄ ሰዎች 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ሁለተኛ. ተሰሎንቄ ሰዎች 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ሁለተኛ. ተሰሎንቄ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (amh)", () => {
		const samples = [
			"ወደ ተሰ​ሎ​ንቄ ሰዎች 2 1:1",
			"ወደ ተሰሎንቄ ሰዎች 2 1:1",
			"2ተሰ. 1:1",
			"2ተሰ 1:1",
			"2 ወደ ተሰሎንቄ ሰዎች 1:1",
			"2 ተሰሎንቄ ሰዎች 1:1",
			"2 ተሰሎንቄ 1:1",
			"2. ወደ ተሰሎንቄ ሰዎች 1:1",
			"2. ተሰሎንቄ ሰዎች 1:1",
			"2. ተሰሎንቄ 1:1",
			"2ኛ ወደ ተሰሎንቄ ሰዎች 1:1",
			"2ኛ ተሰሎንቄ ሰዎች 1:1",
			"2ኛ ተሰሎንቄ 1:1",
			"2ኛ. ወደ ተሰሎንቄ ሰዎች 1:1",
			"2ኛ. ተሰሎንቄ ሰዎች 1:1",
			"2ኛ. ተሰሎንቄ 1:1",
			"ሁለተኛ ወደ ተሰሎንቄ ሰዎች 1:1",
			"ሁለተኛ ተሰሎንቄ ሰዎች 1:1",
			"ሁለተኛ ተሰሎንቄ 1:1",
			"ሁለተኛ. ወደ ተሰሎንቄ ሰዎች 1:1",
			"ሁለተኛ. ተሰሎንቄ ሰዎች 1:1",
			"ሁለተኛ. ተሰሎንቄ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (amh)", () => {
		assert.equal(p.parse("ወደ ጢሞ​ቴ​ዎስ 1 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ወደ ጢሞቴዎስ 1 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ጢሞ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ጢሞ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ወደ ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ወደ ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ኛ ወደ ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ኛ ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ኛ. ወደ ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ኛ. ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("አንደኛ ወደ ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("አንደኛ ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("አንደኛ. ወደ ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("አንደኛ. ጢሞቴዎስ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (amh)", () => {
		const samples = [
			"ወደ ጢሞ​ቴ​ዎስ 1 1:1",
			"ወደ ጢሞቴዎስ 1 1:1",
			"1ጢሞ. 1:1",
			"1ጢሞ 1:1",
			"1 ወደ ጢሞቴዎስ 1:1",
			"1 ጢሞቴዎስ 1:1",
			"1. ወደ ጢሞቴዎስ 1:1",
			"1. ጢሞቴዎስ 1:1",
			"1ኛ ወደ ጢሞቴዎስ 1:1",
			"1ኛ ጢሞቴዎስ 1:1",
			"1ኛ. ወደ ጢሞቴዎስ 1:1",
			"1ኛ. ጢሞቴዎስ 1:1",
			"አንደኛ ወደ ጢሞቴዎስ 1:1",
			"አንደኛ ጢሞቴዎስ 1:1",
			"አንደኛ. ወደ ጢሞቴዎስ 1:1",
			"አንደኛ. ጢሞቴዎስ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (amh)", () => {
		assert.equal(p.parse("ወደ ጢሞ​ቴ​ዎስ 2 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ወደ ጢሞቴዎስ 2 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ጢሞ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ጢሞ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ወደ ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ወደ ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ኛ ወደ ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ኛ ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ኛ. ወደ ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ኛ. ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ሁለተኛ ወደ ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ሁለተኛ ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ሁለተኛ. ወደ ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ሁለተኛ. ጢሞቴዎስ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (amh)", () => {
		const samples = [
			"ወደ ጢሞ​ቴ​ዎስ 2 1:1",
			"ወደ ጢሞቴዎስ 2 1:1",
			"2ጢሞ. 1:1",
			"2ጢሞ 1:1",
			"2 ወደ ጢሞቴዎስ 1:1",
			"2 ጢሞቴዎስ 1:1",
			"2. ወደ ጢሞቴዎስ 1:1",
			"2. ጢሞቴዎስ 1:1",
			"2ኛ ወደ ጢሞቴዎስ 1:1",
			"2ኛ ጢሞቴዎስ 1:1",
			"2ኛ. ወደ ጢሞቴዎስ 1:1",
			"2ኛ. ጢሞቴዎስ 1:1",
			"ሁለተኛ ወደ ጢሞቴዎስ 1:1",
			"ሁለተኛ ጢሞቴዎስ 1:1",
			"ሁለተኛ. ወደ ጢሞቴዎስ 1:1",
			"ሁለተኛ. ጢሞቴዎስ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (amh)", () => {
		assert.equal(p.parse("ወደ ቲቶ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ቲቶ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (amh)", () => {
		const samples = [
			"ወደ ቲቶ 1:1",
			"ቲቶ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (amh)", () => {
		assert.equal(p.parse("ወደ ፊል​ሞና 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ወደ ፊልሞና 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ፊልሞ. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ፊልሞና 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ፊሞ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (amh)", () => {
		const samples = [
			"ወደ ፊል​ሞና 1:1",
			"ወደ ፊልሞና 1:1",
			"ፊልሞ. 1:1",
			"ፊልሞና 1:1",
			"ፊሞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (amh)", () => {
		assert.equal(p.parse("ወደ ዕብራውያን የተላከ መልእክት 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ወደ ዕብ​ራ​ው​ያን 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ወደ ዕብራውያን 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ዕብራውያን 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ዕብ. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ዕብ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (amh)", () => {
		const samples = [
			"ወደ ዕብራውያን የተላከ መልእክት 1:1",
			"ወደ ዕብ​ራ​ው​ያን 1:1",
			"ወደ ዕብራውያን 1:1",
			"ዕብራውያን 1:1",
			"ዕብ. 1:1",
			"ዕብ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (amh)", () => {
		assert.equal(p.parse("የያ​ዕ​ቆብ መል​እ​ክት 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("የያዕቆብ መልእክት 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ያዕቆብ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ያዕ. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ያዕ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (amh)", () => {
		const samples = [
			"የያ​ዕ​ቆብ መል​እ​ክት 1:1",
			"የያዕቆብ መልእክት 1:1",
			"ያዕቆብ 1:1",
			"ያዕ. 1:1",
			"ያዕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (amh)", () => {
		assert.equal(p.parse("የጴ​ጥ​ሮስ መል​እ​ክት 2 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("የጴጥሮስ መልእክት 2 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ጴ​ጥ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ጴጥ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ጴጥ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 የጴጥሮስ መልእክት 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ጴጥሮስ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. የጴጥሮስ መልእክት 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ጴጥሮስ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ኛ የጴጥሮስ መልእክት 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ኛ ጴጥሮስ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ኛ. የጴጥሮስ መልእክት 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ኛ. ጴጥሮስ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ሁለተኛ የጴጥሮስ መልእክት 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ሁለተኛ ጴጥሮስ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ሁለተኛ. የጴጥሮስ መልእክት 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ሁለተኛ. ጴጥሮስ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (amh)", () => {
		const samples = [
			"የጴ​ጥ​ሮስ መል​እ​ክት 2 1:1",
			"የጴጥሮስ መልእክት 2 1:1",
			"2ጴ​ጥ. 1:1",
			"2ጴጥ. 1:1",
			"2ጴጥ 1:1",
			"2 የጴጥሮስ መልእክት 1:1",
			"2 ጴጥሮስ 1:1",
			"2. የጴጥሮስ መልእክት 1:1",
			"2. ጴጥሮስ 1:1",
			"2ኛ የጴጥሮስ መልእክት 1:1",
			"2ኛ ጴጥሮስ 1:1",
			"2ኛ. የጴጥሮስ መልእክት 1:1",
			"2ኛ. ጴጥሮስ 1:1",
			"ሁለተኛ የጴጥሮስ መልእክት 1:1",
			"ሁለተኛ ጴጥሮስ 1:1",
			"ሁለተኛ. የጴጥሮስ መልእክት 1:1",
			"ሁለተኛ. ጴጥሮስ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (amh)", () => {
		assert.equal(p.parse("1 የጴጥሮስ መልእክት 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ጴጥሮስ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. የጴጥሮስ መልእክት 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ጴጥሮስ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ኛ የጴጥሮስ መልእክት 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ኛ ጴጥሮስ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ኛ. የጴጥሮስ መልእክት 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ኛ. ጴጥሮስ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("አንደኛ የጴጥሮስ መልእክት 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("አንደኛ ጴጥሮስ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("አንደኛ. የጴጥሮስ መልእክት 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("አንደኛ. ጴጥሮስ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("የጴ​ጥ​ሮስ መል​እ​ክት 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("የጴጥሮስ መልእክት 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ጴ​ጥ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ጴጥ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ጴጥ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (amh)", () => {
		const samples = [
			"1 የጴጥሮስ መልእክት 1:1",
			"1 ጴጥሮስ 1:1",
			"1. የጴጥሮስ መልእክት 1:1",
			"1. ጴጥሮስ 1:1",
			"1ኛ የጴጥሮስ መልእክት 1:1",
			"1ኛ ጴጥሮስ 1:1",
			"1ኛ. የጴጥሮስ መልእክት 1:1",
			"1ኛ. ጴጥሮስ 1:1",
			"አንደኛ የጴጥሮስ መልእክት 1:1",
			"አንደኛ ጴጥሮስ 1:1",
			"አንደኛ. የጴጥሮስ መልእክት 1:1",
			"አንደኛ. ጴጥሮስ 1:1",
			"የጴ​ጥ​ሮስ መል​እ​ክት 1:1",
			"የጴጥሮስ መልእክት 1:1",
			"1ጴ​ጥ. 1:1",
			"1ጴጥ. 1:1",
			"1ጴጥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (amh)", () => {
		assert.equal(p.parse("የይ​ሁዳ መል​እ​ክት 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("የይሁዳ መልእክት 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ይሁዳ. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ይሁዳ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ይሁ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (amh)", () => {
		const samples = [
			"የይ​ሁዳ መል​እ​ክት 1:1",
			"የይሁዳ መልእክት 1:1",
			"ይሁዳ. 1:1",
			"ይሁዳ 1:1",
			"ይሁ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ ጦቢት 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("መጽሐፈ ጦቢት 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("ጦቢ. 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (amh)", () => {
		const samples = [
			"መጽ​ሐፈ ጦቢት 1:1",
			"መጽሐፈ ጦቢት 1:1",
			"ጦቢ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ ዮዲት 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("መጽሐፈ ዮዲት 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("ዮዲ. 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (amh)", () => {
		const samples = [
			"መጽ​ሐፈ ዮዲት 1:1",
			"መጽሐፈ ዮዲት 1:1",
			"ዮዲ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ ባሮክ 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("መጽሐፈ ባሮክ 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("ባሮክ 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (amh)", () => {
		const samples = [
			"መጽ​ሐፈ ባሮክ 1:1",
			"መጽሐፈ ባሮክ 1:1",
			"ባሮክ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (amh)", () => {
		assert.equal(p.parse("1 መጽሐፈ መቃብያን 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. መጽሐፈ መቃብያን 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1ኛ መጽሐፈ መቃብያን 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1ኛ. መጽሐፈ መቃብያን 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("አንደኛ መጽሐፈ መቃብያን 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("አንደኛ. መጽሐፈ መቃብያን 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1መቃ. 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (amh)", () => {
		const samples = [
			"1 መጽሐፈ መቃብያን 1:1",
			"1. መጽሐፈ መቃብያን 1:1",
			"1ኛ መጽሐፈ መቃብያን 1:1",
			"1ኛ. መጽሐፈ መቃብያን 1:1",
			"አንደኛ መጽሐፈ መቃብያን 1:1",
			"አንደኛ. መጽሐፈ መቃብያን 1:1",
			"1መቃ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (amh)", () => {
		assert.equal(p.parse("2 መጽሐፈ መቃብያን 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. መጽሐፈ መቃብያን 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2ኛ መጽሐፈ መቃብያን 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2ኛ. መጽሐፈ መቃብያን 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("ሁለተኛ መጽሐፈ መቃብያን 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("ሁለተኛ. መጽሐፈ መቃብያን 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2መቃ. 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (amh)", () => {
		const samples = [
			"2 መጽሐፈ መቃብያን 1:1",
			"2. መጽሐፈ መቃብያን 1:1",
			"2ኛ መጽሐፈ መቃብያን 1:1",
			"2ኛ. መጽሐፈ መቃብያን 1:1",
			"ሁለተኛ መጽሐፈ መቃብያን 1:1",
			"ሁለተኛ. መጽሐፈ መቃብያን 1:1",
			"2መቃ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (amh)", () => {
		assert.equal(p.parse("ዳንኤል 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ዳን. 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ዳን 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (amh)", () => {
		const samples = [
			"ዳንኤል 1:1",
			"ዳን. 1:1",
			"ዳን 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (amh)", () => {
		assert.equal(p.parse("አስቴር 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("አስ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (amh)", () => {
		const samples = [
			"አስቴር 1:1",
			"አስ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (amh)", () => {
		assert.equal(p.parse("መጽ​ሐፈ አስ​ቴር 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (amh)", () => {
		const samples = [
			"መጽ​ሐፈ አስ​ቴር 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth,GkEsth (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth,GkEsth (amh)", () => {
		assert.equal(p.parse("መጽሐፈ አስቴር 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("አስ. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth,GkEsth (amh)", () => {
		const samples = [
			"መጽሐፈ አስቴር 1:1",
			"አስ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (amh)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("የዮ​ሐ​ንስ መል​እ​ክት 1 - የዮ​ሐ​ንስ መል​እ​ክት 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("የዮ​ሐ​ንስ መል​እ​ክት 1 – የዮ​ሐ​ንስ መል​እ​ክት 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("የዮ​ሐ​ንስ መል​እ​ክት 1 — የዮ​ሐ​ንስ መል​እ​ክት 3").osis(), "1John.1-3John.1");
	});
});
describe("Custom tests (amh)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should read local chapter and verse lists", () => {
		assert.equal(p.parse("የዮሐንስ ወንጌል 3፥16፣ 18፤ 4፥1").osis(), "John.3.16,John.3.18,John.4.1");
	});
});
