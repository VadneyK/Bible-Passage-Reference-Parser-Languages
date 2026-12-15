import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/zom.js";

describe("Localized book Gen (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (zom)", () => {
		assert.equal(p.parse("Siemchilbu 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Piancilna 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Piencilna 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Siem. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Pien 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (zom)", () => {
		const samples = [
			"Siemchilbu 1:1",
			"Piancilna 1:1",
			"Piencilna 1:1",
			"Siem. 1:1",
			"Pien 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (zom)", () => {
		assert.equal(p.parse("Paikhiatna 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Peikhietna 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Pawtdohna 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Pawt. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Pei 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (zom)", () => {
		const samples = [
			"Paikhiatna 1:1",
			"Peikhietna 1:1",
			"Pawtdohna 1:1",
			"Pawt. 1:1",
			"Pei 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (zom)", () => {
		assert.equal(p.parse("Siampi Laibu 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Siempu Laibu 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Siempudan 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Siempu. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Siem 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (zom)", () => {
		const samples = [
			"Siampi Laibu 1:1",
			"Siempu Laibu 1:1",
			"Siempudan 1:1",
			"Siempu. 1:1",
			"Siem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (zom)", () => {
		assert.equal(p.parse("Gamlah Vana 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kisimnabu 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Misimna 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kisim. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Gam 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (zom)", () => {
		const samples = [
			"Gamlah Vana 1:1",
			"Kisimnabu 1:1",
			"Misimna 1:1",
			"Kisim. 1:1",
			"Gam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (zom)", () => {
		assert.equal(p.parse("Tamlawhna 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kaa La 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kaala. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kaala 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kaa 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (zom)", () => {
		const samples = [
			"Tamlawhna 1:1",
			"Kaa La 1:1",
			"Kaala. 1:1",
			"Kaala 1:1",
			"Kaa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (zom)", () => {
		assert.equal(p.parse("Kilaakna 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Kihilna 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Kilahna 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Kihil. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Kln 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (zom)", () => {
		const samples = [
			"Kilaakna 1:1",
			"Kihilna 1:1",
			"Kilahna 1:1",
			"Kihil. 1:1",
			"Kln 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (zom)", () => {
		assert.equal(p.parse("Thupiakkikna 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Danpiehnina 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Thuhilkiana 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Danp. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Thkna 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (zom)", () => {
		const samples = [
			"Thupiakkikna 1:1",
			"Danpiehnina 1:1",
			"Thuhilkiana 1:1",
			"Danp. 1:1",
			"Thkna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (zom)", () => {
		assert.equal(p.parse("Joshua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (zom)", () => {
		const samples = [
			"Joshua 1:1",
			"Josh. 1:1",
			"Josh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (zom)", () => {
		assert.equal(p.parse("Thukhente 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Vaihawmte 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Thkn 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Vai. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (zom)", () => {
		const samples = [
			"Thukhente 1:1",
			"Vaihawmte 1:1",
			"Thkn 1:1",
			"Vai. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (zom)", () => {
		assert.equal(p.parse("Ruth. 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (zom)", () => {
		const samples = [
			"Ruth. 1:1",
			"Ruth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (zom)", () => {
		assert.equal(p.parse("Isaiah 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isai. 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isai 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (zom)", () => {
		const samples = [
			"Isaiah 1:1",
			"Isai. 1:1",
			"Isai 1:1",
			"Isa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (zom)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (zom)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1 Sam. 1:1",
			"1. Samuel 1:1",
			"1. Sam. 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (zom)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (zom)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2 Sam. 1:1",
			"2. Samuel 1:1",
			"2. Sam. 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (zom)", () => {
		assert.equal(p.parse("1 Kumpite 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Leengte 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Leeng. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kumpite 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Leengte 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Leeng. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kum 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (zom)", () => {
		const samples = [
			"1 Kumpite 1:1",
			"1 Leengte 1:1",
			"1 Leeng. 1:1",
			"1. Kumpite 1:1",
			"1. Leengte 1:1",
			"1. Leeng. 1:1",
			"1Kum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (zom)", () => {
		assert.equal(p.parse("2 Kumpite 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Leengte 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Leeng. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kumpite 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Leengte 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Leeng. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kum 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (zom)", () => {
		const samples = [
			"2 Kumpite 1:1",
			"2 Leengte 1:1",
			"2 Leeng. 1:1",
			"2. Kumpite 1:1",
			"2. Leengte 1:1",
			"2. Leeng. 1:1",
			"2Kum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (zom)", () => {
		assert.equal(p.parse("1 Khang Tangthu 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Khangthute 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Khang. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Khang Tangthu 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Khangthute 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Khang. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Khg 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (zom)", () => {
		const samples = [
			"1 Khang Tangthu 1:1",
			"1 Khangthute 1:1",
			"1 Khang. 1:1",
			"1. Khang Tangthu 1:1",
			"1. Khangthute 1:1",
			"1. Khang. 1:1",
			"1Khg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (zom)", () => {
		assert.equal(p.parse("2 Khang Tangthu 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Khangthute 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Khang. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Khang Tangthu 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Khangthute 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Khang. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Khg 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (zom)", () => {
		const samples = [
			"2 Khang Tangthu 1:1",
			"2 Khangthute 1:1",
			"2 Khang. 1:1",
			"2. Khang Tangthu 1:1",
			"2. Khangthute 1:1",
			"2. Khang. 1:1",
			"2Khg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (zom)", () => {
		assert.equal(p.parse("Ezr. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (zom)", () => {
		const samples = [
			"Ezr. 1:1",
			"Ezra 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (zom)", () => {
		assert.equal(p.parse("Nehemiah 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh. 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (zom)", () => {
		const samples = [
			"Nehemiah 1:1",
			"Neh. 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (zom)", () => {
		assert.equal(p.parse("Esther 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est. 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (zom)", () => {
		const samples = [
			"Esther 1:1",
			"Est. 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (zom)", () => {
		assert.equal(p.parse("Job. 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (zom)", () => {
		const samples = [
			"Job. 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (zom)", () => {
		assert.equal(p.parse("Phatna-late 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Lapite 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Late. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Late 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (zom)", () => {
		const samples = [
			"Phatna-late 1:1",
			"Lapite 1:1",
			"Late. 1:1",
			"Late 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (zom)", () => {
		assert.equal(p.parse("Paunakte 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Thupilte 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Paunah 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Thu. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Pau 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (zom)", () => {
		const samples = [
			"Paunakte 1:1",
			"Thupilte 1:1",
			"Paunah 1:1",
			"Thu. 1:1",
			"Pau 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (zom)", () => {
		assert.equal(p.parse("Thuhilhna 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Thugenpa 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Thuhilna 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Thug. 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Thna 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (zom)", () => {
		const samples = [
			"Thuhilhna 1:1",
			"Thugenpa 1:1",
			"Thuhilna 1:1",
			"Thug. 1:1",
			"Thna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (zom)", () => {
		assert.equal(p.parse("Zailate’ Zaila 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Solomon la 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Solo 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Sol 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (zom)", () => {
		const samples = [
			"Zailate’ Zaila 1:1",
			"Solomon la 1:1",
			"Solo 1:1",
			"Sol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (zom)", () => {
		assert.equal(p.parse("Jeremiah 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (zom)", () => {
		const samples = [
			"Jeremiah 1:1",
			"Jer. 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (zom)", () => {
		assert.equal(p.parse("Ezekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezk 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (zom)", () => {
		const samples = [
			"Ezekiel 1:1",
			"Ezek. 1:1",
			"Ezk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (zom)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (zom)", () => {
		const samples = [
			"Daniel 1:1",
			"Dan. 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (zom)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos. 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (zom)", () => {
		const samples = [
			"Hosea 1:1",
			"Hos. 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (zom)", () => {
		assert.equal(p.parse("Joel. 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (zom)", () => {
		const samples = [
			"Joel. 1:1",
			"Joel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (zom)", () => {
		assert.equal(p.parse("Amos. 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (zom)", () => {
		const samples = [
			"Amos. 1:1",
			"Amos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (zom)", () => {
		assert.equal(p.parse("Obadiah 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (zom)", () => {
		const samples = [
			"Obadiah 1:1",
			"Obad. 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (zom)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (zom)", () => {
		const samples = [
			"Jonah 1:1",
			"Jon. 1:1",
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (zom)", () => {
		assert.equal(p.parse("Micah 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mik. 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (zom)", () => {
		const samples = [
			"Micah 1:1",
			"Mik. 1:1",
			"Mika 1:1",
			"Mic 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (zom)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (zom)", () => {
		const samples = [
			"Nahum 1:1",
			"Nah. 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (zom)", () => {
		assert.equal(p.parse("Habakkuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Haba. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (zom)", () => {
		const samples = [
			"Habakkuk 1:1",
			"Habakuk 1:1",
			"Haba. 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (zom)", () => {
		assert.equal(p.parse("Zephaniah 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph. 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (zom)", () => {
		const samples = [
			"Zephaniah 1:1",
			"Zeph. 1:1",
			"Zeph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (zom)", () => {
		assert.equal(p.parse("Haggai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag. 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (zom)", () => {
		const samples = [
			"Haggai 1:1",
			"Hag. 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (zom)", () => {
		assert.equal(p.parse("Zechariah 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zekariah 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zek. 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (zom)", () => {
		const samples = [
			"Zechariah 1:1",
			"Zekariah 1:1",
			"Zech 1:1",
			"Zek. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (zom)", () => {
		assert.equal(p.parse("Malachi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malakhi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mala. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (zom)", () => {
		const samples = [
			"Malachi 1:1",
			"Malakhi 1:1",
			"Malaki 1:1",
			"Mala. 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (zom)", () => {
		assert.equal(p.parse("Matthew 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mathiu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (zom)", () => {
		const samples = [
			"Matthew 1:1",
			"Mathiu 1:1",
			"Mat. 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (zom)", () => {
		assert.equal(p.parse("Mak. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (zom)", () => {
		const samples = [
			"Mak. 1:1",
			"Mark 1:1",
			"Mak 1:1",
			"Mrk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (zom)", () => {
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (zom)", () => {
		const samples = [
			"Luk. 1:1",
			"Luke 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (zom)", () => {
		assert.equal(p.parse("1Jhn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Johan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jn. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jn. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (zom)", () => {
		const samples = [
			"1Jhn 1:1",
			"1 Johan 1:1",
			"1 John 1:1",
			"1 Jn. 1:1",
			"1. Johan 1:1",
			"1. John 1:1",
			"1. Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (zom)", () => {
		assert.equal(p.parse("2Jhn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Johan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jn. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jn. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (zom)", () => {
		const samples = [
			"2Jhn 1:1",
			"2 Johan 1:1",
			"2 John 1:1",
			"2 Jn. 1:1",
			"2. Johan 1:1",
			"2. John 1:1",
			"2. Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (zom)", () => {
		assert.equal(p.parse("3 Johan 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jn. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jhn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (zom)", () => {
		const samples = [
			"3 Johan 1:1",
			"3 John 1:1",
			"3 Jn. 1:1",
			"3Jhn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (zom)", () => {
		assert.equal(p.parse("Johan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jhn 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (zom)", () => {
		const samples = [
			"Johan 1:1",
			"John 1:1",
			"Jhn 1:1",
			"Jn. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (zom)", () => {
		assert.equal(p.parse("Sawltahte 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Nasepte 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Nasep. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Sawl 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (zom)", () => {
		const samples = [
			"Sawltahte 1:1",
			"Nasepte 1:1",
			"Nasep. 1:1",
			"Sawl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (zom)", () => {
		assert.equal(p.parse("Rome-te 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (zom)", () => {
		const samples = [
			"Rome-te 1:1",
			"Rom. 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (zom)", () => {
		assert.equal(p.parse("1 Corinth-te 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Corinth 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korinth 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinth-te 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Corinth 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korinth 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (zom)", () => {
		const samples = [
			"1 Corinth-te 1:1",
			"1 Corinth 1:1",
			"1 Korinth 1:1",
			"1 Kor. 1:1",
			"1. Corinth-te 1:1",
			"1. Corinth 1:1",
			"1. Korinth 1:1",
			"1. Kor. 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (zom)", () => {
		assert.equal(p.parse("2 Corinth-te 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Corinth 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korinth 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinth-te 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Corinth 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korinth 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (zom)", () => {
		const samples = [
			"2 Corinth-te 1:1",
			"2 Corinth 1:1",
			"2 Korinth 1:1",
			"2 Kor. 1:1",
			"2. Corinth-te 1:1",
			"2. Corinth 1:1",
			"2. Korinth 1:1",
			"2. Kor. 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (zom)", () => {
		assert.equal(p.parse("Colosse-te 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolossa 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolo. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (zom)", () => {
		const samples = [
			"Colosse-te 1:1",
			"Kolossa 1:1",
			"Kolo. 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (zom)", () => {
		assert.equal(p.parse("Galatia-te 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (zom)", () => {
		const samples = [
			"Galatia-te 1:1",
			"Galatia 1:1",
			"Gal. 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (zom)", () => {
		assert.equal(p.parse("Ephesus-te 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ephesa-te 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ephesa 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (zom)", () => {
		const samples = [
			"Ephesus-te 1:1",
			"Ephesa-te 1:1",
			"Ephesa 1:1",
			"Eph. 1:1",
			"Eph 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (zom)", () => {
		assert.equal(p.parse("Philippi-te 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Philippi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (zom)", () => {
		const samples = [
			"Philippi-te 1:1",
			"Philippi 1:1",
			"Phil. 1:1",
			"Phil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (zom)", () => {
		assert.equal(p.parse("1 Thesalonica-te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thessalonica 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thessalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Thes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thesalonica-te 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessalonica 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thessalonika 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Thes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (zom)", () => {
		const samples = [
			"1 Thesalonica-te 1:1",
			"1 Thessalonica 1:1",
			"1 Thessalonika 1:1",
			"1 Thes. 1:1",
			"1. Thesalonica-te 1:1",
			"1. Thessalonica 1:1",
			"1. Thessalonika 1:1",
			"1. Thes. 1:1",
			"1Thes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (zom)", () => {
		assert.equal(p.parse("2 Thesalonica-te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thessalonica 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thessalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Thes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thesalonica-te 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessalonica 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thessalonika 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Thes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (zom)", () => {
		const samples = [
			"2 Thesalonica-te 1:1",
			"2 Thessalonica 1:1",
			"2 Thessalonika 1:1",
			"2 Thes. 1:1",
			"2. Thesalonica-te 1:1",
			"2. Thessalonica 1:1",
			"2. Thessalonika 1:1",
			"2. Thes. 1:1",
			"2Thes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (zom)", () => {
		assert.equal(p.parse("1 Timothi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timothy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothi 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timothy 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (zom)", () => {
		const samples = [
			"1 Timothi 1:1",
			"1 Timothy 1:1",
			"1 Tim. 1:1",
			"1. Timothi 1:1",
			"1. Timothy 1:1",
			"1. Tim. 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (zom)", () => {
		assert.equal(p.parse("2 Timothi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timothy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timothy 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (zom)", () => {
		const samples = [
			"2 Timothi 1:1",
			"2 Timothy 1:1",
			"2 Tim. 1:1",
			"2. Timothi 1:1",
			"2. Timothy 1:1",
			"2. Tim. 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (zom)", () => {
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tita 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titu 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (zom)", () => {
		const samples = [
			"Titus 1:1",
			"Tit. 1:1",
			"Tita 1:1",
			"Titu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (zom)", () => {
		assert.equal(p.parse("Philemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phile. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (zom)", () => {
		const samples = [
			"Philemon 1:1",
			"Phile. 1:1",
			"Phm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (zom)", () => {
		assert.equal(p.parse("Hebrews 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrute 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrew 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (zom)", () => {
		const samples = [
			"Hebrews 1:1",
			"Hebrute 1:1",
			"Hebrew 1:1",
			"Heb. 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (zom)", () => {
		assert.equal(p.parse("Jakob 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("James 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (zom)", () => {
		const samples = [
			"Jakob 1:1",
			"James 1:1",
			"Jak. 1:1",
			"Jas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (zom)", () => {
		assert.equal(p.parse("1 Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peter 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (zom)", () => {
		const samples = [
			"1 Peter 1:1",
			"1 Pet. 1:1",
			"1. Peter 1:1",
			"1. Pet. 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (zom)", () => {
		assert.equal(p.parse("2 Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peter 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (zom)", () => {
		const samples = [
			"2 Peter 1:1",
			"2 Pet. 1:1",
			"2. Peter 1:1",
			"2. Pet. 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (zom)", () => {
		assert.equal(p.parse("Jud. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (zom)", () => {
		const samples = [
			"Jud. 1:1",
			"Juda 1:1",
			"Jude 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (zom)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (zom)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (zom)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (zom)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jhn - 3 Johan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jhn – 3 Johan").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jhn — 3 Johan").osis(), "1John.1-3John.1");
	});
});
