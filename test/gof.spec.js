import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gof.js";

describe("Localized book Gen (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (gof)", () => {
		assert.equal(p.parse("Medhetethi 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Medhe 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("መተ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("መ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (gof)", () => {
		const samples = [
			"Medhetethi 1:1",
			"Medhe 1:1",
			"መተ 1:1",
			"መ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (gof)", () => {
		assert.equal(p.parse("Kessa 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ከሳ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (gof)", () => {
		const samples = [
			"Kessa 1:1",
			"ከሳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (gof)", () => {
		assert.equal(p.parse("Leeweta 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Leewe 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ሌወታ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ሌወ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (gof)", () => {
		const samples = [
			"Leeweta 1:1",
			"Leewe 1:1",
			"ሌወታ 1:1",
			"ሌወ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (gof)", () => {
		assert.equal(p.parse("Taybo 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ታይቦ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (gof)", () => {
		const samples = [
			"Taybo 1:1",
			"ታይቦ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (gof)", () => {
		assert.equal(p.parse("Milalsa 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Mila 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ምላልሳ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ምላ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (gof)", () => {
		const samples = [
			"Milalsa 1:1",
			"Mila 1:1",
			"ምላልሳ 1:1",
			"ምላ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gof)", () => {
		assert.equal(p.parse("Yohaannisa Qonccethaa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ዮሃኒሳ ቆንጬ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Yo.Qo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Yo@Qo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Qon 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ዮ.ቆ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ቆን 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gof)", () => {
		const samples = [
			"Yohaannisa Qonccethaa 1:1",
			"ዮሃኒሳ ቆንጬ 1:1",
			"Yo.Qo 1:1",
			"Yo@Qo 1:1",
			"Qon 1:1",
			"ዮ.ቆ 1:1",
			"ቆን 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (gof)", () => {
		assert.equal(p.parse("Zaaretho 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Zaare 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ዛረ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ዛረ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (gof)", () => {
		const samples = [
			"Zaaretho 1:1",
			"Zaare 1:1",
			"ዛረ 1:1",
			"ዛረ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (gof)", () => {
		assert.equal(p.parse("Iyyasu 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Iyya 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("እያሱ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("እያ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (gof)", () => {
		const samples = [
			"Iyyasu 1:1",
			"Iyya 1:1",
			"እያሱ 1:1",
			"እያ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (gof)", () => {
		assert.equal(p.parse("Ayseysata 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("አይሰይሳታ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ayse 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("አይሰ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (gof)", () => {
		const samples = [
			"Ayseysata 1:1",
			"አይሰይሳታ 1:1",
			"Ayse 1:1",
			"አይሰ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (gof)", () => {
		assert.equal(p.parse("Uruuto 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Uru 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ኡሩቶ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ኡሩ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (gof)", () => {
		const samples = [
			"Uruuto 1:1",
			"Uru 1:1",
			"ኡሩቶ 1:1",
			"ኡሩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (gof)", () => {
		assert.equal(p.parse("Isayaasa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("እሳያሳ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("እሳ 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (gof)", () => {
		const samples = [
			"Isayaasa 1:1",
			"እሳያሳ 1:1",
			"Isa 1:1",
			"እሳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (gof)", () => {
		assert.equal(p.parse("1 Sameela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Same 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ሳሜላ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ሳሜ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sameela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Same 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ሳሜላ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ሳሜ 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (gof)", () => {
		const samples = [
			"1 Sameela 1:1",
			"1 Same 1:1",
			"1 ሳሜላ 1:1",
			"1 ሳሜ 1:1",
			"1. Sameela 1:1",
			"1. Same 1:1",
			"1. ሳሜላ 1:1",
			"1. ሳሜ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (gof)", () => {
		assert.equal(p.parse("2 Sameela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Same 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ሳሜላ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ሳሜ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sameela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Same 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ሳሜላ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ሳሜ 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (gof)", () => {
		const samples = [
			"2 Sameela 1:1",
			"2 Same 1:1",
			"2 ሳሜላ 1:1",
			"2 ሳሜ 1:1",
			"2. Sameela 1:1",
			"2. Same 1:1",
			"2. ሳሜላ 1:1",
			"2. ሳሜ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (gof)", () => {
		assert.equal(p.parse("1 Kawota 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Kawo 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 ካዎታ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 ካዎ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kawota 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kawo 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ካዎታ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ካዎ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (gof)", () => {
		const samples = [
			"1 Kawota 1:1",
			"1 Kawo 1:1",
			"1 ካዎታ 1:1",
			"1 ካዎ 1:1",
			"1. Kawota 1:1",
			"1. Kawo 1:1",
			"1. ካዎታ 1:1",
			"1. ካዎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (gof)", () => {
		assert.equal(p.parse("2 Kawota 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Kawo 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 ካዎታ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 ካዎ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kawota 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kawo 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ካዎታ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ካዎ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (gof)", () => {
		const samples = [
			"2 Kawota 1:1",
			"2 Kawo 1:1",
			"2 ካዎታ 1:1",
			"2 ካዎ 1:1",
			"2. Kawota 1:1",
			"2. Kawo 1:1",
			"2. ካዎታ 1:1",
			"2. ካዎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (gof)", () => {
		assert.equal(p.parse("1 Taarike 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Taari 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 ታርከ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 ታር 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Taarike 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Taari 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ታርከ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ታር 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (gof)", () => {
		const samples = [
			"1 Taarike 1:1",
			"1 Taari 1:1",
			"1 ታርከ 1:1",
			"1 ታር 1:1",
			"1. Taarike 1:1",
			"1. Taari 1:1",
			"1. ታርከ 1:1",
			"1. ታር 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (gof)", () => {
		assert.equal(p.parse("2 Taarike 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Taari 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 ታርከ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 ታር 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Taarike 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Taari 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ታርከ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ታር 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (gof)", () => {
		const samples = [
			"2 Taarike 1:1",
			"2 Taari 1:1",
			"2 ታርከ 1:1",
			"2 ታር 1:1",
			"2. Taarike 1:1",
			"2. Taari 1:1",
			"2. ታርከ 1:1",
			"2. ታር 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (gof)", () => {
		assert.equal(p.parse("Izira 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Izi 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("እዝራ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("እዝ 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (gof)", () => {
		const samples = [
			"Izira 1:1",
			"Izi 1:1",
			"እዝራ 1:1",
			"እዝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (gof)", () => {
		assert.equal(p.parse("Nahime 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nahi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ናህመ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ናህ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (gof)", () => {
		const samples = [
			"Nahime 1:1",
			"Nahi 1:1",
			"ናህመ 1:1",
			"ናህ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (gof)", () => {
		assert.equal(p.parse("Astiro 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Asti 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("አስትሮ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("አስት 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (gof)", () => {
		const samples = [
			"Astiro 1:1",
			"Asti 1:1",
			"አስትሮ 1:1",
			"አስት 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (gof)", () => {
		assert.equal(p.parse("Iyyoba 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Iyyo 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("እዮባ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("እዮ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (gof)", () => {
		const samples = [
			"Iyyoba 1:1",
			"Iyyo 1:1",
			"እዮባ 1:1",
			"እዮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (gof)", () => {
		assert.equal(p.parse("Mazmure 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ማዝሙረ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Maz 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ማዝ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (gof)", () => {
		const samples = [
			"Mazmure 1:1",
			"ማዝሙረ 1:1",
			"Maz 1:1",
			"ማዝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (gof)", () => {
		assert.equal(p.parse("Leemiso 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Leemi 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ሌምሶ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ሌም 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (gof)", () => {
		const samples = [
			"Leemiso 1:1",
			"Leemi 1:1",
			"ሌምሶ 1:1",
			"ሌም 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (gof)", () => {
		assert.equal(p.parse("Erata 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Era 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ኤራታ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ኤራ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (gof)", () => {
		const samples = [
			"Erata 1:1",
			"Era 1:1",
			"ኤራታ 1:1",
			"ኤራ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (gof)", () => {
		assert.equal(p.parse("Solomone 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Solo 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ሶሎሞነ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ሶሎ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (gof)", () => {
		const samples = [
			"Solomone 1:1",
			"Solo 1:1",
			"ሶሎሞነ 1:1",
			"ሶሎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (gof)", () => {
		assert.equal(p.parse("Ermiyaasa 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ኤርምያሳ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ermi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ኤርም 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (gof)", () => {
		const samples = [
			"Ermiyaasa 1:1",
			"ኤርምያሳ 1:1",
			"Ermi 1:1",
			"ኤርም 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (gof)", () => {
		assert.equal(p.parse("Hizqeela 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ህዝቄላ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hiz 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ህዝ 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (gof)", () => {
		const samples = [
			"Hizqeela 1:1",
			"ህዝቄላ 1:1",
			"Hiz 1:1",
			"ህዝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (gof)", () => {
		assert.equal(p.parse("Daanela 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Daane 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ዳነላ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ዳነ 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (gof)", () => {
		const samples = [
			"Daanela 1:1",
			"Daane 1:1",
			"ዳነላ 1:1",
			"ዳነ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (gof)", () => {
		assert.equal(p.parse("Hose 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ሆሰ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (gof)", () => {
		const samples = [
			"Hose 1:1",
			"ሆሰ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (gof)", () => {
		assert.equal(p.parse("Iyyu7eela 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Iyyu 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("እዩኤላ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("እዩ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (gof)", () => {
		const samples = [
			"Iyyu7eela 1:1",
			"Iyyu 1:1",
			"እዩኤላ 1:1",
			"እዩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (gof)", () => {
		assert.equal(p.parse("Amoxe 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("አሞፀ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("አሞ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (gof)", () => {
		const samples = [
			"Amoxe 1:1",
			"Amo 1:1",
			"አሞፀ 1:1",
			"አሞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (gof)", () => {
		assert.equal(p.parse("Abdiyu 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abdi 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("አብድዩ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("አብድ 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (gof)", () => {
		const samples = [
			"Abdiyu 1:1",
			"Abdi 1:1",
			"አብድዩ 1:1",
			"አብድ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (gof)", () => {
		assert.equal(p.parse("Yoonasa 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yoona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ዮናሳ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ዮና 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (gof)", () => {
		const samples = [
			"Yoonasa 1:1",
			"Yoona 1:1",
			"ዮናሳ 1:1",
			"ዮና 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (gof)", () => {
		assert.equal(p.parse("Mikiyaasa 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Miki 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ምክያሳ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ምክ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (gof)", () => {
		const samples = [
			"Mikiyaasa 1:1",
			"Miki 1:1",
			"ምክያሳ 1:1",
			"ምክ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (gof)", () => {
		assert.equal(p.parse("Nahoome 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naho 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ናሆመ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ናሆ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (gof)", () => {
		const samples = [
			"Nahoome 1:1",
			"Naho 1:1",
			"ናሆመ 1:1",
			"ናሆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (gof)", () => {
		assert.equal(p.parse("Inbaqoome 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("እንባቆመ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Inba 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("እንባ 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (gof)", () => {
		const samples = [
			"Inbaqoome 1:1",
			"እንባቆመ 1:1",
			"Inba 1:1",
			"እንባ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (gof)", () => {
		assert.equal(p.parse("Sofonaasa 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofo 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ሶፎናሳ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ሶፎ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (gof)", () => {
		const samples = [
			"Sofonaasa 1:1",
			"Sofo 1:1",
			"ሶፎናሳ 1:1",
			"ሶፎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (gof)", () => {
		assert.equal(p.parse("Hagge 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ሀገ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (gof)", () => {
		const samples = [
			"Hagge 1:1",
			"ሀገ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (gof)", () => {
		assert.equal(p.parse("Zakaryaasa 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ዛካርያሳ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zaka 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ዛካ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (gof)", () => {
		const samples = [
			"Zakaryaasa 1:1",
			"ዛካርያሳ 1:1",
			"Zaka 1:1",
			"ዛካ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (gof)", () => {
		assert.equal(p.parse("Milkiyaasa 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Milki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ምልክያሳ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ምልክ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (gof)", () => {
		const samples = [
			"Milkiyaasa 1:1",
			"Milki 1:1",
			"ምልክያሳ 1:1",
			"ምልክ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gof)", () => {
		assert.equal(p.parse("Maatoosa 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Maatosa 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Maato 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ማቶሳ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ማቶ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gof)", () => {
		const samples = [
			"Maatoosa 1:1",
			"Maatosa 1:1",
			"Maato 1:1",
			"ማቶሳ 1:1",
			"ማቶ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gof)", () => {
		assert.equal(p.parse("Marqqoosa 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marqoosa 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ማርቆሳ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ማር 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gof)", () => {
		const samples = [
			"Marqqoosa 1:1",
			"Marqoosa 1:1",
			"ማርቆሳ 1:1",
			"Mar 1:1",
			"ማር 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gof)", () => {
		assert.equal(p.parse("Luuqaasa 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luqaasa 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luuqa 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luqa 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ሉቃሳ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ሉቃ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gof)", () => {
		const samples = [
			"Luuqaasa 1:1",
			"Luqaasa 1:1",
			"Luuqa 1:1",
			"Luqa 1:1",
			"ሉቃሳ 1:1",
			"ሉቃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gof)", () => {
		assert.equal(p.parse("1Yohaannisa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Yoha 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ዮሃ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohaannisa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohaanisa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoha 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ዮሃኒሳ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ዮሃንሳ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ዮሀ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohaannisa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohaanisa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoha 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ዮሃኒሳ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ዮሃንሳ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ዮሀ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gof)", () => {
		const samples = [
			"1Yohaannisa 1:1",
			"1Yoha 1:1",
			"1ዮሃ 1:1",
			"1 Yohaannisa 1:1",
			"1 Yohaanisa 1:1",
			"1 Yoha 1:1",
			"1 ዮሃኒሳ 1:1",
			"1 ዮሃንሳ 1:1",
			"1 ዮሀ 1:1",
			"1. Yohaannisa 1:1",
			"1. Yohaanisa 1:1",
			"1. Yoha 1:1",
			"1. ዮሃኒሳ 1:1",
			"1. ዮሃንሳ 1:1",
			"1. ዮሀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gof)", () => {
		assert.equal(p.parse("2Yohaannisa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Yoha 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ዮሃ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohaannisa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohaanisa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoha 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ዮሃኒሳ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ዮሃንሳ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ዮሀ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohaannisa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohaanisa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoha 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ዮሃኒሳ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ዮሃንሳ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ዮሀ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gof)", () => {
		const samples = [
			"2Yohaannisa 1:1",
			"2Yoha 1:1",
			"2ዮሃ 1:1",
			"2 Yohaannisa 1:1",
			"2 Yohaanisa 1:1",
			"2 Yoha 1:1",
			"2 ዮሃኒሳ 1:1",
			"2 ዮሃንሳ 1:1",
			"2 ዮሀ 1:1",
			"2. Yohaannisa 1:1",
			"2. Yohaanisa 1:1",
			"2. Yoha 1:1",
			"2. ዮሃኒሳ 1:1",
			"2. ዮሃንሳ 1:1",
			"2. ዮሀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gof)", () => {
		assert.equal(p.parse("3 Yohaannisa 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yohaanisa 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yohaannisa 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoha 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ዮሃኒሳ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ዮሃንሳ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yoha 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ዮሀ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ዮሃ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gof)", () => {
		const samples = [
			"3 Yohaannisa 1:1",
			"3 Yohaanisa 1:1",
			"3Yohaannisa 1:1",
			"3 Yoha 1:1",
			"3 ዮሃኒሳ 1:1",
			"3 ዮሃንሳ 1:1",
			"3Yoha 1:1",
			"3 ዮሀ 1:1",
			"3ዮሃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gof)", () => {
		assert.equal(p.parse("Yohaannisa 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yohaanisa 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoha 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ዮሃኒሳ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ዮሃንሳ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ዮሀ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ዮሃ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (gof)", () => {
		const samples = [
			"Yohaannisa 1:1",
			"Yohaanisa 1:1",
			"Yoha 1:1",
			"ዮሃኒሳ 1:1",
			"ዮሃንሳ 1:1",
			"ዮሀ 1:1",
			"ዮሃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gof)", () => {
		assert.equal(p.parse("Hawaareta Oosuwa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hawaareta 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ሃዋሬታ ኦሱዋ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ha.O 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ha@O 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hawa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ሀዋረታ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ሃ.ኦ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ሀዋ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gof)", () => {
		const samples = [
			"Hawaareta Oosuwa 1:1",
			"Hawaareta 1:1",
			"ሃዋሬታ ኦሱዋ 1:1",
			"Ha.O 1:1",
			"Ha@O 1:1",
			"Hawa 1:1",
			"ሀዋረታ 1:1",
			"ሃ.ኦ 1:1",
			"ሀዋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gof)", () => {
		assert.equal(p.parse("Roome 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ሮመ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ሮሜ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gof)", () => {
		const samples = [
			"Roome 1:1",
			"ሮመ 1:1",
			"ሮሜ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gof)", () => {
		assert.equal(p.parse("1 Qoronttoosa 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Qorontoosa 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ቆሮንቶሳ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Qoro 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ቆሮ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Qoronttoosa 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Qorontoosa 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ቆሮንቶሳ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Qoro 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ቆሮ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Qoronttoosa 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Qoro 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ቆሮ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gof)", () => {
		const samples = [
			"1 Qoronttoosa 1:1",
			"1 Qorontoosa 1:1",
			"1 ቆሮንቶሳ 1:1",
			"1 Qoro 1:1",
			"1 ቆሮ 1:1",
			"1. Qoronttoosa 1:1",
			"1. Qorontoosa 1:1",
			"1. ቆሮንቶሳ 1:1",
			"1. Qoro 1:1",
			"1. ቆሮ 1:1",
			"1Qoronttoosa 1:1",
			"1Qoro 1:1",
			"1ቆሮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gof)", () => {
		assert.equal(p.parse("2 Qoronttoosa 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Qorontoosa 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ቆሮንቶሳ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Qoro 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ቆሮ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Qoronttoosa 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Qorontoosa 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ቆሮንቶሳ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Qoro 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ቆሮ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Qoronttoosa 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Qoro 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ቆሮ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gof)", () => {
		const samples = [
			"2 Qoronttoosa 1:1",
			"2 Qorontoosa 1:1",
			"2 ቆሮንቶሳ 1:1",
			"2 Qoro 1:1",
			"2 ቆሮ 1:1",
			"2. Qoronttoosa 1:1",
			"2. Qorontoosa 1:1",
			"2. ቆሮንቶሳ 1:1",
			"2. Qoro 1:1",
			"2. ቆሮ 1:1",
			"2Qoronttoosa 1:1",
			"2Qoro 1:1",
			"2ቆሮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gof)", () => {
		assert.equal(p.parse("Qolaasiyasa 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ቆላሲያሳ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ቆላስያሳ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Qola 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ቆላ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (gof)", () => {
		const samples = [
			"Qolaasiyasa 1:1",
			"ቆላሲያሳ 1:1",
			"ቆላስያሳ 1:1",
			"Qola 1:1",
			"ቆላ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gof)", () => {
		assert.equal(p.parse("Galaatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gala 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ጋላቲያ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ጋላትያ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ጋላ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gof)", () => {
		const samples = [
			"Galaatiya 1:1",
			"Galatiya 1:1",
			"Gala 1:1",
			"ጋላቲያ 1:1",
			"ጋላትያ 1:1",
			"ጋላ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gof)", () => {
		assert.equal(p.parse("Efesoona 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ኤፈሶና 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ኤፌሶና 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ኤፈ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ኤፌ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gof)", () => {
		const samples = [
			"Efesoona 1:1",
			"ኤፈሶና 1:1",
			"ኤፌሶና 1:1",
			"Efe 1:1",
			"ኤፈ 1:1",
			"ኤፌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gof)", () => {
		assert.equal(p.parse("Filphisiyuusa 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filphi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ፊልጲሲዩሳ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ፍልጵስዩሳ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ፍልጵ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ፊል 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gof)", () => {
		const samples = [
			"Filphisiyuusa 1:1",
			"Filphi 1:1",
			"ፊልጲሲዩሳ 1:1",
			"ፍልጵስዩሳ 1:1",
			"Fil 1:1",
			"ፍልጵ 1:1",
			"ፊል 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gof)", () => {
		assert.equal(p.parse("1 Teselonqe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ተሰሎንቀ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ቴሴሎንቄ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tese 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ተሰ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Teselonqe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ተሰሎንቀ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ቴሴሎንቄ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tese 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ተሰ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Teselonqe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tese 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ቴሴ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gof)", () => {
		const samples = [
			"1 Teselonqe 1:1",
			"1 ተሰሎንቀ 1:1",
			"1 ቴሴሎንቄ 1:1",
			"1 Tese 1:1",
			"1 ተሰ 1:1",
			"1. Teselonqe 1:1",
			"1. ተሰሎንቀ 1:1",
			"1. ቴሴሎንቄ 1:1",
			"1. Tese 1:1",
			"1. ተሰ 1:1",
			"1Teselonqe 1:1",
			"1Tese 1:1",
			"1ቴሴ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gof)", () => {
		assert.equal(p.parse("2 Taselonqe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Teselonqe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ታሰሎንቀ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ቴሴሎንቄ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tase 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ታሰ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Taselonqe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Teselonqe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ታሰሎንቀ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ቴሴሎንቄ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tase 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ታሰ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Teselonqe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tese 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ቴሴ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gof)", () => {
		const samples = [
			"2 Taselonqe 1:1",
			"2 Teselonqe 1:1",
			"2 ታሰሎንቀ 1:1",
			"2 ቴሴሎንቄ 1:1",
			"2 Tase 1:1",
			"2 ታሰ 1:1",
			"2. Taselonqe 1:1",
			"2. Teselonqe 1:1",
			"2. ታሰሎንቀ 1:1",
			"2. ቴሴሎንቄ 1:1",
			"2. Tase 1:1",
			"2. ታሰ 1:1",
			"2Teselonqe 1:1",
			"2Tese 1:1",
			"2ቴሴ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gof)", () => {
		assert.equal(p.parse("1 Ximotiyoosa 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ፂሞቲዮሳ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ፅሞትዮሳ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Ximo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ፅሞ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ximotiyoosa 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ፂሞቲዮሳ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ፅሞትዮሳ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ximo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ፅሞ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ximotiyoosa 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ximo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ፂሞ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gof)", () => {
		const samples = [
			"1 Ximotiyoosa 1:1",
			"1 ፂሞቲዮሳ 1:1",
			"1 ፅሞትዮሳ 1:1",
			"1 Ximo 1:1",
			"1 ፅሞ 1:1",
			"1. Ximotiyoosa 1:1",
			"1. ፂሞቲዮሳ 1:1",
			"1. ፅሞትዮሳ 1:1",
			"1. Ximo 1:1",
			"1. ፅሞ 1:1",
			"1Ximotiyoosa 1:1",
			"1Ximo 1:1",
			"1ፂሞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gof)", () => {
		assert.equal(p.parse("2 Ximotiyoosa 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ፂሞቲዮሳ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ፅሞትዮሳ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Ximo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ፅሞ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ximotiyoosa 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ፂሞቲዮሳ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ፅሞትዮሳ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ximo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ፅሞ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ximotiyoosa 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ximo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ፂሞ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gof)", () => {
		const samples = [
			"2 Ximotiyoosa 1:1",
			"2 ፂሞቲዮሳ 1:1",
			"2 ፅሞትዮሳ 1:1",
			"2 Ximo 1:1",
			"2 ፅሞ 1:1",
			"2. Ximotiyoosa 1:1",
			"2. ፂሞቲዮሳ 1:1",
			"2. ፅሞትዮሳ 1:1",
			"2. Ximo 1:1",
			"2. ፅሞ 1:1",
			"2Ximotiyoosa 1:1",
			"2Ximo 1:1",
			"2ፂሞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gof)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ቲቶ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ትቶ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gof)", () => {
		const samples = [
			"Tito 1:1",
			"ቲቶ 1:1",
			"ትቶ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gof)", () => {
		assert.equal(p.parse("Filmmoona 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filmoona 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filmo 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ፊልሞና 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ፍልሞና 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ፊልሞ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ፍልሞ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gof)", () => {
		const samples = [
			"Filmmoona 1:1",
			"Filmoona 1:1",
			"Filmo 1:1",
			"ፊልሞና 1:1",
			"ፍልሞና 1:1",
			"ፊልሞ 1:1",
			"ፍልሞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gof)", () => {
		assert.equal(p.parse("Ibraawe 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibra 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ኢብራዌ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("እብራወ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("እብራ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ib 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ኢብ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gof)", () => {
		const samples = [
			"Ibraawe 1:1",
			"Ibra 1:1",
			"ኢብራዌ 1:1",
			"እብራወ 1:1",
			"እብራ 1:1",
			"Ib 1:1",
			"ኢብ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gof)", () => {
		assert.equal(p.parse("Yayqooba 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ያይቆባ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yay 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ያይ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gof)", () => {
		const samples = [
			"Yayqooba 1:1",
			"ያይቆባ 1:1",
			"Yay 1:1",
			"ያይ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gof)", () => {
		assert.equal(p.parse("1 Phexiroosa 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Phexroosa 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Phex 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ጰፅሮሳ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ጴፂሮሳ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ጰፅ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Phexiroosa 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Phexroosa 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Phex 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ጰፅሮሳ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ጴፂሮሳ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ጰፅ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Phexiroosa 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Phexi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ጴፂ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gof)", () => {
		const samples = [
			"1 Phexiroosa 1:1",
			"1 Phexroosa 1:1",
			"1 Phex 1:1",
			"1 ጰፅሮሳ 1:1",
			"1 ጴፂሮሳ 1:1",
			"1 ጰፅ 1:1",
			"1. Phexiroosa 1:1",
			"1. Phexroosa 1:1",
			"1. Phex 1:1",
			"1. ጰፅሮሳ 1:1",
			"1. ጴፂሮሳ 1:1",
			"1. ጰፅ 1:1",
			"1Phexiroosa 1:1",
			"1Phexi 1:1",
			"1ጴፂ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gof)", () => {
		assert.equal(p.parse("2 Phexiroosa 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Phexroosa 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Phex 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ጰፅሮሳ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ጴፂሮሳ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ጰፅ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Phexiroosa 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Phexroosa 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Phex 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ጰፅሮሳ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ጴፂሮሳ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ጰፅ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Phexiroosa 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Phexi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ጴፂ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gof)", () => {
		const samples = [
			"2 Phexiroosa 1:1",
			"2 Phexroosa 1:1",
			"2 Phex 1:1",
			"2 ጰፅሮሳ 1:1",
			"2 ጴፂሮሳ 1:1",
			"2 ጰፅ 1:1",
			"2. Phexiroosa 1:1",
			"2. Phexroosa 1:1",
			"2. Phex 1:1",
			"2. ጰፅሮሳ 1:1",
			"2. ጴፂሮሳ 1:1",
			"2. ጰፅ 1:1",
			"2Phexiroosa 1:1",
			"2Phexi 1:1",
			"2ጴፂ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gof)", () => {
		assert.equal(p.parse("Yihuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yihu 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ዪሁዳ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ይሁዳ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ዪሁ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ይሁ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gof)", () => {
		const samples = [
			"Yihuda 1:1",
			"Yihu 1:1",
			"ዪሁዳ 1:1",
			"ይሁዳ 1:1",
			"ዪሁ 1:1",
			"ይሁ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (gof)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gof)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yohaannisa - 3 Yohaannisa").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yohaannisa – 3 Yohaannisa").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yohaannisa — 3 Yohaannisa").osis(), "1John.1-3John.1");
	});
});
