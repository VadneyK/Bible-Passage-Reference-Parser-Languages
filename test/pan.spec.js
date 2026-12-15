import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/pan.js";

describe("Localized book John (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (pan)", () => {
		assert.equal(p.parse("ਯੋਹਨ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ਯੂਹੰਨਾ ਦੀ ਇੰਜੀਲ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("yūhãnā dī ĩjīl 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ਯੂਹਾਂਨਾ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("yūhãnā 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ਯੂਹੰਨਾ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (pan)", () => {
		const samples = [
			"ਯੋਹਨ 1:1",
			"ਯੂਹੰਨਾ ਦੀ ਇੰਜੀਲ 1:1",
			"yūhãnā dī ĩjīl 1:1",
			"ਯੂਹਾਂਨਾ 1:1",
			"yūhãnā 1:1",
			"ਯੂਹੰਨਾ 1:1",
			"John 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gen (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (pan)", () => {
		assert.equal(p.parse("utpat 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ਉਤਪਤ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ਉਤ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (pan)", () => {
		const samples = [
			"utpat 1:1",
			"ਉਤਪਤ 1:1",
			"Gen 1:1",
			"ਉਤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (pan)", () => {
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("kūč 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ਕੂਚ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (pan)", () => {
		const samples = [
			"Exod 1:1",
			"kūč 1:1",
			"ਕੂਚ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (pan)", () => {
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (pan)", () => {
		const samples = [
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (pan)", () => {
		assert.equal(p.parse("levīāṃ dī potʰī 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ਲੇਵੀਆਂ ਦੀ ਪੋਥੀ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("levīāṃ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ਲੇਵੀਆਂ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (pan)", () => {
		const samples = [
			"levīāṃ dī potʰī 1:1",
			"ਲੇਵੀਆਂ ਦੀ ਪੋਥੀ 1:1",
			"levīāṃ 1:1",
			"ਲੇਵੀਆਂ 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (pan)", () => {
		assert.equal(p.parse("giṇtī 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ਗਿਣਤੀ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (pan)", () => {
		const samples = [
			"giṇtī 1:1",
			"ਗਿਣਤੀ 1:1",
			"Num 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (pan)", () => {
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (pan)", () => {
		const samples = [
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (pan)", () => {
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (pan)", () => {
		const samples = [
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (pan)", () => {
		assert.equal(p.parse("virlāp 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ਵਿਰਲਾਪ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ਯਿਰਮਿਯਾਹ ਦਾ ਵਿਰਲਾਪ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (pan)", () => {
		const samples = [
			"virlāp 1:1",
			"ਵਿਰਲਾਪ 1:1",
			"Lam 1:1",
			"ਯਿਰਮਿਯਾਹ ਦਾ ਵਿਰਲਾਪ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (pan)", () => {
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (pan)", () => {
		const samples = [
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (pan)", () => {
		assert.equal(p.parse("yūhãnā de prakāš dī potʰī 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ਯੂਹੰਨਾ ਦੇ ਪਰਕਾਸ਼ ਦੀ ਪੋਥੀ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("yūhãnā de prakāš 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ਪਰਕਾਸ਼ ਦੀ ਪੋਥੀ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ਪ੍ਰਕਾਸ਼ਨ ਦੀ ਪੁਸਤਕ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ਪ੍ਰਕਾਸ਼ ਪੱਤਰ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ਪਰਕਾਸ਼ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (pan)", () => {
		const samples = [
			"yūhãnā de prakāš dī potʰī 1:1",
			"ਯੂਹੰਨਾ ਦੇ ਪਰਕਾਸ਼ ਦੀ ਪੋਥੀ 1:1",
			"yūhãnā de prakāš 1:1",
			"ਪਰਕਾਸ਼ ਦੀ ਪੋਥੀ 1:1",
			"Rev 1:1",
			"ਪ੍ਰਕਾਸ਼ਨ ਦੀ ਪੁਸਤਕ 1:1",
			"ਪ੍ਰਕਾਸ਼ ਪੱਤਰ 1:1",
			"ਪਰਕਾਸ਼ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (pan)", () => {
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (pan)", () => {
		const samples = [
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (pan)", () => {
		assert.equal(p.parse("bivastʰā sār 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ਬਿਵਸਥਾ ਸਾਰ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ਬਿਵਸਥਾ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (pan)", () => {
		const samples = [
			"bivastʰā sār 1:1",
			"ਬਿਵਸਥਾ ਸਾਰ 1:1",
			"ਬਿਵਸਥਾ 1:1",
			"Deut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (pan)", () => {
		assert.equal(p.parse("yahošuā 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ਯਹੋਸ਼ੁਆ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ਯਹੋਸ਼ੁ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (pan)", () => {
		const samples = [
			"yahošuā 1:1",
			"ਯਹੋਸ਼ੁਆ 1:1",
			"Josh 1:1",
			"ਯਹੋਸ਼ੁ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (pan)", () => {
		assert.equal(p.parse("niāīāṃ dī potʰī 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ਨਿਆਂਈਆਂ ਦੀ ਪੋਥੀ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ਨਿਆਈਆਂ ਦੀ ਪੋਥੀ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("niāīāṃ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ਨਿਆਂਈ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ਨਿਆਂਈਆਂ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (pan)", () => {
		const samples = [
			"niāīāṃ dī potʰī 1:1",
			"ਨਿਆਂਈਆਂ ਦੀ ਪੋਥੀ 1:1",
			"ਨਿਆਈਆਂ ਦੀ ਪੋਥੀ 1:1",
			"niāīāṃ 1:1",
			"Judg 1:1",
			"ਨਿਆਂਈ 1:1",
			"ਨਿਆਂਈਆਂ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (pan)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("rūtʰ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ਰੂਥ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (pan)", () => {
		const samples = [
			"Ruth 1:1",
			"rūtʰ 1:1",
			"ਰੂਥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (pan)", () => {
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (pan)", () => {
		const samples = [
			"1Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (pan)", () => {
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (pan)", () => {
		const samples = [
			"2Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (pan)", () => {
		assert.equal(p.parse("yasāyāh 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ਯਾਸਾਯਾਹ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ਯਸਾਯਾਹ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ਯਸਾ 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (pan)", () => {
		const samples = [
			"yasāyāh 1:1",
			"ਯਾਸਾਯਾਹ 1:1",
			"ਯਸਾਯਾਹ 1:1",
			"Isa 1:1",
			"ਯਸਾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (pan)", () => {
		assert.equal(p.parse("samūel dī dūjī potʰī 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ਸਮੂਏਲ ਦੀ ਦੂਜੀ ਪੋਥੀ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 samūel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ਸਮੂਏਲ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("੨ ਸਮੂਏਲ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ਸਮੂ 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (pan)", () => {
		const samples = [
			"samūel dī dūjī potʰī 1:1",
			"ਸਮੂਏਲ ਦੀ ਦੂਜੀ ਪੋਥੀ 1:1",
			"2 samūel 1:1",
			"2 ਸਮੂਏਲ 1:1",
			"2Sam 1:1",
			"੨ ਸਮੂਏਲ 1:1",
			"2 ਸਮੂ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (pan)", () => {
		assert.equal(p.parse("samūel dī pahilī potʰī 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ਸਮੂਏਲ ਦੀ ਪਹਿਲੀ ਪੋਥੀ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 samūel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ਸਮੂਏਲ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("੧ ਸਮੂਏਲ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ਸਮੂ 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (pan)", () => {
		const samples = [
			"samūel dī pahilī potʰī 1:1",
			"ਸਮੂਏਲ ਦੀ ਪਹਿਲੀ ਪੋਥੀ 1:1",
			"1 samūel 1:1",
			"1 ਸਮੂਏਲ 1:1",
			"1Sam 1:1",
			"੧ ਸਮੂਏਲ 1:1",
			"1 ਸਮੂ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (pan)", () => {
		assert.equal(p.parse("rājiāṃ dī dūjī potʰī 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ਰਾਜਿਆਂ ਦੀ ਦੂਜੀ ਪੋਥੀ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 rājiāṃ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 ਰਾਜਿਆਂ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("੨ ਰਾਜਿਆਂ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 ਰਾਜਾ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (pan)", () => {
		const samples = [
			"rājiāṃ dī dūjī potʰī 1:1",
			"ਰਾਜਿਆਂ ਦੀ ਦੂਜੀ ਪੋਥੀ 1:1",
			"2 rājiāṃ 1:1",
			"2 ਰਾਜਿਆਂ 1:1",
			"2Kgs 1:1",
			"੨ ਰਾਜਿਆਂ 1:1",
			"2 ਰਾਜਾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (pan)", () => {
		assert.equal(p.parse("rājiāṃ dī pahilī potʰī 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ਰਾਜਿਆਂ ਦੀ ਪਹਿਲੀ ਪੋਥੀ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 rājiāṃ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 ਰਾਜਿਆਂ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("੧ ਰਾਜਿਆਂ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 ਰਾਜਾ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (pan)", () => {
		const samples = [
			"rājiāṃ dī pahilī potʰī 1:1",
			"ਰਾਜਿਆਂ ਦੀ ਪਹਿਲੀ ਪੋਥੀ 1:1",
			"1 rājiāṃ 1:1",
			"1 ਰਾਜਿਆਂ 1:1",
			"1Kgs 1:1",
			"੧ ਰਾਜਿਆਂ 1:1",
			"1 ਰਾਜਾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (pan)", () => {
		assert.equal(p.parse("itahās dī dūjī potʰī 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ਇਤਹਾਸ ਦੀ ਦੂਜੀ ਪੋਥੀ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 itahās 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 ਇਤਹਾਸ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("੨ ਇਤਿਹਾਸ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 ਇਤ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (pan)", () => {
		const samples = [
			"itahās dī dūjī potʰī 1:1",
			"ਇਤਹਾਸ ਦੀ ਦੂਜੀ ਪੋਥੀ 1:1",
			"2 itahās 1:1",
			"2 ਇਤਹਾਸ 1:1",
			"2Chr 1:1",
			"੨ ਇਤਿਹਾਸ 1:1",
			"2 ਇਤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (pan)", () => {
		assert.equal(p.parse("itahās dī pahilī potʰī 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ਇਤਹਾਸ ਦੀ ਪਹਿਲੀ ਪੋਥੀ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 itahās 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 ਇਤਹਾਸ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("੧ ਇਤਿਹਾਸ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 ਇਤ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (pan)", () => {
		const samples = [
			"itahās dī pahilī potʰī 1:1",
			"ਇਤਹਾਸ ਦੀ ਪਹਿਲੀ ਪੋਥੀ 1:1",
			"1 itahās 1:1",
			"1 ਇਤਹਾਸ 1:1",
			"1Chr 1:1",
			"੧ ਇਤਿਹਾਸ 1:1",
			"1 ਇਤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (pan)", () => {
		assert.equal(p.parse("ਅਜ਼ਰਾ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("azrā 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (pan)", () => {
		const samples = [
			"ਅਜ਼ਰਾ 1:1",
			"Ezra 1:1",
			"azrā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (pan)", () => {
		assert.equal(p.parse("nahamyāh 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ਨਹਮਯਾਹ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (pan)", () => {
		const samples = [
			"nahamyāh 1:1",
			"ਨਹਮਯਾਹ 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (pan)", () => {
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (pan)", () => {
		const samples = [
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (pan)", () => {
		assert.equal(p.parse("astar 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ਅਸਤਰ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (pan)", () => {
		const samples = [
			"astar 1:1",
			"Esth 1:1",
			"ਅਸਤਰ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (pan)", () => {
		assert.equal(p.parse("ayyūb 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ਅੱਯੂਬ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ਅਯੂਬ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (pan)", () => {
		const samples = [
			"ayyūb 1:1",
			"ਅੱਯੂਬ 1:1",
			"ਅਯੂਬ 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (pan)", () => {
		assert.equal(p.parse("zabūr 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ਜ਼ਬੂਰ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ਜਬੂਰ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (pan)", () => {
		const samples = [
			"zabūr 1:1",
			"ਜ਼ਬੂਰ 1:1",
			"ਜਬੂਰ 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (pan)", () => {
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (pan)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (pan)", () => {
		assert.equal(p.parse("kahāutāṃ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ਕਹਾਉਂਤਾ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ਕਹਾਉਤਾਂ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (pan)", () => {
		const samples = [
			"kahāutāṃ 1:1",
			"ਕਹਾਉਂਤਾ 1:1",
			"ਕਹਾਉਤਾਂ 1:1",
			"Prov 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (pan)", () => {
		assert.equal(p.parse("upadešak 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ਉਪਦੇਸ਼ਕ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ਉਪਦੇਸ਼ਕ ਦੀ ਪੋਥੀ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (pan)", () => {
		const samples = [
			"upadešak 1:1",
			"ਉਪਦੇਸ਼ਕ 1:1",
			"Eccl 1:1",
			"ਉਪਦੇਸ਼ਕ ਦੀ ਪੋਥੀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (pan)", () => {
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (pan)", () => {
		const samples = [
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (pan)", () => {
		assert.equal(p.parse("salemān dā gīt 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ਸਲੇਮਾਨ ਦਾ ਗੀਤ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ਸਰੇਸ਼ਟ ਗੀਤ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ਸੁਲੇਮਾਨ ਦਾ ਗੀਤ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (pan)", () => {
		const samples = [
			"salemān dā gīt 1:1",
			"ਸਲੇਮਾਨ ਦਾ ਗੀਤ 1:1",
			"Song 1:1",
			"ਸਰੇਸ਼ਟ ਗੀਤ 1:1",
			"ਸੁਲੇਮਾਨ ਦਾ ਗੀਤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (pan)", () => {
		assert.equal(p.parse("yirmiyāh 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ਯਿਰਮਿਯਾਹ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (pan)", () => {
		const samples = [
			"yirmiyāh 1:1",
			"ਯਿਰਮਿਯਾਹ 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (pan)", () => {
		assert.equal(p.parse("ਹਿਜ਼ਕੀਏਲ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("hizkīel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (pan)", () => {
		const samples = [
			"ਹਿਜ਼ਕੀਏਲ 1:1",
			"hizkīel 1:1",
			"Ezek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (pan)", () => {
		assert.equal(p.parse("dānīel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ਦਾਨੀਏਲ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (pan)", () => {
		const samples = [
			"dānīel 1:1",
			"ਦਾਨੀਏਲ 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (pan)", () => {
		assert.equal(p.parse("ਹੋਸ਼ੇਆ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("hošeā 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ਹੋਸ਼ੇ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (pan)", () => {
		const samples = [
			"ਹੋਸ਼ੇਆ 1:1",
			"hošeā 1:1",
			"Hos 1:1",
			"ਹੋਸ਼ੇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (pan)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("yoel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ਜੋਏਲ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ਯੋਏਲ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (pan)", () => {
		const samples = [
			"Joel 1:1",
			"yoel 1:1",
			"ਜੋਏਲ 1:1",
			"ਯੋਏਲ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (pan)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("āmos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ਆਮੋਸ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (pan)", () => {
		const samples = [
			"Amos 1:1",
			"āmos 1:1",
			"ਆਮੋਸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (pan)", () => {
		assert.equal(p.parse("obadyāh 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ਓਬਦਯਾਹ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (pan)", () => {
		const samples = [
			"obadyāh 1:1",
			"ਓਬਦਯਾਹ 1:1",
			"Obad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (pan)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("yūnāh 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ਯੂਨਾਹ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ਯੂਨਾ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ਯੋਨਾਹ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (pan)", () => {
		const samples = [
			"Jonah 1:1",
			"yūnāh 1:1",
			"ਯੂਨਾਹ 1:1",
			"ਯੂਨਾ 1:1",
			"ਯੋਨਾਹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (pan)", () => {
		assert.equal(p.parse("mīkāh 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ਮੀਕਾਹ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ਮੀਕਾ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (pan)", () => {
		const samples = [
			"mīkāh 1:1",
			"ਮੀਕਾਹ 1:1",
			"Mic 1:1",
			"ਮੀਕਾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (pan)", () => {
		assert.equal(p.parse("nahūm 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ਨਹੂਮ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (pan)", () => {
		const samples = [
			"nahūm 1:1",
			"ਨਹੂਮ 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (pan)", () => {
		assert.equal(p.parse("habakkūk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ਹਬਕੱੂਕ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ਹਬੱਕੂਕ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ਹਬਕੂਕ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (pan)", () => {
		const samples = [
			"habakkūk 1:1",
			"ਹਬਕੱੂਕ 1:1",
			"ਹਬੱਕੂਕ 1:1",
			"ਹਬਕੂਕ 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (pan)", () => {
		assert.equal(p.parse("safanyāh 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ਸਫ਼ਨਯਾਹ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (pan)", () => {
		const samples = [
			"safanyāh 1:1",
			"ਸਫ਼ਨਯਾਹ 1:1",
			"Zeph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (pan)", () => {
		assert.equal(p.parse("hajjaī 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ਹੱਜਈ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (pan)", () => {
		const samples = [
			"hajjaī 1:1",
			"ਹੱਜਈ 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (pan)", () => {
		assert.equal(p.parse("zakaryāh 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ਜ਼ਕਰਜਾਹ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ਜ਼ਕਰਯਾਹ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ਜਕਰਯਾਹ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ਜ਼ਕਰ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (pan)", () => {
		const samples = [
			"zakaryāh 1:1",
			"ਜ਼ਕਰਜਾਹ 1:1",
			"ਜ਼ਕਰਯਾਹ 1:1",
			"ਜਕਰਯਾਹ 1:1",
			"Zech 1:1",
			"ਜ਼ਕਰ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (pan)", () => {
		assert.equal(p.parse("malākī 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ਮਲਾਕੀ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (pan)", () => {
		const samples = [
			"malākī 1:1",
			"ਮਲਾਕੀ 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (pan)", () => {
		assert.equal(p.parse("mattī dī ĩjīl 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ਮੱਤੀ ਦੀ ਇੰਜੀਲ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("mattī 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ਮੱਤੀ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ਮੱਤੀਯਾਹ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (pan)", () => {
		const samples = [
			"mattī dī ĩjīl 1:1",
			"ਮੱਤੀ ਦੀ ਇੰਜੀਲ 1:1",
			"mattī 1:1",
			"Matt 1:1",
			"ਮੱਤੀ 1:1",
			"ਮੱਤੀਯਾਹ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (pan)", () => {
		assert.equal(p.parse("markus dī ĩjīl 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ਮਰਕੁਸ ਦੀ ਇੰਜੀਲ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ਮਰਕੁਸ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ਮਾਰਕਸ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (pan)", () => {
		const samples = [
			"markus dī ĩjīl 1:1",
			"ਮਰਕੁਸ ਦੀ ਇੰਜੀਲ 1:1",
			"markus 1:1",
			"ਮਰਕੁਸ 1:1",
			"Mark 1:1",
			"ਮਾਰਕਸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (pan)", () => {
		assert.equal(p.parse("ਲੂਕਾ ਦੀ ਇੰਜੀਲ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("lūkā dī ĩjīl 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("lūkā 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ਲੂਕਾ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ਲੂਕਸ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (pan)", () => {
		const samples = [
			"ਲੂਕਾ ਦੀ ਇੰਜੀਲ 1:1",
			"lūkā dī ĩjīl 1:1",
			"Luke 1:1",
			"lūkā 1:1",
			"ਲੂਕਾ 1:1",
			"ਲੂਕਸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (pan)", () => {
		assert.equal(p.parse("yūhãnā dī pahilī pattrī 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ਯੂਹੰਨਾ ਦੀ ਪਹਿਲੀ ਪੱਤ੍ਰੀ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 yūhãnā 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ਯੂਹੰਨਾ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("੧ ਯੂਹੰਨਾ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ਯੋਹਨ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (pan)", () => {
		const samples = [
			"yūhãnā dī pahilī pattrī 1:1",
			"ਯੂਹੰਨਾ ਦੀ ਪਹਿਲੀ ਪੱਤ੍ਰੀ 1:1",
			"1 yūhãnā 1:1",
			"1 ਯੂਹੰਨਾ 1:1",
			"1John 1:1",
			"੧ ਯੂਹੰਨਾ 1:1",
			"1 ਯੋਹਨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (pan)", () => {
		assert.equal(p.parse("yūhãnā dī dūjī pattrī 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ਯੂਹੰਨਾ ਦੀ ਦੂਜੀ ਪੱਤ੍ਰੀ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 yūhãnā 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ਯੂਹੰਨਾ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("੨ ਯੂਹੰਨਾ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ਯੋਹਨ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (pan)", () => {
		const samples = [
			"yūhãnā dī dūjī pattrī 1:1",
			"ਯੂਹੰਨਾ ਦੀ ਦੂਜੀ ਪੱਤ੍ਰੀ 1:1",
			"2 yūhãnā 1:1",
			"2 ਯੂਹੰਨਾ 1:1",
			"2John 1:1",
			"੨ ਯੂਹੰਨਾ 1:1",
			"2 ਯੋਹਨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (pan)", () => {
		assert.equal(p.parse("yūhãnā dī tījī pattrī 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("ਯੂਹੰਨਾ ਦੀ ਤੀਜੀ ਪੱਤ੍ਰੀ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 yūhãnā 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ਯੂਹੰਨਾ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("੩ ਯੂਹੰਨਾ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ਯੋਹਨ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (pan)", () => {
		const samples = [
			"yūhãnā dī tījī pattrī 1:1",
			"ਯੂਹੰਨਾ ਦੀ ਤੀਜੀ ਪੱਤ੍ਰੀ 1:1",
			"3 yūhãnā 1:1",
			"3 ਯੂਹੰਨਾ 1:1",
			"3John 1:1",
			"੩ ਯੂਹੰਨਾ 1:1",
			"3 ਯੋਹਨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (pan)", () => {
		assert.equal(p.parse("rasūlāṃ de kartabb 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ਰਸੂਲਾਂ ਦੇ ਕਰਤੱਬ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ਰਸੂਲਾਂ ਦੇ ਕੰਮ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ਰਸੂਲਾਂ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ਰਸੂਲ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (pan)", () => {
		const samples = [
			"rasūlāṃ de kartabb 1:1",
			"ਰਸੂਲਾਂ ਦੇ ਕਰਤੱਬ 1:1",
			"Acts 1:1",
			"ਰਸੂਲਾਂ ਦੇ ਕੰਮ 1:1",
			"ਰਸੂਲਾਂ 1:1",
			"ਰਸੂਲ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (pan)", () => {
		assert.equal(p.parse("romīāṃ nū̃ pattrī 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ਰੋਮੀਆਂ ਨੂੰ ਪੱਤ੍ਰੀ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ਰੋਮੀਆਂ ਨੂੰ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("romīāṃ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ਰੋਮੀਆਂ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ਰੋਮ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ਰੋਮਿਆਂ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (pan)", () => {
		const samples = [
			"romīāṃ nū̃ pattrī 1:1",
			"ਰੋਮੀਆਂ ਨੂੰ ਪੱਤ੍ਰੀ 1:1",
			"ਰੋਮੀਆਂ ਨੂੰ 1:1",
			"romīāṃ 1:1",
			"ਰੋਮੀਆਂ 1:1",
			"Rom 1:1",
			"ਰੋਮ 1:1",
			"ਰੋਮਿਆਂ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (pan)", () => {
		assert.equal(p.parse("kurĩtʰīāṃ nū̃ dūjī pattrī 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ਕੁਰਿੰਥੀਆਂ ਨੂੰ ਦੂਜੀ ਪੱਤ੍ਰੀ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ਕੁਰਿੰਥੀਆਂ ਨੂੰ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 kurĩtʰīāṃ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ਕੁਰਿੰਥੀਆਂ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("੨ ਕੁਰਿੰਥੀਆਂ ਨੂੰ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ਕੁਰਿੰਥੀ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ਕੁਰਿੰਥੁਸ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (pan)", () => {
		const samples = [
			"kurĩtʰīāṃ nū̃ dūjī pattrī 1:1",
			"ਕੁਰਿੰਥੀਆਂ ਨੂੰ ਦੂਜੀ ਪੱਤ੍ਰੀ 1:1",
			"2 ਕੁਰਿੰਥੀਆਂ ਨੂੰ 1:1",
			"2 kurĩtʰīāṃ 1:1",
			"2 ਕੁਰਿੰਥੀਆਂ 1:1",
			"2Cor 1:1",
			"੨ ਕੁਰਿੰਥੀਆਂ ਨੂੰ 1:1",
			"2 ਕੁਰਿੰਥੀ 1:1",
			"2 ਕੁਰਿੰਥੁਸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (pan)", () => {
		assert.equal(p.parse("kurĩtʰīāṃ nū̃ pahilī pattrī 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ਕੁਰਿੰਥੀਆਂ ਨੂੰ ਪਹਿਲੀ ਪੱਤ੍ਰੀ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ਕੁਰਿੰਥੀਆਂ ਨੂੰ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ਕੁਰਿੰਥੀਆਂ ਨੂੰ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 kurĩtʰīāṃ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ਕੁਰਿੰਥੀਆਂ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("੧ ਕੁਰਿੰਥੀਆਂ ਨੂੰ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ਕੁਰਿੰਥੀ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ਕੁਰਿੰਥੁਸ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (pan)", () => {
		const samples = [
			"kurĩtʰīāṃ nū̃ pahilī pattrī 1:1",
			"ਕੁਰਿੰਥੀਆਂ ਨੂੰ ਪਹਿਲੀ ਪੱਤ੍ਰੀ 1:1",
			"1 ਕੁਰਿੰਥੀਆਂ ਨੂੰ 1:1",
			"ਕੁਰਿੰਥੀਆਂ ਨੂੰ 1:1",
			"1 kurĩtʰīāṃ 1:1",
			"1 ਕੁਰਿੰਥੀਆਂ 1:1",
			"1Cor 1:1",
			"੧ ਕੁਰਿੰਥੀਆਂ ਨੂੰ 1:1",
			"1 ਕੁਰਿੰਥੀ 1:1",
			"1 ਕੁਰਿੰਥੁਸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (pan)", () => {
		assert.equal(p.parse("galātīāṃ nū̃ pattrī 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ਗਲਾਤੀਆਂ ਨੂੰ ਪੱਤ੍ਰੀ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ਗਲਾਤੀਆਂ ਨੂੰ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("galātīāṃ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ਗਲਾਤਿਯਾ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ਗਲਾਤੀਯਾ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ਗਲਾਤੀਆਂ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (pan)", () => {
		const samples = [
			"galātīāṃ nū̃ pattrī 1:1",
			"ਗਲਾਤੀਆਂ ਨੂੰ ਪੱਤ੍ਰੀ 1:1",
			"ਗਲਾਤੀਆਂ ਨੂੰ 1:1",
			"galātīāṃ 1:1",
			"Gal 1:1",
			"ਗਲਾਤਿਯਾ 1:1",
			"ਗਲਾਤੀਯਾ 1:1",
			"ਗਲਾਤੀਆਂ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (pan)", () => {
		assert.equal(p.parse("afasīāṃ nū̃ pattrī 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ਅਫ਼ਸੀਆਂ ਨੂੰ ਪੱਤ੍ਰੀ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ਅਫ਼ਸੀਆਂ ਨੂੰ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("afasīāṃ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ਅਫ਼ਸੀਆਂ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ਅਫ਼ਸੁਸ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (pan)", () => {
		const samples = [
			"afasīāṃ nū̃ pattrī 1:1",
			"ਅਫ਼ਸੀਆਂ ਨੂੰ ਪੱਤ੍ਰੀ 1:1",
			"ਅਫ਼ਸੀਆਂ ਨੂੰ 1:1",
			"afasīāṃ 1:1",
			"Eph 1:1",
			"ਅਫ਼ਸੀਆਂ 1:1",
			"ਅਫ਼ਸੁਸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (pan)", () => {
		assert.equal(p.parse("ਫ਼ਿਲਿੱਪੀਆਂ ਨੂੰ ਪੱਤ੍ਰੀ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("filippīāṃ nū̃ pattrī 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ਫ਼ਿਲਿੱਪੀਆਂ ਨੂੰ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("filippīāṃ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ਫਿਲਿੱਪੀਆਂ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ਫ਼ਿਲਿੱਪੈ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ਫਿਲਿਪੀਆਂ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ਫ਼ਿਲਿੱਪੀਆਂ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (pan)", () => {
		const samples = [
			"ਫ਼ਿਲਿੱਪੀਆਂ ਨੂੰ ਪੱਤ੍ਰੀ 1:1",
			"filippīāṃ nū̃ pattrī 1:1",
			"ਫ਼ਿਲਿੱਪੀਆਂ ਨੂੰ 1:1",
			"filippīāṃ 1:1",
			"Phil 1:1",
			"ਫਿਲਿੱਪੀਆਂ 1:1",
			"ਫ਼ਿਲਿੱਪੈ 1:1",
			"ਫਿਲਿਪੀਆਂ 1:1",
			"ਫ਼ਿਲਿੱਪੀਆਂ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (pan)", () => {
		assert.equal(p.parse("kulussīāṃ nū̃ pattrī 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ਕੁਲੁੱਸੀਆਂ ਨੂੰ ਪੱਤ੍ਰੀ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ਕੁਲੁੱਸੀਆਂ ਨੂੰ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("kulussīāṃ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ਕੁਲੁੱਸੀਆਂ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ਕੁਲੁੱਸੈ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (pan)", () => {
		const samples = [
			"kulussīāṃ nū̃ pattrī 1:1",
			"ਕੁਲੁੱਸੀਆਂ ਨੂੰ ਪੱਤ੍ਰੀ 1:1",
			"ਕੁਲੁੱਸੀਆਂ ਨੂੰ 1:1",
			"kulussīāṃ 1:1",
			"Col 1:1",
			"ਕੁਲੁੱਸੀਆਂ 1:1",
			"ਕੁਲੁੱਸੈ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (pan)", () => {
		assert.equal(p.parse("tʰassalunīkīāṃ nū̃ dūjī pattrī 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ਥੱਸਲੁਨੀਕੀਆਂ ਨੂੰ ਦੂਜੀ ਪੱਤ੍ਰੀ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ਥੱਸਲੁਨੀਕੀਆਂ ਨੂੰ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 tʰassalunīkīāṃ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("੨ ਥੱਸਲੁਨੀਕੀਆਂ ਨੂੰ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ਥੱਸਲੁ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ਥੱਸਲੁਨੀਕਾ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ਥੱਸਲੁਨੀਕੀਆਂ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (pan)", () => {
		const samples = [
			"tʰassalunīkīāṃ nū̃ dūjī pattrī 1:1",
			"ਥੱਸਲੁਨੀਕੀਆਂ ਨੂੰ ਦੂਜੀ ਪੱਤ੍ਰੀ 1:1",
			"2 ਥੱਸਲੁਨੀਕੀਆਂ ਨੂੰ 1:1",
			"2 tʰassalunīkīāṃ 1:1",
			"2Thess 1:1",
			"੨ ਥੱਸਲੁਨੀਕੀਆਂ ਨੂੰ 1:1",
			"2 ਥੱਸਲੁ 1:1",
			"2 ਥੱਸਲੁਨੀਕਾ 1:1",
			"2 ਥੱਸਲੁਨੀਕੀਆਂ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (pan)", () => {
		assert.equal(p.parse("tʰassalunīkīāṃ nū̃ pahilī pattrī 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ਥਸੱਲੁਨੀਕੀਆਂ ਨੂੰ ਪਹਿਲੀ ਪੱਤ੍ਰੀ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ਥੱਸਲੁਨੀਕੀਆਂ ਨੂੰ ਪਹਿਲੀ ਪੱਤ੍ਰੀ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ਥੱਸਲੁਨੀਕੀਆਂ ਨੂੰ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 tʰassalunīkīāṃ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("੧ ਥੱਸਲੁਨੀਕੀਆਂ ਨੂੰ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ਥੱਸਲੁ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ਥੱਸਲੁਨੀਕਾ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ਥੱਸਲੁਨੀਕੀਆਂ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (pan)", () => {
		const samples = [
			"tʰassalunīkīāṃ nū̃ pahilī pattrī 1:1",
			"ਥਸੱਲੁਨੀਕੀਆਂ ਨੂੰ ਪਹਿਲੀ ਪੱਤ੍ਰੀ 1:1",
			"ਥੱਸਲੁਨੀਕੀਆਂ ਨੂੰ ਪਹਿਲੀ ਪੱਤ੍ਰੀ 1:1",
			"1 ਥੱਸਲੁਨੀਕੀਆਂ ਨੂੰ 1:1",
			"1 tʰassalunīkīāṃ 1:1",
			"1Thess 1:1",
			"੧ ਥੱਸਲੁਨੀਕੀਆਂ ਨੂੰ 1:1",
			"1 ਥੱਸਲੁ 1:1",
			"1 ਥੱਸਲੁਨੀਕਾ 1:1",
			"1 ਥੱਸਲੁਨੀਕੀਆਂ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (pan)", () => {
		assert.equal(p.parse("timotʰius nū̃ dūjī pattrī 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ਤਿਮੋਥਿਉਸ ਨੂੰ ਦੂਜੀ ਪੱਤ੍ਰੀ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ਤਿਮੋਥਿਉਸ ਨੂੰ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 timotʰius 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("੨ ਤਿਮੋਥਿਉਸ ਨੂੰ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ਤਿਮੋਥਿ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ਤਿਮੋਥਿਉਸ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (pan)", () => {
		const samples = [
			"timotʰius nū̃ dūjī pattrī 1:1",
			"ਤਿਮੋਥਿਉਸ ਨੂੰ ਦੂਜੀ ਪੱਤ੍ਰੀ 1:1",
			"2 ਤਿਮੋਥਿਉਸ ਨੂੰ 1:1",
			"2 timotʰius 1:1",
			"2Tim 1:1",
			"੨ ਤਿਮੋਥਿਉਸ ਨੂੰ 1:1",
			"2 ਤਿਮੋਥਿ 1:1",
			"2 ਤਿਮੋਥਿਉਸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (pan)", () => {
		assert.equal(p.parse("timotʰius nū̃ pahilī pattrī 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ਤਿਮੋਥਿਉਸ ਨੂੰ ਪਹਿਲੀ ਪੱਤ੍ਰੀ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ਤਿਮੋਥਿਉਸ ਨੂੰ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 timotʰius 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("੧ ਤਿਮੋਥਿਉਸ ਨੂੰ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ਤਿਮੋਥਿ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ਤਿਮੋਥਿਉਸ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (pan)", () => {
		const samples = [
			"timotʰius nū̃ pahilī pattrī 1:1",
			"ਤਿਮੋਥਿਉਸ ਨੂੰ ਪਹਿਲੀ ਪੱਤ੍ਰੀ 1:1",
			"1 ਤਿਮੋਥਿਉਸ ਨੂੰ 1:1",
			"1 timotʰius 1:1",
			"1Tim 1:1",
			"੧ ਤਿਮੋਥਿਉਸ ਨੂੰ 1:1",
			"1 ਤਿਮੋਥਿ 1:1",
			"1 ਤਿਮੋਥਿਉਸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (pan)", () => {
		assert.equal(p.parse("tītus nū̃ pattrī 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ਤੀਤੁਸ ਨੂੰ ਪੱਤ੍ਰੀ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ਤੀਤੁਸ ਨੂੰ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("tītus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ਤੀਤੁਸ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (pan)", () => {
		const samples = [
			"tītus nū̃ pattrī 1:1",
			"ਤੀਤੁਸ ਨੂੰ ਪੱਤ੍ਰੀ 1:1",
			"ਤੀਤੁਸ ਨੂੰ 1:1",
			"Titus 1:1",
			"tītus 1:1",
			"ਤੀਤੁਸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (pan)", () => {
		assert.equal(p.parse("pʰilemon nū̃ pattrī 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ਫ਼ਿਲੇਮੋਨ ਨੂੰ ਪੱਤ੍ਰੀ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ਫਿਲੇਮੋਨ ਨੂੰ ਪੱਤ੍ਰੀ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ਫ਼ਿਲੇਮੋਨ ਨੂੰ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("pʰilemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ਫਿਲੇਮੋਨ ਨੂੰ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ਫਿਲੇਮੋਨ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ਫ਼ਿਲੇਮੋਨ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (pan)", () => {
		const samples = [
			"pʰilemon nū̃ pattrī 1:1",
			"ਫ਼ਿਲੇਮੋਨ ਨੂੰ ਪੱਤ੍ਰੀ 1:1",
			"ਫਿਲੇਮੋਨ ਨੂੰ ਪੱਤ੍ਰੀ 1:1",
			"ਫ਼ਿਲੇਮੋਨ ਨੂੰ 1:1",
			"pʰilemon 1:1",
			"Phlm 1:1",
			"ਫਿਲੇਮੋਨ ਨੂੰ 1:1",
			"ਫਿਲੇਮੋਨ 1:1",
			"ਫ਼ਿਲੇਮੋਨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (pan)", () => {
		assert.equal(p.parse("ibrānīāṃ nū̃ pattrī 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ਇਬਰਾਨੀਆਂ ਨੂੰ ਪੱਤ੍ਰੀ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ਇਬਰਾਨੀਆਂ ਨੂੰ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ibrānīāṃ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ਇਬਰਾਨੀ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ਇਬਰਾਨੀਆਂ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (pan)", () => {
		const samples = [
			"ibrānīāṃ nū̃ pattrī 1:1",
			"ਇਬਰਾਨੀਆਂ ਨੂੰ ਪੱਤ੍ਰੀ 1:1",
			"ਇਬਰਾਨੀਆਂ ਨੂੰ 1:1",
			"ibrānīāṃ 1:1",
			"Heb 1:1",
			"ਇਬਰਾਨੀ 1:1",
			"ਇਬਰਾਨੀਆਂ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (pan)", () => {
		assert.equal(p.parse("yākūb dī pattrī 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ਯਾਕੂਬ ਦੀ ਪੱਤ੍ਰੀ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("yākūb 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ਯਾਕੂਬ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ਯਾਕੋਬ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (pan)", () => {
		const samples = [
			"yākūb dī pattrī 1:1",
			"ਯਾਕੂਬ ਦੀ ਪੱਤ੍ਰੀ 1:1",
			"yākūb 1:1",
			"ਯਾਕੂਬ 1:1",
			"Jas 1:1",
			"ਯਾਕੋਬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (pan)", () => {
		assert.equal(p.parse("patras dī dūjī pattrī 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ਪਤਰਸ ਦੀ ਦੂਜੀ ਪੱਤ੍ਰੀ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 patras 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ਪਤਰਸ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("੨ ਪਤਰਸ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ਪਤ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (pan)", () => {
		const samples = [
			"patras dī dūjī pattrī 1:1",
			"ਪਤਰਸ ਦੀ ਦੂਜੀ ਪੱਤ੍ਰੀ 1:1",
			"2 patras 1:1",
			"2 ਪਤਰਸ 1:1",
			"2Pet 1:1",
			"੨ ਪਤਰਸ 1:1",
			"2 ਪਤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (pan)", () => {
		assert.equal(p.parse("patras dī pahilī pattrī 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ਪਤਰਸ ਦੀ ਪਹਿਲੀ ਪੱਤ੍ਰੀ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 patras 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ਪਤਰਸ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("੧ ਪਤਰਸ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ਪਤ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (pan)", () => {
		const samples = [
			"patras dī pahilī pattrī 1:1",
			"ਪਤਰਸ ਦੀ ਪਹਿਲੀ ਪੱਤ੍ਰੀ 1:1",
			"1 patras 1:1",
			"1 ਪਤਰਸ 1:1",
			"1Pet 1:1",
			"੧ ਪਤਰਸ 1:1",
			"1 ਪਤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (pan)", () => {
		assert.equal(p.parse("yahūdāh dī pattrī 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ਯਹੂਦਾਹ ਦੀ ਪੱਤ੍ਰੀ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("yahūdāh 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ਯਹੂਦਾਹ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ਯਹੂਦਾ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (pan)", () => {
		const samples = [
			"yahūdāh dī pattrī 1:1",
			"ਯਹੂਦਾਹ ਦੀ ਪੱਤ੍ਰੀ 1:1",
			"yahūdāh 1:1",
			"ਯਹੂਦਾਹ 1:1",
			"Jude 1:1",
			"ਯਹੂਦਾ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (pan)", () => {
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (pan)", () => {
		const samples = [
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (pan)", () => {
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (pan)", () => {
		const samples = [
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (pan)", () => {
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (pan)", () => {
		const samples = [
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (pan)", () => {
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (pan)", () => {
		const samples = [
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (pan)", () => {
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (pan)", () => {
		const samples = [
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (pan)", () => {
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (pan)", () => {
		const samples = [
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (pan)", () => {
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (pan)", () => {
		const samples = [
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (pan)", () => {
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (pan)", () => {
		const samples = [
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (pan)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1-2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 - 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1–2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 – 3").osis(), "Phlm.1.2-Phlm.1.3");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1—2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 — 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (pan)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 chapter 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (pan)", () => {
		assert.equal(p.parse("Exod 1:1 ਪਦ 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm ਪਦ 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (pan)", () => {
		assert.equal(p.parse("Exod 1:1 ਜਾਂ 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 ਜਾਂ 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (pan)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (pan)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (pan)", () => {
		assert.deepEqual(p.parse("Lev 1 (ERV)").osis_and_translations(), [["Lev.1","ERV"]]);
	});
});
describe("Parser helper should handle book ranges (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (pan)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("yūhãnā dī pahilī pattrī - yūhãnā dī tījī pattrī").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("yūhãnā dī pahilī pattrī – yūhãnā dī tījī pattrī").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("yūhãnā dī pahilī pattrī — yūhãnā dī tījī pattrī").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (pan)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (pan)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
