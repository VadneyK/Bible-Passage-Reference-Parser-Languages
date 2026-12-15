import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mdy.js";

describe("Localized book Gen (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (mdy)", () => {
		assert.equal(p.parse("ማዢንቲ ማፃኣፔ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ማዢ. ማፃ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (mdy)", () => {
		const samples = [
			"ማዢንቲ ማፃኣፔ 1:1",
			"ማዢ. ማፃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (mdy)", () => {
		assert.equal(p.parse("ኬሲ ማፃኣፔ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ኬሲ. ማፃ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (mdy)", () => {
		const samples = [
			"ኬሲ ማፃኣፔ 1:1",
			"ኬሲ. ማፃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (mdy)", () => {
		assert.equal(p.parse("ሌዊ ዓሶ ማፃኣፖ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ሌዊ. ዓኬ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (mdy)", () => {
		const samples = [
			"ሌዊ ዓሶ ማፃኣፖ 1:1",
			"ሌዊ. ዓኬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (mdy)", () => {
		assert.equal(p.parse("ፓይዲ ማፃኣፔ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ፓይ. ማፃ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (mdy)", () => {
		const samples = [
			"ፓይዲ ማፃኣፔ 1:1",
			"ፓይ. ማፃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (mdy)", () => {
		assert.equal(p.parse("ዔርሚያሴ ቃዮ ማፃኣፖ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ዔቃ. ማ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (mdy)", () => {
		const samples = [
			"ዔርሚያሴ ቃዮ ማፃኣፖ 1:1",
			"ዔቃ. ማ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mdy)", () => {
		assert.equal(p.parse("ዮሓኒሴም ፆኦሲ ፔጋሲ ዻዌ ባኮ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ዮሃኒሴም ፆኦሲ ዻዌ ባኮ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ዮሃ. ፆፔዻ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ዮሓ. ፆፔዻ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mdy)", () => {
		const samples = [
			"ዮሓኒሴም ፆኦሲ ፔጋሲ ዻዌ ባኮ 1:1",
			"ዮሃኒሴም ፆኦሲ ዻዌ ባኮ 1:1",
			"ዮሃ. ፆፔዻ 1:1",
			"ዮሓ. ፆፔዻ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (mdy)", () => {
		assert.equal(p.parse("ላሚንቴ ዎጎ ማፃኣፖ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ላሚ. ዎማ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (mdy)", () => {
		const samples = [
			"ላሚንቴ ዎጎ ማፃኣፖ 1:1",
			"ላሚ. ዎማ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (mdy)", () => {
		assert.equal(p.parse("ዒያሱ ማፃኣፖ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ዒያ. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (mdy)", () => {
		const samples = [
			"ዒያሱ ማፃኣፖ 1:1",
			"ዒያ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (mdy)", () => {
		assert.equal(p.parse("ሱኡጎ ማፃኣፖ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ሱኡጎ. ማፃ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (mdy)", () => {
		const samples = [
			"ሱኡጎ ማፃኣፖ 1:1",
			"ሱኡጎ. ማፃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (mdy)", () => {
		assert.equal(p.parse("ሩኡቴ ማፃኣፖ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ሩኡቴ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (mdy)", () => {
		const samples = [
			"ሩኡቴ ማፃኣፖ 1:1",
			"ሩኡቴ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (mdy)", () => {
		assert.equal(p.parse("ዒሲያሴ ማፃኣፖ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ዒሲ. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (mdy)", () => {
		const samples = [
			"ዒሲያሴ ማፃኣፖ 1:1",
			"ዒሲ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (mdy)", () => {
		assert.equal(p.parse("1 ሳሙዔኤሌ ማፃኣፖ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ሳሙዔኤሌ ማፃኣፖ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ሳሙ. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (mdy)", () => {
		const samples = [
			"1 ሳሙዔኤሌ ማፃኣፖ 1:1",
			"1. ሳሙዔኤሌ ማፃኣፖ 1:1",
			"1ሳሙ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (mdy)", () => {
		assert.equal(p.parse("2 ሳሙዔኤሌ ማፃኣፖ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ሳሙዔኤሌ ማፃኣፖ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ሳሙ. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (mdy)", () => {
		const samples = [
			"2 ሳሙዔኤሌ ማፃኣፖ 1:1",
			"2. ሳሙዔኤሌ ማፃኣፖ 1:1",
			"2ሳሙ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (mdy)", () => {
		assert.equal(p.parse("1 ካኣቶ ማፃኣፖ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ካኣቶ ማፃኣፖ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ካኣቶ. ማ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (mdy)", () => {
		const samples = [
			"1 ካኣቶ ማፃኣፖ 1:1",
			"1. ካኣቶ ማፃኣፖ 1:1",
			"1ካኣቶ. ማ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (mdy)", () => {
		assert.equal(p.parse("2 ካኣቶ ማፃኣፖ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ካኣቶ ማፃኣፖ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ካኣቶ. ማ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (mdy)", () => {
		const samples = [
			"2 ካኣቶ ማፃኣፖ 1:1",
			"2. ካኣቶ ማፃኣፖ 1:1",
			"2ካኣቶ. ማ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (mdy)", () => {
		assert.equal(p.parse("1 ፆኦሲ ዓሶ ሃይሶ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ፆኦሲ ዓሶ ሃይሶ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ፆኦሲ. ዓሃኬ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (mdy)", () => {
		const samples = [
			"1 ፆኦሲ ዓሶ ሃይሶ 1:1",
			"1. ፆኦሲ ዓሶ ሃይሶ 1:1",
			"1ፆኦሲ. ዓሃኬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (mdy)", () => {
		assert.equal(p.parse("2 ፆኦሲ ዓሶ ሃይሶ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ፆኦሲ ዓሶ ሃይሶ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ፆኦሲ. ዓሃኬ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (mdy)", () => {
		const samples = [
			"2 ፆኦሲ ዓሶ ሃይሶ 1:1",
			"2. ፆኦሲ ዓሶ ሃይሶ 1:1",
			"2ፆኦሲ. ዓሃኬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (mdy)", () => {
		assert.equal(p.parse("ዒዝራ ማፃኣፖ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ዒዝ. 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (mdy)", () => {
		const samples = [
			"ዒዝራ ማፃኣፖ 1:1",
			"ዒዝ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (mdy)", () => {
		assert.equal(p.parse("ኔሄሚያ ማፃኣፖ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ኔሄ. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (mdy)", () => {
		const samples = [
			"ኔሄሚያ ማፃኣፖ 1:1",
			"ኔሄ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (mdy)", () => {
		assert.equal(p.parse("ዓስቲሮ ማፃኣፖ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ዓስቲ. 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (mdy)", () => {
		const samples = [
			"ዓስቲሮ ማፃኣፖ 1:1",
			"ዓስቲ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (mdy)", () => {
		assert.equal(p.parse("ዒዮቤ ማፃኣፖ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ዒዮ. 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (mdy)", () => {
		const samples = [
			"ዒዮቤ ማፃኣፖ 1:1",
			"ዒዮ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (mdy)", () => {
		assert.equal(p.parse("ዓይኑሞ ማፃኣፖ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ዓይኑ. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (mdy)", () => {
		const samples = [
			"ዓይኑሞ ማፃኣፖ 1:1",
			"ዓይኑ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (mdy)", () => {
		assert.equal(p.parse("ኮኦኪንሢ ማፃኣፔ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ኮኦኪ. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (mdy)", () => {
		const samples = [
			"ኮኦኪንሢ ማፃኣፔ 1:1",
			"ኮኦኪ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (mdy)", () => {
		assert.equal(p.parse("ማክቢቤ ማፃኣፖ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ማክ. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (mdy)", () => {
		const samples = [
			"ማክቢቤ ማፃኣፖ 1:1",
			"ማክ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (mdy)", () => {
		assert.equal(p.parse("ቢያፓ ባሼ ዓይኑሞ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ቢባ. ዓይ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (mdy)", () => {
		const samples = [
			"ቢያፓ ባሼ ዓይኑሞ 1:1",
			"ቢባ. ዓይ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (mdy)", () => {
		assert.equal(p.parse("ዔርሚያሴ ማፃኣፖ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ዔር. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (mdy)", () => {
		const samples = [
			"ዔርሚያሴ ማፃኣፖ 1:1",
			"ዔር. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (mdy)", () => {
		assert.equal(p.parse("ሂዚቄኤሌ ማፃኣፖ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ሂዚ. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (mdy)", () => {
		const samples = [
			"ሂዚቄኤሌ ማፃኣፖ 1:1",
			"ሂዚ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (mdy)", () => {
		assert.equal(p.parse("ዳኣኔኤሌ ማፃኣፖ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ዳኣኔ. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (mdy)", () => {
		const samples = [
			"ዳኣኔኤሌ ማፃኣፖ 1:1",
			"ዳኣኔ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (mdy)", () => {
		assert.equal(p.parse("ሆሴዔ ማፃኣፖ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ሆሴ. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (mdy)", () => {
		const samples = [
			"ሆሴዔ ማፃኣፖ 1:1",
			"ሆሴ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (mdy)", () => {
		assert.equal(p.parse("ዒዩዔኤሌ ማፃኣፖ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ዒዩ. 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (mdy)", () => {
		const samples = [
			"ዒዩዔኤሌ ማፃኣፖ 1:1",
			"ዒዩ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (mdy)", () => {
		assert.equal(p.parse("ዓሞፄ ማፃኣፖ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ዓሞ. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (mdy)", () => {
		const samples = [
			"ዓሞፄ ማፃኣፖ 1:1",
			"ዓሞ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (mdy)", () => {
		assert.equal(p.parse("ዓብዲዮ ማፃኣፖ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ዓብዲ. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (mdy)", () => {
		const samples = [
			"ዓብዲዮ ማፃኣፖ 1:1",
			"ዓብዲ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (mdy)", () => {
		assert.equal(p.parse("ዮናኣሴ ማፃኣፖ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ዮና. 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (mdy)", () => {
		const samples = [
			"ዮናኣሴ ማፃኣፖ 1:1",
			"ዮና. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (mdy)", () => {
		assert.equal(p.parse("ሚኪያሴ ማፃኣፖ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ሚኪ. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (mdy)", () => {
		const samples = [
			"ሚኪያሴ ማፃኣፖ 1:1",
			"ሚኪ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (mdy)", () => {
		assert.equal(p.parse("ናሆኦሜ ማፃኣፖ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ናሆ. 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (mdy)", () => {
		const samples = [
			"ናሆኦሜ ማፃኣፖ 1:1",
			"ናሆ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (mdy)", () => {
		assert.equal(p.parse("ዒምባቆሜ ማፃኣፖ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ዒምባ. 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (mdy)", () => {
		const samples = [
			"ዒምባቆሜ ማፃኣፖ 1:1",
			"ዒምባ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (mdy)", () => {
		assert.equal(p.parse("ሶፖኒያሴ ማፃኣፖ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ሶፖ. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (mdy)", () => {
		const samples = [
			"ሶፖኒያሴ ማፃኣፖ 1:1",
			"ሶፖ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (mdy)", () => {
		assert.equal(p.parse("ሃኣጌ ማፃኣፖ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ሃኣጌ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (mdy)", () => {
		const samples = [
			"ሃኣጌ ማፃኣፖ 1:1",
			"ሃኣጌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (mdy)", () => {
		assert.equal(p.parse("ዛካሪያሴ ማፃኣፖ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ዛካ. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (mdy)", () => {
		const samples = [
			"ዛካሪያሴ ማፃኣፖ 1:1",
			"ዛካ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (mdy)", () => {
		assert.equal(p.parse("ሚልኪያሴ ማፃኣፖ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ሚል. 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (mdy)", () => {
		const samples = [
			"ሚልኪያሴ ማፃኣፖ 1:1",
			"ሚል. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mdy)", () => {
		assert.equal(p.parse("ማቲዎሴ ፃኣፔ ኮዦ ሃይሶ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ማቲዎሴ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ማቲ. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mdy)", () => {
		const samples = [
			"ማቲዎሴ ፃኣፔ ኮዦ ሃይሶ 1:1",
			"ማቲዎሴ 1:1",
			"ማቲ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mdy)", () => {
		assert.equal(p.parse("ማርቆሴ ፃኣፔ ኮዦ ሃይሶ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ማርቆሴ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ማር. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mdy)", () => {
		const samples = [
			"ማርቆሴ ፃኣፔ ኮዦ ሃይሶ 1:1",
			"ማርቆሴ 1:1",
			"ማር. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mdy)", () => {
		assert.equal(p.parse("ሉቃሴ ፃኣፔ ኮዦ ሃይሶ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ሉቃ. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ሉቃሴ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mdy)", () => {
		const samples = [
			"ሉቃሴ ፃኣፔ ኮዦ ሃይሶ 1:1",
			"ሉቃ. 1:1",
			"ሉቃሴ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mdy)", () => {
		assert.equal(p.parse("ዮሓኒሴ ኪኢቶ'' 1 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ዮሃ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ዮሓ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ዮሃኒሴ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ዮሃኒሴ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mdy)", () => {
		const samples = [
			"ዮሓኒሴ ኪኢቶ'' 1 1:1",
			"1ዮሃ. 1:1",
			"1ዮሓ. 1:1",
			"1 ዮሃኒሴ 1:1",
			"1. ዮሃኒሴ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mdy)", () => {
		assert.equal(p.parse("ዮሓኒሴ ኪኢቶ'' 2 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ዮሃ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ዮሓ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ዮሃኒሴ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ዮሃኒሴ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mdy)", () => {
		const samples = [
			"ዮሓኒሴ ኪኢቶ'' 2 1:1",
			"2ዮሃ. 1:1",
			"2ዮሓ. 1:1",
			"2 ዮሃኒሴ 1:1",
			"2. ዮሃኒሴ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mdy)", () => {
		assert.equal(p.parse("ዮሓኒሴ ኪኢቶ'' 3 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ዮሃኒሴ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ዮሃ. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ዮሓ. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mdy)", () => {
		const samples = [
			"ዮሓኒሴ ኪኢቶ'' 3 1:1",
			"3 ዮሃኒሴ 1:1",
			"3ዮሃ. 1:1",
			"3ዮሓ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mdy)", () => {
		assert.equal(p.parse("ዮሃኒሴ ፃኣፔ ኮዦ ሃይሶ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ዮሓኒሴ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ዮሃ. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ዮሓ. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mdy)", () => {
		const samples = [
			"ዮሃኒሴ ፃኣፔ ኮዦ ሃይሶ 1:1",
			"ዮሓኒሴ 1:1",
			"ዮሃ. 1:1",
			"ዮሓ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mdy)", () => {
		assert.equal(p.parse("ፆኦሲ ማዾ''ም ዳኪንቴዞንሢኮ ማዾ'' 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ዳኪንቴዞንሢ ማዾ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ዳኪ. ማዾ'' 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ዳኪ. ማዾ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mdy)", () => {
		const samples = [
			"ፆኦሲ ማዾ''ም ዳኪንቴዞንሢኮ ማዾ'' 1:1",
			"ዳኪንቴዞንሢ ማዾ 1:1",
			"ዳኪ. ማዾ'' 1:1",
			"ዳኪ. ማዾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mdy)", () => {
		assert.equal(p.parse("ሮሜ ዓጮ'' ዓሶም 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ሮሜ ዓሶም 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ሮሜ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mdy)", () => {
		const samples = [
			"ሮሜ ዓጮ'' ዓሶም 1:1",
			"ሮሜ ዓሶም 1:1",
			"ሮሜ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mdy)", () => {
		assert.equal(p.parse("ቆሮንቶሴ ዓሶም 1 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ቆሮ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ቆሮንቶሴ ዓሶም 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ቆሮንቶሴ ዓሶም 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mdy)", () => {
		const samples = [
			"ቆሮንቶሴ ዓሶም 1 1:1",
			"1ቆሮ. 1:1",
			"1 ቆሮንቶሴ ዓሶም 1:1",
			"1. ቆሮንቶሴ ዓሶም 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mdy)", () => {
		assert.equal(p.parse("ቆሮንቶሴ ዓሶም 2 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ቆሮ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ቆሮንቶሴ ዓሶም 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ቆሮንቶሴ ዓሶም 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mdy)", () => {
		const samples = [
			"ቆሮንቶሴ ዓሶም 2 1:1",
			"2ቆሮ. 1:1",
			"2 ቆሮንቶሴ ዓሶም 1:1",
			"2. ቆሮንቶሴ ዓሶም 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mdy)", () => {
		assert.equal(p.parse("ቆላሲያሴ ዓሶም 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ቆላ. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mdy)", () => {
		const samples = [
			"ቆላሲያሴ ዓሶም 1:1",
			"ቆላ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mdy)", () => {
		assert.equal(p.parse("ጋላቲያ ዓሶም 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ጋላ. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mdy)", () => {
		const samples = [
			"ጋላቲያ ዓሶም 1:1",
			"ጋላ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mdy)", () => {
		assert.equal(p.parse("ዔፕሶኔ ዓሶም 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ዔፕ. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mdy)", () => {
		const samples = [
			"ዔፕሶኔ ዓሶም 1:1",
			"ዔፕ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mdy)", () => {
		assert.equal(p.parse("ፒልጲሲዮሴ ዓሶም 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ፒልጲ. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mdy)", () => {
		const samples = [
			"ፒልጲሲዮሴ ዓሶም 1:1",
			"ፒልጲ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mdy)", () => {
		assert.equal(p.parse("ቴስሎንቄ ዓሶም 1 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ቴስ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ቴስሎንቄ ዓሶም 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ቴስሎንቄ ዓሶም 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mdy)", () => {
		const samples = [
			"ቴስሎንቄ ዓሶም 1 1:1",
			"1ቴስ. 1:1",
			"1 ቴስሎንቄ ዓሶም 1:1",
			"1. ቴስሎንቄ ዓሶም 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mdy)", () => {
		assert.equal(p.parse("ቴስሎንቄ ዓሶም 2 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ቴስ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ቴስሎንቄ ዓሶም 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ቴስሎንቄ ዓሶም 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mdy)", () => {
		const samples = [
			"ቴስሎንቄ ዓሶም 2 1:1",
			"2ቴስ. 1:1",
			"2 ቴስሎንቄ ዓሶም 1:1",
			"2. ቴስሎንቄ ዓሶም 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mdy)", () => {
		assert.equal(p.parse("ፂሞቴዎሴም 1 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ፂሞ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ፂሞቴዎሴም 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ፂሞቴዎሴም 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mdy)", () => {
		const samples = [
			"ፂሞቴዎሴም 1 1:1",
			"1ፂሞ. 1:1",
			"1 ፂሞቴዎሴም 1:1",
			"1. ፂሞቴዎሴም 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mdy)", () => {
		assert.equal(p.parse("ፂሞቴዎሴም 2 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ፂሞ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ፂሞቴዎሴም 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ፂሞቴዎሴም 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mdy)", () => {
		const samples = [
			"ፂሞቴዎሴም 2 1:1",
			"2ፂሞ. 1:1",
			"2 ፂሞቴዎሴም 1:1",
			"2. ፂሞቴዎሴም 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mdy)", () => {
		assert.equal(p.parse("ቲቶም 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ቲቶ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mdy)", () => {
		const samples = [
			"ቲቶም 1:1",
			"ቲቶ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mdy)", () => {
		assert.equal(p.parse("ፒልሞናም 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ፒልሞ. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mdy)", () => {
		const samples = [
			"ፒልሞናም 1:1",
			"ፒልሞ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mdy)", () => {
		assert.equal(p.parse("ዔብሬ ዓሶም ዳኪንቴ ኪኢታ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ዔብሬ ዓሶም 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ዔብ. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mdy)", () => {
		const samples = [
			"ዔብሬ ዓሶም ዳኪንቴ ኪኢታ 1:1",
			"ዔብሬ ዓሶም 1:1",
			"ዔብ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mdy)", () => {
		assert.equal(p.parse("ያይቆኦቤ ኪኢቶ'' 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ያይቆኦቤ ኪኢቶ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ያይ. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mdy)", () => {
		const samples = [
			"ያይቆኦቤ ኪኢቶ'' 1:1",
			"ያይቆኦቤ ኪኢቶ 1:1",
			"ያይ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mdy)", () => {
		assert.equal(p.parse("ጴፂሮሴ ኪኢቶ'' 1 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ጴፂ. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ጴፂሮሴ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ጴፂሮሴ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mdy)", () => {
		const samples = [
			"ጴፂሮሴ ኪኢቶ'' 1 1:1",
			"1ጴፂ. 1:1",
			"1 ጴፂሮሴ 1:1",
			"1. ጴፂሮሴ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mdy)", () => {
		assert.equal(p.parse("ጴፂሮሴ ኪኢቶ'' 2 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ጴፂ. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ጴፂሮሴ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ጴፂሮሴ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mdy)", () => {
		const samples = [
			"ጴፂሮሴ ኪኢቶ'' 2 1:1",
			"2ጴፂ. 1:1",
			"2 ጴፂሮሴ 1:1",
			"2. ጴፂሮሴ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mdy)", () => {
		assert.equal(p.parse("ዪሁዳ ዳኬ ኪኢቶ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ዪሁዳ ኪኢቶ'' 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ዪሁ. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mdy)", () => {
		const samples = [
			"ዪሁዳ ዳኬ ኪኢቶ 1:1",
			"ዪሁዳ ኪኢቶ'' 1:1",
			"ዪሁ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mdy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mdy)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ዮሓኒሴ ኪኢቶ'' 1 - ዮሓኒሴ ኪኢቶ'' 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ዮሓኒሴ ኪኢቶ'' 1 – ዮሓኒሴ ኪኢቶ'' 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ዮሓኒሴ ኪኢቶ'' 1 — ዮሓኒሴ ኪኢቶ'' 3").osis(), "1John.1-3John.1");
	});
});
