import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/suz.js";

describe("Localized book Gen (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (suz)", () => {
		assert.equal(p.parse("उत्पत्ती 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (suz)", () => {
		const samples = [
			"उत्पत्ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (suz)", () => {
		assert.equal(p.parse("प्रस्‍थान 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (suz)", () => {
		const samples = [
			"प्रस्‍थान 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (suz)", () => {
		assert.equal(p.parse("लेवी 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (suz)", () => {
		const samples = [
			"लेवी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (suz)", () => {
		assert.equal(p.parse("गन्‍ती 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (suz)", () => {
		const samples = [
			"गन्‍ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (suz)", () => {
		assert.equal(p.parse("बिलाप 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (suz)", () => {
		const samples = [
			"बिलाप 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (suz)", () => {
		assert.equal(p.parse("प्रकाश 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (suz)", () => {
		const samples = [
			"प्रकाश 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (suz)", () => {
		assert.equal(p.parse("ब्‍यवस्‍था 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (suz)", () => {
		const samples = [
			"ब्‍यवस्‍था 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (suz)", () => {
		assert.equal(p.parse("यहोसु 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (suz)", () => {
		const samples = [
			"यहोसु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (suz)", () => {
		assert.equal(p.parse("न्‍यायाधीस 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (suz)", () => {
		const samples = [
			"न्‍यायाधीस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (suz)", () => {
		assert.equal(p.parse("रूथ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (suz)", () => {
		const samples = [
			"रूथ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (suz)", () => {
		assert.equal(p.parse("यसैया 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (suz)", () => {
		const samples = [
			"यसैया 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (suz)", () => {
		assert.equal(p.parse("१ सामुएल 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("१. सामुएल 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("१सामुएल 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (suz)", () => {
		const samples = [
			"१ सामुएल 1:1",
			"१. सामुएल 1:1",
			"१सामुएल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (suz)", () => {
		assert.equal(p.parse("२ सामुएल 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("२. सामुएल 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("२सामुएल 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (suz)", () => {
		const samples = [
			"२ सामुएल 1:1",
			"२. सामुएल 1:1",
			"२सामुएल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (suz)", () => {
		assert.equal(p.parse("१ राजा 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("१. राजा 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("१राजा 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (suz)", () => {
		const samples = [
			"१ राजा 1:1",
			"१. राजा 1:1",
			"१राजा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (suz)", () => {
		assert.equal(p.parse("२ राजा 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("२. राजा 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("२राजा 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (suz)", () => {
		const samples = [
			"२ राजा 1:1",
			"२. राजा 1:1",
			"२राजा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (suz)", () => {
		assert.equal(p.parse("१ इतिहास 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("१. इतिहास 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("१इतिहास 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (suz)", () => {
		const samples = [
			"१ इतिहास 1:1",
			"१. इतिहास 1:1",
			"१इतिहास 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (suz)", () => {
		assert.equal(p.parse("२ इतिहास 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("२. इतिहास 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("२इतिहास 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (suz)", () => {
		const samples = [
			"२ इतिहास 1:1",
			"२. इतिहास 1:1",
			"२इतिहास 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (suz)", () => {
		assert.equal(p.parse("एज्रा 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (suz)", () => {
		const samples = [
			"एज्रा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (suz)", () => {
		assert.equal(p.parse("नेहेम्‍याह 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (suz)", () => {
		const samples = [
			"नेहेम्‍याह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (suz)", () => {
		assert.equal(p.parse("एस्‍तर 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (suz)", () => {
		const samples = [
			"एस्‍तर 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (suz)", () => {
		assert.equal(p.parse("अय्‍युब 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (suz)", () => {
		const samples = [
			"अय्‍युब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (suz)", () => {
		assert.equal(p.parse("भजन संग्रह 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (suz)", () => {
		const samples = [
			"भजन संग्रह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (suz)", () => {
		assert.equal(p.parse("हितोपदेस 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (suz)", () => {
		const samples = [
			"हितोपदेस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (suz)", () => {
		assert.equal(p.parse("उपदेसक 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (suz)", () => {
		const samples = [
			"उपदेसक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (suz)", () => {
		assert.equal(p.parse("ठेयब कुम्सो 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (suz)", () => {
		const samples = [
			"ठेयब कुम्सो 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (suz)", () => {
		assert.equal(p.parse("येरमीया 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (suz)", () => {
		const samples = [
			"येरमीया 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (suz)", () => {
		assert.equal(p.parse("इजीकीएल 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (suz)", () => {
		const samples = [
			"इजीकीएल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (suz)", () => {
		assert.equal(p.parse("दानीएल 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (suz)", () => {
		const samples = [
			"दानीएल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (suz)", () => {
		assert.equal(p.parse("होसे 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (suz)", () => {
		const samples = [
			"होसे 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (suz)", () => {
		assert.equal(p.parse("योएल 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (suz)", () => {
		const samples = [
			"योएल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (suz)", () => {
		assert.equal(p.parse("आमोस 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (suz)", () => {
		const samples = [
			"आमोस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (suz)", () => {
		assert.equal(p.parse("ओबदिया 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (suz)", () => {
		const samples = [
			"ओबदिया 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (suz)", () => {
		assert.equal(p.parse("योना 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (suz)", () => {
		const samples = [
			"योना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (suz)", () => {
		assert.equal(p.parse("मीका 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (suz)", () => {
		const samples = [
			"मीका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (suz)", () => {
		assert.equal(p.parse("नहुम 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (suz)", () => {
		const samples = [
			"नहुम 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (suz)", () => {
		assert.equal(p.parse("हबकुक 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (suz)", () => {
		const samples = [
			"हबकुक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (suz)", () => {
		assert.equal(p.parse("सेफन्‍याह 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (suz)", () => {
		const samples = [
			"सेफन्‍याह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (suz)", () => {
		assert.equal(p.parse("हाग्‍गै 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (suz)", () => {
		const samples = [
			"हाग्‍गै 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (suz)", () => {
		assert.equal(p.parse("जकरिया 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (suz)", () => {
		const samples = [
			"जकरिया 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (suz)", () => {
		assert.equal(p.parse("मलाकी 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (suz)", () => {
		const samples = [
			"मलाकी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (suz)", () => {
		assert.equal(p.parse("मत्ती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (suz)", () => {
		const samples = [
			"मत्ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (suz)", () => {
		assert.equal(p.parse("मर्कूस 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (suz)", () => {
		const samples = [
			"मर्कूस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (suz)", () => {
		assert.equal(p.parse("लूका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (suz)", () => {
		const samples = [
			"लूका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (suz)", () => {
		assert.equal(p.parse("१यूहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१ यूहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. यूहन्‍ना 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (suz)", () => {
		const samples = [
			"१यूहन्‍ना 1:1",
			"१ यूहन्‍ना 1:1",
			"१. यूहन्‍ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (suz)", () => {
		assert.equal(p.parse("२यूहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२ यूहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. यूहन्‍ना 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (suz)", () => {
		const samples = [
			"२यूहन्‍ना 1:1",
			"२ यूहन्‍ना 1:1",
			"२. यूहन्‍ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (suz)", () => {
		assert.equal(p.parse("३ यूहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३यूहन्‍ना 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (suz)", () => {
		const samples = [
			"३ यूहन्‍ना 1:1",
			"३यूहन्‍ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (suz)", () => {
		assert.equal(p.parse("यूहन्‍ना 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (suz)", () => {
		const samples = [
			"यूहन्‍ना 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (suz)", () => {
		assert.equal(p.parse("प्रेरित 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (suz)", () => {
		const samples = [
			"प्रेरित 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (suz)", () => {
		assert.equal(p.parse("रोमी 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (suz)", () => {
		const samples = [
			"रोमी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (suz)", () => {
		assert.equal(p.parse("१ कोरिन्‍थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१. कोरिन्‍थी 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("१कोरिन्‍थी 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (suz)", () => {
		const samples = [
			"१ कोरिन्‍थी 1:1",
			"१. कोरिन्‍थी 1:1",
			"१कोरिन्‍थी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (suz)", () => {
		assert.equal(p.parse("२ कोरिन्‍थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२. कोरिन्‍थी 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("२कोरिन्‍थी 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (suz)", () => {
		const samples = [
			"२ कोरिन्‍थी 1:1",
			"२. कोरिन्‍थी 1:1",
			"२कोरिन्‍थी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (suz)", () => {
		assert.equal(p.parse("कलस्‍सी 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (suz)", () => {
		const samples = [
			"कलस्‍सी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (suz)", () => {
		assert.equal(p.parse("गलाती 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (suz)", () => {
		const samples = [
			"गलाती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (suz)", () => {
		assert.equal(p.parse("एफिसी 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (suz)", () => {
		const samples = [
			"एफिसी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (suz)", () => {
		assert.equal(p.parse("फिलिप्‍पी 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (suz)", () => {
		const samples = [
			"फिलिप्‍पी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (suz)", () => {
		assert.equal(p.parse("१ थिस्‍सलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. थिस्‍सलोनिकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१थिस्‍सलोनिकी 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (suz)", () => {
		const samples = [
			"१ थिस्‍सलोनिकी 1:1",
			"१. थिस्‍सलोनिकी 1:1",
			"१थिस्‍सलोनिकी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (suz)", () => {
		assert.equal(p.parse("२ थिस्‍सलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. थिस्‍सलोनिकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२थिस्‍सलोनिकी 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (suz)", () => {
		const samples = [
			"२ थिस्‍सलोनिकी 1:1",
			"२. थिस्‍सलोनिकी 1:1",
			"२थिस्‍सलोनिकी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (suz)", () => {
		assert.equal(p.parse("१ तिमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. तिमोथी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१तिमोथी 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (suz)", () => {
		const samples = [
			"१ तिमोथी 1:1",
			"१. तिमोथी 1:1",
			"१तिमोथी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (suz)", () => {
		assert.equal(p.parse("२ तिमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. तिमोथी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२तिमोथी 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (suz)", () => {
		const samples = [
			"२ तिमोथी 1:1",
			"२. तिमोथी 1:1",
			"२तिमोथी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (suz)", () => {
		assert.equal(p.parse("तीतस 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (suz)", () => {
		const samples = [
			"तीतस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (suz)", () => {
		assert.equal(p.parse("फिलेमोन 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (suz)", () => {
		const samples = [
			"फिलेमोन 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (suz)", () => {
		assert.equal(p.parse("हिब्रू 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (suz)", () => {
		const samples = [
			"हिब्रू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (suz)", () => {
		assert.equal(p.parse("याकूब 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (suz)", () => {
		const samples = [
			"याकूब 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (suz)", () => {
		assert.equal(p.parse("१ पत्रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पत्रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१पत्रुस 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (suz)", () => {
		const samples = [
			"१ पत्रुस 1:1",
			"१. पत्रुस 1:1",
			"१पत्रुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (suz)", () => {
		assert.equal(p.parse("२ पत्रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पत्रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२पत्रुस 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (suz)", () => {
		const samples = [
			"२ पत्रुस 1:1",
			"२. पत्रुस 1:1",
			"२पत्रुस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (suz)", () => {
		assert.equal(p.parse("यहूदा 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (suz)", () => {
		const samples = [
			"यहूदा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (suz)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (suz)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१यूहन्‍ना - ३ यूहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१यूहन्‍ना – ३ यूहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१यूहन्‍ना — ३ यूहन्‍ना").osis(), "1John.1-3John.1");
	});
});
