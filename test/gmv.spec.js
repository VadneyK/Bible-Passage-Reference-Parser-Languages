import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gmv.js";

describe("Localized book Gen (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (gmv)", () => {
		assert.equal(p.parse("Medheteththa Maxaafa 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ሜቴ ማጻፋ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Medhe 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ሜ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (gmv)", () => {
		const samples = [
			"Medheteththa Maxaafa 1:1",
			"ሜቴ ማጻፋ 1:1",
			"Medhe 1:1",
			"ሜ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (gmv)", () => {
		assert.equal(p.parse("Kessa Maxaafa 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ኬሳ ማጻፋ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kessa 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ኬሳ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (gmv)", () => {
		const samples = [
			"Kessa Maxaafa 1:1",
			"ኬሳ ማጻፋ 1:1",
			"Kessa 1:1",
			"ኬሳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (gmv)", () => {
		assert.equal(p.parse("Leweta Maxaafa 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ሌዌታ ማጻፋ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lewe 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ሌዌ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (gmv)", () => {
		const samples = [
			"Leweta Maxaafa 1:1",
			"ሌዌታ ማጻፋ 1:1",
			"Lewe 1:1",
			"ሌዌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (gmv)", () => {
		assert.equal(p.parse("Taybo Maxaafa 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ታይቦ ማጻፋ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Tay 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ታይ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (gmv)", () => {
		const samples = [
			"Taybo Maxaafa 1:1",
			"ታይቦ ማጻፋ 1:1",
			"Tay 1:1",
			"ታይ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (gmv)", () => {
		assert.equal(p.parse("Ermaasa zilas 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ኤርማሳ ዚላስ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Er Zila 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ኤር ዚላ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (gmv)", () => {
		const samples = [
			"Ermaasa zilas 1:1",
			"ኤርማሳ ዚላስ 1:1",
			"Er Zila 1:1",
			"ኤር ዚላ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gmv)", () => {
		assert.equal(p.parse("Yohannisa Ajjuuta 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Revelation 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ዮሃኒሳ ኣጁታ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ajju 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ኣጁ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gmv)", () => {
		const samples = [
			"Yohannisa Ajjuuta 1:1",
			"Revelation 1:1",
			"ዮሃኒሳ ኣጁታ 1:1",
			"Ajju 1:1",
			"ኣጁ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (gmv)", () => {
		assert.equal(p.parse("Zaareththo Maxaafa 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ዛሬ ማጻፋ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Zaare 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ዛሬ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (gmv)", () => {
		const samples = [
			"Zaareththo Maxaafa 1:1",
			"ዛሬ ማጻፋ 1:1",
			"Zaare 1:1",
			"ዛሬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (gmv)", () => {
		assert.equal(p.parse("Iyaaso Maxaafa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ኢያሶ ማጻፋ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Iya 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ኢያ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (gmv)", () => {
		const samples = [
			"Iyaaso Maxaafa 1:1",
			"ኢያሶ ማጻፋ 1:1",
			"Iya 1:1",
			"ኢያ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (gmv)", () => {
		assert.equal(p.parse("Daannata Maxaafa 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ዳናታ ማጻፋ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Daanna 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ዳና 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (gmv)", () => {
		const samples = [
			"Daannata Maxaafa 1:1",
			"ዳናታ ማጻፋ 1:1",
			"Daanna 1:1",
			"ዳና 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (gmv)", () => {
		assert.equal(p.parse("Uruti Maxaafa 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ኡሩቲ ማጻፋ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Uru 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ኡሩ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (gmv)", () => {
		const samples = [
			"Uruti Maxaafa 1:1",
			"ኡሩቲ ማጻፋ 1:1",
			"Uru 1:1",
			"ኡሩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (gmv)", () => {
		assert.equal(p.parse("Isayaasa Tinbite 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ኢሳያሳ ቲንቢቴ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ኢሳ 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (gmv)", () => {
		const samples = [
			"Isayaasa Tinbite 1:1",
			"ኢሳያሳ ቲንቢቴ 1:1",
			"Isa 1:1",
			"ኢሳ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (gmv)", () => {
		assert.equal(p.parse("1Sameela Maxaafa 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ሳሜላ ማጻፋ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Same 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1ሳሜ 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (gmv)", () => {
		const samples = [
			"1Sameela Maxaafa 1:1",
			"1ሳሜላ ማጻፋ 1:1",
			"1Same 1:1",
			"1ሳሜ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (gmv)", () => {
		assert.equal(p.parse("2Sameela Maxaafa 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ሳሜላ ማጻፋ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Same 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2ሳሜ 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (gmv)", () => {
		const samples = [
			"2Sameela Maxaafa 1:1",
			"2ሳሜላ ማጻፋ 1:1",
			"2Same 1:1",
			"2ሳሜ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (gmv)", () => {
		assert.equal(p.parse("1Kawota Maxaafa 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ካዎታ ማጻፋ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kawo 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1ካዎ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (gmv)", () => {
		const samples = [
			"1Kawota Maxaafa 1:1",
			"1ካዎታ ማጻፋ 1:1",
			"1Kawo 1:1",
			"1ካዎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (gmv)", () => {
		assert.equal(p.parse("2Kawota Maxaafa 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ካዎታ ማጻፋ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kawo 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2ካዎ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (gmv)", () => {
		const samples = [
			"2Kawota Maxaafa 1:1",
			"2ካዎታ ማጻፋ 1:1",
			"2Kawo 1:1",
			"2ካዎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (gmv)", () => {
		assert.equal(p.parse("1Taarike Maxaafa 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ታሪኬ ማጻፋ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Taari 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1ታሪ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (gmv)", () => {
		const samples = [
			"1Taarike Maxaafa 1:1",
			"1ታሪኬ ማጻፋ 1:1",
			"1Taari 1:1",
			"1ታሪ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (gmv)", () => {
		assert.equal(p.parse("2Taarike Maxaafa 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ታሪኬ ማጻፋ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Taari 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2ታሪ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (gmv)", () => {
		const samples = [
			"2Taarike Maxaafa 1:1",
			"2ታሪኬ ማጻፋ 1:1",
			"2Taari 1:1",
			"2ታሪ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (gmv)", () => {
		assert.equal(p.parse("Izra Maxaafa 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ኢዝራ ማጻፋ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Iz 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ኢዝ 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (gmv)", () => {
		const samples = [
			"Izra Maxaafa 1:1",
			"ኢዝራ ማጻፋ 1:1",
			"Iz 1:1",
			"ኢዝ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (gmv)", () => {
		assert.equal(p.parse("Nahimiya Maxaafa 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ናሂሚያ ማጻፋ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nahi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ናሂ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (gmv)", () => {
		const samples = [
			"Nahimiya Maxaafa 1:1",
			"ናሂሚያ ማጻፋ 1:1",
			"Nahi 1:1",
			"ናሂ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (gmv)", () => {
		assert.equal(p.parse("Asteri Maxaafa 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ኣስቴሪ ማጻፋ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("As 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ኣስ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (gmv)", () => {
		const samples = [
			"Asteri Maxaafa 1:1",
			"ኣስቴሪ ማጻፋ 1:1",
			"As 1:1",
			"ኣስ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (gmv)", () => {
		assert.equal(p.parse("Iyoobe Maxaafa 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ኢዮቤ ማጻፋ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Iyo 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ኢዮ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (gmv)", () => {
		const samples = [
			"Iyoobe Maxaafa 1:1",
			"ኢዮቤ ማጻፋ 1:1",
			"Iyo 1:1",
			"ኢዮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (gmv)", () => {
		assert.equal(p.parse("Mazamure Maxaafa 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ዬ ማጻፋ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Maza 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ማዛ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (gmv)", () => {
		const samples = [
			"Mazamure Maxaafa 1:1",
			"ዬ ማጻፋ 1:1",
			"Maza 1:1",
			"ማዛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (gmv)", () => {
		assert.equal(p.parse("Leemiso Maxaafa 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ሌሚሶ ማጻፋ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Leemi 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ሌሚ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (gmv)", () => {
		const samples = [
			"Leemiso Maxaafa 1:1",
			"ሌሚሶ ማጻፋ 1:1",
			"Leemi 1:1",
			"ሌሚ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (gmv)", () => {
		assert.equal(p.parse("Eranchchata Maxaafa 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ኤራንቻታ ማጻፋ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Era 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ኤራ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (gmv)", () => {
		const samples = [
			"Eranchchata Maxaafa 1:1",
			"ኤራንቻታ ማጻፋ 1:1",
			"Era 1:1",
			"ኤራ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (gmv)", () => {
		assert.equal(p.parse("Siiqo Saba 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Siiqo 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ሲቆ ሳባ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ሲቆ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (gmv)", () => {
		const samples = [
			"Siiqo Saba 1:1",
			"Siiqo 1:1",
			"ሲቆ ሳባ 1:1",
			"ሲቆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (gmv)", () => {
		assert.equal(p.parse("Ermaasa Tinbite 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ኤርማሳ ቲንቢቴ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Er 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ኤር 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (gmv)", () => {
		const samples = [
			"Ermaasa Tinbite 1:1",
			"ኤርማሳ ቲንቢቴ 1:1",
			"Er 1:1",
			"ኤር 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (gmv)", () => {
		assert.equal(p.parse("Hiziqeela Tinbite 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ሂዚቄላ ቲንቢቴ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Hizi 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ሂዚ 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (gmv)", () => {
		const samples = [
			"Hiziqeela Tinbite 1:1",
			"ሂዚቄላ ቲንቢቴ 1:1",
			"Hizi 1:1",
			"ሂዚ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (gmv)", () => {
		assert.equal(p.parse("Daaneela Tinbite 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ዳኔላ ቲንቢቴ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Daane 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ዳኔ 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (gmv)", () => {
		const samples = [
			"Daaneela Tinbite 1:1",
			"ዳኔላ ቲንቢቴ 1:1",
			"Daane 1:1",
			"ዳኔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (gmv)", () => {
		assert.equal(p.parse("Hose7e Tinbite 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ሆሴኤ ቲንቢቴ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hose 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ሆሴ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (gmv)", () => {
		const samples = [
			"Hose7e Tinbite 1:1",
			"ሆሴኤ ቲንቢቴ 1:1",
			"Hose 1:1",
			"ሆሴ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (gmv)", () => {
		assert.equal(p.parse("Iyu7eele Tinbite 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ኢዩኤሌ ቲንቢቴ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Iyu 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ኢዩ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (gmv)", () => {
		const samples = [
			"Iyu7eele Tinbite 1:1",
			"ኢዩኤሌ ቲንቢቴ 1:1",
			"Iyu 1:1",
			"ኢዩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (gmv)", () => {
		assert.equal(p.parse("Amoxe Tinbite 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ኣሞጼ ቲንቢቴ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ኣሞ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (gmv)", () => {
		const samples = [
			"Amoxe Tinbite 1:1",
			"ኣሞጼ ቲንቢቴ 1:1",
			"Amo 1:1",
			"ኣሞ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (gmv)", () => {
		assert.equal(p.parse("Abdiyu Tinbite 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ኣብዲዩ ቲንቢቴ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Ab 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ኣብ 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (gmv)", () => {
		const samples = [
			"Abdiyu Tinbite 1:1",
			"ኣብዲዩ ቲንቢቴ 1:1",
			"Ab 1:1",
			"ኣብ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (gmv)", () => {
		assert.equal(p.parse("Yoonaasa Tinbite 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ዮናሳ ቲንቢቴ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yoona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ዮና 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (gmv)", () => {
		const samples = [
			"Yoonaasa Tinbite 1:1",
			"ዮናሳ ቲንቢቴ 1:1",
			"Yoona 1:1",
			"ዮና 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (gmv)", () => {
		assert.equal(p.parse("Mikiyaasa Tinbite 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ሚኪያሳ ቲንቢቴ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Miki 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ሚኪ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (gmv)", () => {
		const samples = [
			"Mikiyaasa Tinbite 1:1",
			"ሚኪያሳ ቲንቢቴ 1:1",
			"Miki 1:1",
			"ሚኪ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (gmv)", () => {
		assert.equal(p.parse("Nahome Tinbite 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ናሆሜ ቲንቢቴ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Naho 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ናሆ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (gmv)", () => {
		const samples = [
			"Nahome Tinbite 1:1",
			"ናሆሜ ቲንቢቴ 1:1",
			"Naho 1:1",
			"ናሆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (gmv)", () => {
		assert.equal(p.parse("Imbaaqo Tinbite 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ኢምባቆ ቲንቢቴ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Im 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ኢም 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (gmv)", () => {
		const samples = [
			"Imbaaqo Tinbite 1:1",
			"ኢምባቆ ቲንቢቴ 1:1",
			"Im 1:1",
			"ኢም 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (gmv)", () => {
		assert.equal(p.parse("Sofonaasa Tinbite 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ሶፎናሳ ቲንቢቴ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofo 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ሶፎ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (gmv)", () => {
		const samples = [
			"Sofonaasa Tinbite 1:1",
			"ሶፎናሳ ቲንቢቴ 1:1",
			"Sofo 1:1",
			"ሶፎ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (gmv)", () => {
		assert.equal(p.parse("Hagge Tinbite 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ሃጌ ቲንቢቴ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hagge 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ሃጌ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (gmv)", () => {
		const samples = [
			"Hagge Tinbite 1:1",
			"ሃጌ ቲንቢቴ 1:1",
			"Hagge 1:1",
			"ሃጌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (gmv)", () => {
		assert.equal(p.parse("Zakaraasa Tinbite 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ዛካራሳ ቲንቢቴ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zaka 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ዛካ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (gmv)", () => {
		const samples = [
			"Zakaraasa Tinbite 1:1",
			"ዛካራሳ ቲንቢቴ 1:1",
			"Zaka 1:1",
			"ዛካ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (gmv)", () => {
		assert.equal(p.parse("Milkaasa Tinbite 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ሚልካሳ ቲንቢቴ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mil 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ሚል 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (gmv)", () => {
		const samples = [
			"Milkaasa Tinbite 1:1",
			"ሚልካሳ ቲንቢቴ 1:1",
			"Mil 1:1",
			"ሚል 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gmv)", () => {
		assert.equal(p.parse("Matoosa Mishiraachcho 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ማቶሳ ሚሺራቾ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Maatosa 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mato 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ማቶ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gmv)", () => {
		const samples = [
			"Matoosa Mishiraachcho 1:1",
			"ማቶሳ ሚሺራቾ 1:1",
			"Maatosa 1:1",
			"Mato 1:1",
			"ማቶ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gmv)", () => {
		assert.equal(p.parse("Marqoosa Mishiraachcho 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marqqossa 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ማርቆሳ ሚሺራቾ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ማር 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gmv)", () => {
		const samples = [
			"Marqoosa Mishiraachcho 1:1",
			"Marqqossa 1:1",
			"ማርቆሳ ሚሺራቾ 1:1",
			"Mar 1:1",
			"ማር 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gmv)", () => {
		assert.equal(p.parse("Luqaasa Mishiraachcho 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luqaassa 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ሉቃሳ ሚሺራቾ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luqa 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ሉቃ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gmv)", () => {
		const samples = [
			"Luqaasa Mishiraachcho 1:1",
			"Luqaassa 1:1",
			"ሉቃሳ ሚሺራቾ 1:1",
			"Luqa 1:1",
			"ሉቃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gmv)", () => {
		assert.equal(p.parse("1Yohannisa Kiita 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ዮሃኒሳ ኪታ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Yoha 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ዮሃ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yanisa 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yanisa 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gmv)", () => {
		const samples = [
			"1Yohannisa Kiita 1:1",
			"1ዮሃኒሳ ኪታ 1:1",
			"1Yoha 1:1",
			"1ዮሃ 1:1",
			"1 Yanisa 1:1",
			"1. Yanisa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gmv)", () => {
		assert.equal(p.parse("2Yohannisa Kiita 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ዮሃኒሳ ኪታ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Yoha 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ዮሃ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yanisa 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yanisa 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gmv)", () => {
		const samples = [
			"2Yohannisa Kiita 1:1",
			"2ዮሃኒሳ ኪታ 1:1",
			"2Yoha 1:1",
			"2ዮሃ 1:1",
			"2 Yanisa 1:1",
			"2. Yanisa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gmv)", () => {
		assert.equal(p.parse("3Yohannisa Kiita 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yanisa 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ዮሃኒሳ ኪታ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Yoha 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ዮሃ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gmv)", () => {
		const samples = [
			"3Yohannisa Kiita 1:1",
			"3 Yanisa 1:1",
			"3ዮሃኒሳ ኪታ 1:1",
			"3Yoha 1:1",
			"3ዮሃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gmv)", () => {
		assert.equal(p.parse("Yohannisa Mishiraachcho 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yanisa Mishiracho 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ዮሃኒሳ ሚሺራቾ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoha 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ዮሃ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (gmv)", () => {
		const samples = [
			"Yohannisa Mishiraachcho 1:1",
			"Yanisa Mishiracho 1:1",
			"ዮሃኒሳ ሚሺራቾ 1:1",
			"Yoha 1:1",
			"ዮሃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gmv)", () => {
		assert.equal(p.parse("Kitetidayta Ootho 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hawaareta Ooso 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ሃዋሬታ ኦሶ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Hawa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ሃዋ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gmv)", () => {
		const samples = [
			"Kitetidayta Ootho 1:1",
			"Hawaareta Ooso 1:1",
			"ሃዋሬታ ኦሶ 1:1",
			"Hawa 1:1",
			"ሃዋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gmv)", () => {
		assert.equal(p.parse("Oroome Asaas 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ኦሮሜ ኣሳስ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roome 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Oro 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ኦሮ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gmv)", () => {
		const samples = [
			"Oroome Asaas 1:1",
			"ኦሮሜ ኣሳስ 1:1",
			"Roome 1:1",
			"Oro 1:1",
			"ኦሮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gmv)", () => {
		assert.equal(p.parse("1 Qoronttosa 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Qoronttosa 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Qorontoose Asaas 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ቆሮንቶሴ ኣሳስ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Qoro 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ቆሮ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gmv)", () => {
		const samples = [
			"1 Qoronttosa 1:1",
			"1. Qoronttosa 1:1",
			"1Qorontoose Asaas 1:1",
			"1ቆሮንቶሴ ኣሳስ 1:1",
			"1Qoro 1:1",
			"1ቆሮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gmv)", () => {
		assert.equal(p.parse("2 Qoronttosa 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Qoronttosa 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Qorontoose Asaas 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ቆሮንቶሴ ኣሳስ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Qoro 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ቆሮ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gmv)", () => {
		const samples = [
			"2 Qoronttosa 1:1",
			"2. Qoronttosa 1:1",
			"2Qorontoose Asaas 1:1",
			"2ቆሮንቶሴ ኣሳስ 1:1",
			"2Qoro 1:1",
			"2ቆሮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gmv)", () => {
		assert.equal(p.parse("Qolasiyaase Asaas 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Qolasiyasen 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ቆላሲያሴ ኣሳስ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Qola 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ቆላ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (gmv)", () => {
		const samples = [
			"Qolasiyaase Asaas 1:1",
			"Qolasiyasen 1:1",
			"ቆላሲያሴ ኣሳስ 1:1",
			"Qola 1:1",
			"ቆላ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gmv)", () => {
		assert.equal(p.parse("Galatiya Asaas 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gelatiyan 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ጋላቲያ ኣሳስ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gala 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ጋላ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gmv)", () => {
		const samples = [
			"Galatiya Asaas 1:1",
			"Gelatiyan 1:1",
			"ጋላቲያ ኣሳስ 1:1",
			"Gala 1:1",
			"ጋላ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gmv)", () => {
		assert.equal(p.parse("Efesoone Asaas 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesoone 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ኤፌሶኔ ኣሳስ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ኤፌ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gmv)", () => {
		const samples = [
			"Efesoone Asaas 1:1",
			"Efesoone 1:1",
			"ኤፌሶኔ ኣሳስ 1:1",
			"Efe 1:1",
			"ኤፌ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gmv)", () => {
		assert.equal(p.parse("Piliphisiyoose Asaas 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Piliphisiyosa 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ፒሊጲሲዮሴ ኣሳስ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pili 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ፒሊ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gmv)", () => {
		const samples = [
			"Piliphisiyoose Asaas 1:1",
			"Piliphisiyosa 1:1",
			"ፒሊጲሲዮሴ ኣሳስ 1:1",
			"Pili 1:1",
			"ፒሊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gmv)", () => {
		assert.equal(p.parse("1 Teslonqqe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Teslonqqe 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tasolonqe Asaas 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ታሶሎንቄ ኣሳስ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Taso 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ታሶ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gmv)", () => {
		const samples = [
			"1 Teslonqqe 1:1",
			"1. Teslonqqe 1:1",
			"1Tasolonqe Asaas 1:1",
			"1ታሶሎንቄ ኣሳስ 1:1",
			"1Taso 1:1",
			"1ታሶ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gmv)", () => {
		assert.equal(p.parse("2 Teslonqqe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Teslonqqe 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tasolonqe Asaas 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ታሶሎንቄ ኣሳስ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Taso 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ታሶ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gmv)", () => {
		const samples = [
			"2 Teslonqqe 1:1",
			"2. Teslonqqe 1:1",
			"2Tasolonqe Asaas 1:1",
			"2ታሶሎንቄ ኣሳስ 1:1",
			"2Taso 1:1",
			"2ታሶ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gmv)", () => {
		assert.equal(p.parse("1 Ximttoossa 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Ximttoossa 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ximtoosas 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ጺምቶሳስ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Xim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ጺም 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gmv)", () => {
		const samples = [
			"1 Ximttoossa 1:1",
			"1. Ximttoossa 1:1",
			"1Ximtoosas 1:1",
			"1ጺምቶሳስ 1:1",
			"1Xim 1:1",
			"1ጺም 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gmv)", () => {
		assert.equal(p.parse("2 Ximttoossa 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Ximttoossa 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ximtoosas 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ጺምቶሳስ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Xim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ጺም 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gmv)", () => {
		const samples = [
			"2 Ximttoossa 1:1",
			"2. Ximttoossa 1:1",
			"2Ximtoosas 1:1",
			"2ጺምቶሳስ 1:1",
			"2Xim 1:1",
			"2ጺም 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gmv)", () => {
		assert.equal(p.parse("Titoosas 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titosas 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ቲቶሳስ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ቲቶ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gmv)", () => {
		const samples = [
			"Titoosas 1:1",
			"Titosas 1:1",
			"Tito 1:1",
			"ቲቶሳስ 1:1",
			"ቲቶ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gmv)", () => {
		assert.equal(p.parse("Pillimona 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pilmoonas 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ፒልሞናስ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pilm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ፒልም 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gmv)", () => {
		const samples = [
			"Pillimona 1:1",
			"Pilmoonas 1:1",
			"ፒልሞናስ 1:1",
			"Pilm 1:1",
			"ፒልም 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gmv)", () => {
		assert.equal(p.parse("Ibraawe Asaas 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ኢብራዌ ኣሳስ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibirawe 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ib 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ኢብ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gmv)", () => {
		const samples = [
			"Ibraawe Asaas 1:1",
			"ኢብራዌ ኣሳስ 1:1",
			"Ibirawe 1:1",
			"Ib 1:1",
			"ኢብ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gmv)", () => {
		assert.equal(p.parse("Yaaqoobe Kiita 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaqobeppe 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ያቆቤ ኪታ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaaqo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ያቆ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gmv)", () => {
		const samples = [
			"Yaaqoobe Kiita 1:1",
			"Yaqobeppe 1:1",
			"ያቆቤ ኪታ 1:1",
			"Yaaqo 1:1",
			"ያቆ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gmv)", () => {
		assert.equal(p.parse("1 Phixxirosa 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Phixxirosa 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Phexroosa Kiita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ጴጽሮሳ ኪታ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Phex 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ጴጽ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gmv)", () => {
		const samples = [
			"1 Phixxirosa 1:1",
			"1. Phixxirosa 1:1",
			"1Phexroosa Kiita 1:1",
			"1ጴጽሮሳ ኪታ 1:1",
			"1Phex 1:1",
			"1ጴጽ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gmv)", () => {
		assert.equal(p.parse("2 Phixxirosa 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Phixxirosa 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Phexroosa Kiita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ጴጽሮሳ ኪታ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Phex 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ጴጽ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gmv)", () => {
		const samples = [
			"2 Phixxirosa 1:1",
			"2. Phixxirosa 1:1",
			"2Phexroosa Kiita 1:1",
			"2ጴጽሮሳ ኪታ 1:1",
			"2Phex 1:1",
			"2ጴጽ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gmv)", () => {
		assert.equal(p.parse("Yuhuda Kiita 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Ayhude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ዩሁዳ ኪታ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuhu 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ዩሁ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gmv)", () => {
		const samples = [
			"Yuhuda Kiita 1:1",
			"Ayhude 1:1",
			"ዩሁዳ ኪታ 1:1",
			"Yuhu 1:1",
			"ዩሁ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (gmv)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gmv)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yohannisa Kiita - 3Yohannisa Kiita").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yohannisa Kiita – 3Yohannisa Kiita").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Yohannisa Kiita — 3Yohannisa Kiita").osis(), "1John.1-3John.1");
	});
});
