import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/sgw.js";

describe("Localized book Gen (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (sgw)", () => {
		assert.equal(p.parse("ፍጥ. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (sgw)", () => {
		const samples = [
			"ፍጥ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (sgw)", () => {
		assert.equal(p.parse("ዘፃት 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (sgw)", () => {
		const samples = [
			"ዘፃት 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (sgw)", () => {
		assert.equal(p.parse("ሌዊ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (sgw)", () => {
		const samples = [
			"ሌዊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (sgw)", () => {
		assert.equal(p.parse("ዝር 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (sgw)", () => {
		const samples = [
			"ዝር 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (sgw)", () => {
		assert.equal(p.parse("ኤርብ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (sgw)", () => {
		const samples = [
			"ኤርብ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (sgw)", () => {
		assert.equal(p.parse("ራዕይ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (sgw)", () => {
		const samples = [
			"ራዕይ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (sgw)", () => {
		assert.equal(p.parse("ዘዳ. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (sgw)", () => {
		const samples = [
			"ዘዳ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (sgw)", () => {
		assert.equal(p.parse("ኢያሱ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (sgw)", () => {
		const samples = [
			"ኢያሱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (sgw)", () => {
		assert.equal(p.parse("መሳ. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (sgw)", () => {
		const samples = [
			"መሳ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (sgw)", () => {
		assert.equal(p.parse("ሩት 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (sgw)", () => {
		const samples = [
			"ሩት 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (sgw)", () => {
		assert.equal(p.parse("ኢሳ 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (sgw)", () => {
		const samples = [
			"ኢሳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (sgw)", () => {
		assert.equal(p.parse("1ነ ሳሙ. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ነ. ሳሙ. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (sgw)", () => {
		const samples = [
			"1ነ ሳሙ. 1:1",
			"1ነ. ሳሙ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (sgw)", () => {
		assert.equal(p.parse("2ነ ሳሙ. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ነ. ሳሙ. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (sgw)", () => {
		const samples = [
			"2ነ ሳሙ. 1:1",
			"2ነ. ሳሙ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (sgw)", () => {
		assert.equal(p.parse("1ነ ነገ. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ነ. ነገ. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (sgw)", () => {
		const samples = [
			"1ነ ነገ. 1:1",
			"1ነ. ነገ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (sgw)", () => {
		assert.equal(p.parse("2ነ ነገ. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ነ. ነገ. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (sgw)", () => {
		const samples = [
			"2ነ ነገ. 1:1",
			"2ነ. ነገ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (sgw)", () => {
		assert.equal(p.parse("1ነ ዜና 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ነ. ዜና 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (sgw)", () => {
		const samples = [
			"1ነ ዜና 1:1",
			"1ነ. ዜና 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (sgw)", () => {
		assert.equal(p.parse("2ነ ዜና 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ነ. ዜና 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (sgw)", () => {
		const samples = [
			"2ነ ዜና 1:1",
			"2ነ. ዜና 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (sgw)", () => {
		assert.equal(p.parse("እዝራ 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (sgw)", () => {
		const samples = [
			"እዝራ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (sgw)", () => {
		assert.equal(p.parse("ነኽ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (sgw)", () => {
		const samples = [
			"ነኽ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (sgw)", () => {
		assert.equal(p.parse("አስ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (sgw)", () => {
		const samples = [
			"አስ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (sgw)", () => {
		assert.equal(p.parse("ኢዮብ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (sgw)", () => {
		const samples = [
			"ኢዮብ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (sgw)", () => {
		assert.equal(p.parse("ዝምራ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (sgw)", () => {
		const samples = [
			"ዝምራ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (sgw)", () => {
		assert.equal(p.parse("ወማ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (sgw)", () => {
		const samples = [
			"ወማ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (sgw)", () => {
		assert.equal(p.parse("ሰባ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (sgw)", () => {
		const samples = [
			"ሰባ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (sgw)", () => {
		assert.equal(p.parse("መጣፍ ተዝምራ ዝም 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (sgw)", () => {
		const samples = [
			"መጣፍ ተዝምራ ዝም 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (sgw)", () => {
		assert.equal(p.parse("ኤር 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (sgw)", () => {
		const samples = [
			"ኤር 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (sgw)", () => {
		assert.equal(p.parse("ኽዝ 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (sgw)", () => {
		const samples = [
			"ኽዝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (sgw)", () => {
		assert.equal(p.parse("ዳን 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (sgw)", () => {
		const samples = [
			"ዳን 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (sgw)", () => {
		assert.equal(p.parse("ኾሴ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (sgw)", () => {
		const samples = [
			"ኾሴ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (sgw)", () => {
		assert.equal(p.parse("ኢዩ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (sgw)", () => {
		const samples = [
			"ኢዩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (sgw)", () => {
		assert.equal(p.parse("አሞፅ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (sgw)", () => {
		const samples = [
			"አሞፅ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (sgw)", () => {
		assert.equal(p.parse("አብ 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (sgw)", () => {
		const samples = [
			"አብ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (sgw)", () => {
		assert.equal(p.parse("ዮናስ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (sgw)", () => {
		const samples = [
			"ዮናስ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (sgw)", () => {
		assert.equal(p.parse("ሚክ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (sgw)", () => {
		const samples = [
			"ሚክ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (sgw)", () => {
		assert.equal(p.parse("ናኾም 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (sgw)", () => {
		const samples = [
			"ናኾም 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (sgw)", () => {
		assert.equal(p.parse("እን 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (sgw)", () => {
		const samples = [
			"እን 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (sgw)", () => {
		assert.equal(p.parse("ሶፎ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (sgw)", () => {
		const samples = [
			"ሶፎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (sgw)", () => {
		assert.equal(p.parse("ኻጌ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (sgw)", () => {
		const samples = [
			"ኻጌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (sgw)", () => {
		assert.equal(p.parse("ዘካ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (sgw)", () => {
		const samples = [
			"ዘካ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (sgw)", () => {
		assert.equal(p.parse("ሚል 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (sgw)", () => {
		const samples = [
			"ሚል 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (sgw)", () => {
		assert.equal(p.parse("ማቴ. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (sgw)", () => {
		const samples = [
			"ማቴ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (sgw)", () => {
		assert.equal(p.parse("ማር. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (sgw)", () => {
		const samples = [
			"ማር. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (sgw)", () => {
		assert.equal(p.parse("ሉቃ. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (sgw)", () => {
		const samples = [
			"ሉቃ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (sgw)", () => {
		assert.equal(p.parse("1ነ ዮኻ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ነ. ዮኻ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (sgw)", () => {
		const samples = [
			"1ነ ዮኻ 1:1",
			"1ነ. ዮኻ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (sgw)", () => {
		assert.equal(p.parse("2ነ ዮኻ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ነ. ዮኻ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (sgw)", () => {
		const samples = [
			"2ነ ዮኻ 1:1",
			"2ነ. ዮኻ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (sgw)", () => {
		assert.equal(p.parse("3ነ ዮኻ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ነ. ዮኻ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (sgw)", () => {
		const samples = [
			"3ነ ዮኻ 1:1",
			"3ነ. ዮኻ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (sgw)", () => {
		assert.equal(p.parse("ዮኻ. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (sgw)", () => {
		const samples = [
			"ዮኻ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (sgw)", () => {
		assert.equal(p.parse("ና. ሜና. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (sgw)", () => {
		const samples = [
			"ና. ሜና. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (sgw)", () => {
		assert.equal(p.parse("ሮሜ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (sgw)", () => {
		const samples = [
			"ሮሜ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (sgw)", () => {
		assert.equal(p.parse("1ነ ቆሮ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ነ. ቆሮ. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (sgw)", () => {
		const samples = [
			"1ነ ቆሮ. 1:1",
			"1ነ. ቆሮ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (sgw)", () => {
		assert.equal(p.parse("2ነ ቆሮ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ነ. ቆሮ. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (sgw)", () => {
		const samples = [
			"2ነ ቆሮ. 1:1",
			"2ነ. ቆሮ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (sgw)", () => {
		assert.equal(p.parse("ቆላ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (sgw)", () => {
		const samples = [
			"ቆላ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (sgw)", () => {
		assert.equal(p.parse("ገላ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (sgw)", () => {
		const samples = [
			"ገላ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (sgw)", () => {
		assert.equal(p.parse("ኤፌ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (sgw)", () => {
		const samples = [
			"ኤፌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (sgw)", () => {
		assert.equal(p.parse("ፊል 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (sgw)", () => {
		const samples = [
			"ፊል 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (sgw)", () => {
		assert.equal(p.parse("1ነ ተሰ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ነ. ተሰ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (sgw)", () => {
		const samples = [
			"1ነ ተሰ 1:1",
			"1ነ. ተሰ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (sgw)", () => {
		assert.equal(p.parse("2ነ ተሰ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ነ. ተሰ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (sgw)", () => {
		const samples = [
			"2ነ ተሰ 1:1",
			"2ነ. ተሰ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (sgw)", () => {
		assert.equal(p.parse("1ነ ጢሞ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ነ. ጢሞ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (sgw)", () => {
		const samples = [
			"1ነ ጢሞ 1:1",
			"1ነ. ጢሞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (sgw)", () => {
		assert.equal(p.parse("2ነ ጢሞ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ነ. ጢሞ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (sgw)", () => {
		const samples = [
			"2ነ ጢሞ 1:1",
			"2ነ. ጢሞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (sgw)", () => {
		assert.equal(p.parse("ቲቶ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (sgw)", () => {
		const samples = [
			"ቲቶ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (sgw)", () => {
		assert.equal(p.parse("ፊልሞና 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (sgw)", () => {
		const samples = [
			"ፊልሞና 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (sgw)", () => {
		assert.equal(p.parse("እብ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (sgw)", () => {
		const samples = [
			"እብ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (sgw)", () => {
		assert.equal(p.parse("ያእ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (sgw)", () => {
		const samples = [
			"ያእ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (sgw)", () => {
		assert.equal(p.parse("1ነ ጴጥ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ነ. ጴጥ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (sgw)", () => {
		const samples = [
			"1ነ ጴጥ 1:1",
			"1ነ. ጴጥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (sgw)", () => {
		assert.equal(p.parse("2ነ ጴጥ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ነ. ጴጥ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (sgw)", () => {
		const samples = [
			"2ነ ጴጥ 1:1",
			"2ነ. ጴጥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (sgw)", () => {
		assert.equal(p.parse("ይኹዳ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (sgw)", () => {
		const samples = [
			"ይኹዳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (sgw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (sgw)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1ነ ዮኻ - 3ነ ዮኻ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1ነ ዮኻ – 3ነ ዮኻ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1ነ ዮኻ — 3ነ ዮኻ").osis(), "1John.1-3John.1");
	});
});
