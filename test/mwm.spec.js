import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mwm.js";

describe("Localized book Gen (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (mwm)", () => {
		assert.equal(p.parse("Ta Kəla gír yá̰a̰ gə̄ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ta Kəla 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Tkg 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (mwm)", () => {
		const samples = [
			"Ta Kəla gír yá̰a̰ gə̄ 1:1",
			"Ta Kəla 1:1",
			"Tkg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (mwm)", () => {
		assert.equal(p.parse("Ɓesə̄ Bel 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (mwm)", () => {
		const samples = [
			"Ɓesə̄ Bel 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (mwm)", () => {
		assert.equal(p.parse("Ndū najə̄ yā Ngán Lebi gə̄ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lebi Gə̄ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Leb 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (mwm)", () => {
		const samples = [
			"Ndū najə̄ yā Ngán Lebi gə̄ 1:1",
			"Lebi Gə̄ 1:1",
			"Leb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (mwm)", () => {
		assert.equal(p.parse("Tə́da kutə Ngán Israel gə̄ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Tə́da 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (mwm)", () => {
		const samples = [
			"Tə́da kutə Ngán Israel gə̄ 1:1",
			"Tə́da 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (mwm)", () => {
		assert.equal(p.parse("Jeju Kə́ Ngōn̄ Sirak 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sirak 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (mwm)", () => {
		const samples = [
			"Jeju Kə́ Ngōn̄ Sirak 1:1",
			"Sirak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (mwm)", () => {
		assert.equal(p.parse("Kum kedə̄ 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (mwm)", () => {
		const samples = [
			"Kum kedə̄ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ Nōō rɔ̄ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Nōō rɔ̄ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (mwm)", () => {
		const samples = [
			"Makətūbə̄ Nōō rɔ̄ 1:1",
			"Nōō rɔ̄ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ Yá̰a̰ gə̄ kə́ Jeju teē kum Ja̰a̰ dɔ tə́ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Jeju Teē Kum Ja̰a̰ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Yá̰Jt 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mwm)", () => {
		const samples = [
			"Makətūbə̄ Yá̰a̰ gə̄ kə́ Jeju teē kum Ja̰a̰ dɔ tə́ 1:1",
			"Jeju Teē Kum Ja̰a̰ 1:1",
			"Yá̰Jt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (mwm)", () => {
		assert.equal(p.parse("Teē Ngán Israel gə̄ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Teē 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (mwm)", () => {
		const samples = [
			"Teē Ngán Israel gə̄ 1:1",
			"Teē 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (mwm)", () => {
		assert.equal(p.parse("Ndū Najə̄ kə́ nge ko̰ jōó 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ndū Najə̄ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ndū 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (mwm)", () => {
		const samples = [
			"Ndū Najə̄ kə́ nge ko̰ jōó 1:1",
			"Ndū Najə̄ 1:1",
			"Ndū 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Jojue 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jojue 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joj 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Jojue 1:1",
			"Jojue 1:1",
			"Joj 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Ngé Sarya gə̄ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ngé Sarya 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Sar 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Ngé Sarya gə̄ 1:1",
			"Ngé Sarya 1:1",
			"Sar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Rutə 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rutə 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Rutə 1:1",
			"Rutə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Ijai 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ijai 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ij 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Ijai 1:1",
			"Ijai 1:1",
			"Ij 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ kə́ ta kəga dɔ yā Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (mwm)", () => {
		const samples = [
			"Makətūbə̄ kə́ ta kəga dɔ yā Samuel 1:1",
			"1 Samuel 1:1",
			"1 Sam 1:1",
			"1. Samuel 1:1",
			"1. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ kə́ nge ko̰ jōó yā Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (mwm)", () => {
		const samples = [
			"Makətūbə̄ kə́ nge ko̰ jōó yā Samuel 1:1",
			"2 Samuel 1:1",
			"2 Sam 1:1",
			"2. Samuel 1:1",
			"2. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ kə́ ta kəga dɔ yā Mban̄g gə̄ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Mban̄g Gə̄ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Mba 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Mban̄g Gə̄ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Mba 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (mwm)", () => {
		const samples = [
			"Makətūbə̄ kə́ ta kəga dɔ yā Mban̄g gə̄ 1:1",
			"1 Mban̄g Gə̄ 1:1",
			"1 Mba 1:1",
			"1. Mban̄g Gə̄ 1:1",
			"1. Mba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ kə́ nge ko̰ jōó yā Mban̄g gə̄ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Mban̄g 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Mba 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Mban̄g 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Mba 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (mwm)", () => {
		const samples = [
			"Makətūbə̄ kə́ nge ko̰ jōó yā Mban̄g gə̄ 1:1",
			"2 Mban̄g 1:1",
			"2 Mba 1:1",
			"2. Mban̄g 1:1",
			"2. Mba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ kə́ ta kəga dɔ kə́ dɔ Yá̰a̰ gə̄ ń rāān̄ yá̰á̰ tə́ ní 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Yá̰a̰ Gə̄ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Yá̰a̰ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Yá̰a̰ Gə̄ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Yá̰a̰ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (mwm)", () => {
		const samples = [
			"Makətūbə̄ kə́ ta kəga dɔ kə́ dɔ Yá̰a̰ gə̄ ń rāān̄ yá̰á̰ tə́ ní 1:1",
			"1 Yá̰a̰ Gə̄ 1:1",
			"1 Yá̰a̰ 1:1",
			"1. Yá̰a̰ Gə̄ 1:1",
			"1. Yá̰a̰ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ kə́ nge ko̰ jōó kə́ dɔ Yá̰a̰ gə̄ ń rāān̄ yá̰á̰ tə́ ní 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Yá̰a̰ Gə̄ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Yá̰a̰ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Yá̰a̰ Gə̄ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Yá̰a̰ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (mwm)", () => {
		const samples = [
			"Makətūbə̄ kə́ nge ko̰ jōó kə́ dɔ Yá̰a̰ gə̄ ń rāān̄ yá̰á̰ tə́ ní 1:1",
			"2 Yá̰a̰ Gə̄ 1:1",
			"2 Yá̰a̰ 1:1",
			"2. Yá̰a̰ Gə̄ 1:1",
			"2. Yá̰a̰ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Esdras 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esdras 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Esdras 1:1",
			"Esdras 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Nehemi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemi 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Nehemi 1:1",
			"Nehemi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Job 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (mwm)", () => {
		assert.equal(p.parse("Ndɔ̄ȳ yā Ajariya 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (mwm)", () => {
		const samples = [
			"Ndɔ̄ȳ yā Ajariya 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (mwm)", () => {
		assert.equal(p.parse("Gōsə̄ najə̄ gə̄ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Gōsə̄ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Gōs 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (mwm)", () => {
		const samples = [
			"Gōsə̄ najə̄ gə̄ 1:1",
			"Gōsə̄ 1:1",
			"Gōs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Kohelet 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kohelet 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Kohelet 1:1",
			"Kohelet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (mwm)", () => {
		assert.equal(p.parse("Pā Yā Balsáá Kə́ Mətá Gə̄ 3 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Pā yā balsáá kə́ mətá gə̄ 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (mwm)", () => {
		const samples = [
			"Pā Yā Balsáá Kə́ Mətá Gə̄ 3 1:1",
			"Pā yā balsáá kə́ mətá gə̄ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (mwm)", () => {
		assert.equal(p.parse("Pā kə́ majə tɔȳ pā gə̄ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Pā kə́ majə 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (mwm)", () => {
		const samples = [
			"Pā kə́ majə tɔȳ pā gə̄ 1:1",
			"Pā kə́ majə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ Pā gə̄ kə́ yā tɔ̄yń Nə́ɓā 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Pā Gə̄ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Pā 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (mwm)", () => {
		const samples = [
			"Makətūbə̄ Pā gə̄ kə́ yā tɔ̄yń Nə́ɓā 1:1",
			"Pā Gə̄ 1:1",
			"Pā 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (mwm)", () => {
		assert.equal(p.parse("Jeremi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (mwm)", () => {
		const samples = [
			"Jeremi 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Ejekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ejekiel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eje 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Ejekiel 1:1",
			"Ejekiel 1:1",
			"Eje 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Daniel 1:1",
			"Daniel 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Ojee 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ojee 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Oje 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Ojee 1:1",
			"Ojee 1:1",
			"Oje 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jo 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Joel 1:1",
			"Joel 1:1",
			"Jo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Amos 1:1",
			"Amos 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Abədias 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abədias 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Abədias 1:1",
			"Abədias 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Jonas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jonas 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Jonas 1:1",
			"Jonas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Mise 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mise 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mis 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Mise 1:1",
			"Mise 1:1",
			"Mis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Nahum 1:1",
			"Nahum 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Habakuk 1:1",
			"Habakuk 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Soponi 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Soponi 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sop 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Soponi 1:1",
			"Soponi 1:1",
			"Sop 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Aje 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Aje 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Aje 1:1",
			"Aje 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Jakari 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Jakari 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Jaka 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Jakari 1:1",
			"Jakari 1:1",
			"Jaka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Malasi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malasi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Malasi 1:1",
			"Malasi 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mwm)", () => {
		assert.equal(p.parse("Najə̄ kə́ Majə yā Jeju ń Matiye ndang ní 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matiye 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mwm)", () => {
		const samples = [
			"Najə̄ kə́ Majə yā Jeju ń Matiye ndang ní 1:1",
			"Matiye 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mwm)", () => {
		assert.equal(p.parse("Najə̄ kə́ Majə yā Jeju ń Mark ndang ní 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mwm)", () => {
		const samples = [
			"Najə̄ kə́ Majə yā Jeju ń Mark ndang ní 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mwm)", () => {
		assert.equal(p.parse("Najə̄ kə́ Majə yā Jeju ń Luk ndang ní 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mwm)", () => {
		const samples = [
			"Najə̄ kə́ Majə yā Jeju ń Luk ndang ní 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ kə́ ta kəga dɔ ń Ja̰a̰ ndang ní 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Ja̰a̰ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Ja̰a̰ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Ja̰a̰ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mwm)", () => {
		const samples = [
			"Makətūbə̄ kə́ ta kəga dɔ ń Ja̰a̰ ndang ní 1:1",
			"1Ja̰a̰ 1:1",
			"1 Ja̰a̰ 1:1",
			"1. Ja̰a̰ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ kə́ nge ko̰ jōó ń Ja̰a̰ ndang ní 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Ja̰a̰ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Ja̰a̰ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Ja̰a̰ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mwm)", () => {
		const samples = [
			"Makətūbə̄ kə́ nge ko̰ jōó ń Ja̰a̰ ndang ní 1:1",
			"2Ja̰a̰ 1:1",
			"2 Ja̰a̰ 1:1",
			"2. Ja̰a̰ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ kə́ nge ko̰ mətá ń Ja̰a̰ ndang ní 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Ja̰a̰ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Ja̰a̰ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mwm)", () => {
		const samples = [
			"Makətūbə̄ kə́ nge ko̰ mətá ń Ja̰a̰ ndang ní 1:1",
			"3 Ja̰a̰ 1:1",
			"3Ja̰a̰ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mwm)", () => {
		assert.equal(p.parse("Najə̄ kə́ Majə yā Jeju ń Ja̰a̰ ndang ní 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Ja̰a̰ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mwm)", () => {
		const samples = [
			"Najə̄ kə́ Majə yā Jeju ń Ja̰a̰ ndang ní 1:1",
			"Ja̰a̰ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mwm)", () => {
		assert.equal(p.parse("Kəla rāā Ngámbang kəla gə̄ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kəla Rāā 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kəla 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mwm)", () => {
		const samples = [
			"Kəla rāā Ngámbang kəla gə̄ 1:1",
			"Kəla Rāā 1:1",
			"Kəla 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ ń Pol ndang adə̄ Rom gə̄ ní 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mwm)", () => {
		const samples = [
			"Makətūbə̄ ń Pol ndang adə̄ Rom gə̄ ní 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ kə́ ta kəga dɔ ń Pol ndang adə̄ Korḛntə gə̄ ní 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korḛntə 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korḛntə 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mwm)", () => {
		const samples = [
			"Makətūbə̄ kə́ ta kəga dɔ ń Pol ndang adə̄ Korḛntə gə̄ ní 1:1",
			"1Ko 1:1",
			"1 Korḛntə 1:1",
			"1. Korḛntə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ kə́ nge ko̰ jōó ń Pol ndang adə̄ Korḛntə gə̄ ní 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korḛntə 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korḛntə 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mwm)", () => {
		const samples = [
			"Makətūbə̄ kə́ nge ko̰ jōó ń Pol ndang adə̄ Korḛntə gə̄ ní 1:1",
			"2Ko 1:1",
			"2 Korḛntə 1:1",
			"2. Korḛntə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ ń Pol ndang adə̄ Kolosə gə̄ ní 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosə 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Koloə 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mwm)", () => {
		const samples = [
			"Makətūbə̄ ń Pol ndang adə̄ Kolosə gə̄ ní 1:1",
			"Kolosə 1:1",
			"Koloə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ ń Pol ndang adə̄ Galatə gə̄ ní 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatə 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mwm)", () => {
		const samples = [
			"Makətūbə̄ ń Pol ndang adə̄ Galatə gə̄ ní 1:1",
			"Galatə 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ ń Pol ndang adə̄ Epejə gə̄ ní 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epejə 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ep 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mwm)", () => {
		const samples = [
			"Makətūbə̄ ń Pol ndang adə̄ Epejə gə̄ ní 1:1",
			"Epejə 1:1",
			"Ep 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ ń Pol ndang adə̄ Pilipə gə̄ ní 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pilipə 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mwm)", () => {
		const samples = [
			"Makətūbə̄ ń Pol ndang adə̄ Pilipə gə̄ ní 1:1",
			"Pilipə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ kə́ ta kəga dɔ ń Pol ndang adə̄ Tesalonik gə̄ ní 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonik 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonik 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mwm)", () => {
		const samples = [
			"Makətūbə̄ kə́ ta kəga dɔ ń Pol ndang adə̄ Tesalonik gə̄ ní 1:1",
			"1Tes 1:1",
			"1 Tesalonik 1:1",
			"1. Tesalonik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ kə́ nge ko̰ jōó ń Pol ndang adə̄ Tesalonik gə̄ ní 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonik 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonik 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mwm)", () => {
		const samples = [
			"Makətūbə̄ kə́ nge ko̰ jōó ń Pol ndang adə̄ Tesalonik gə̄ ní 1:1",
			"2Tes 1:1",
			"2 Tesalonik 1:1",
			"2. Tesalonik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ kə́ ta kəga dɔ ń Pol ndang adə̄ Timote ní 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mwm)", () => {
		const samples = [
			"Makətūbə̄ kə́ ta kəga dɔ ń Pol ndang adə̄ Timote ní 1:1",
			"1 Timote 1:1",
			"1 Tim 1:1",
			"1. Timote 1:1",
			"1. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ kə́ nge ko̰ jōó ń Pol ndang adə̄ Timote ní 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mwm)", () => {
		const samples = [
			"Makətūbə̄ kə́ nge ko̰ jōó ń Pol ndang adə̄ Timote ní 1:1",
			"2 Timote 1:1",
			"2 Tim 1:1",
			"2. Timote 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ ń Pol ndang adə̄ Titə ní 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titə 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mwm)", () => {
		const samples = [
			"Makətūbə̄ ń Pol ndang adə̄ Titə ní 1:1",
			"Titə 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ ń Pol ndang adə̄ Pilemo̰ ní 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pilemo̰ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pil 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mwm)", () => {
		const samples = [
			"Makətūbə̄ ń Pol ndang adə̄ Pilemo̰ ní 1:1",
			"Pilemo̰ 1:1",
			"Pil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ kə́ ndang adə̄n̄ Hebəro gə̄ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebəro 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mwm)", () => {
		const samples = [
			"Makətūbə̄ kə́ ndang adə̄n̄ Hebəro gə̄ 1:1",
			"Hebəro 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ ń Jakə ndang ní 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakə 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mwm)", () => {
		const samples = [
			"Makətūbə̄ ń Jakə ndang ní 1:1",
			"Jakə 1:1",
			"Jak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ kə́ ta kəga dɔ ń Piyer ndang ní 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Piyer 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piyer 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mwm)", () => {
		const samples = [
			"Makətūbə̄ kə́ ta kəga dɔ ń Piyer ndang ní 1:1",
			"1Pi 1:1",
			"1 Piyer 1:1",
			"1. Piyer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ kə́ nge ko̰ jōó ń Piyer ndang ní 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Piyer 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piyer 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mwm)", () => {
		const samples = [
			"Makətūbə̄ kə́ nge ko̰ jōó ń Piyer ndang ní 1:1",
			"2Pi 1:1",
			"2 Piyer 1:1",
			"2. Piyer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ ń Jud ndang ní 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mwm)", () => {
		const samples = [
			"Makətūbə̄ ń Jud ndang ní 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (mwm)", () => {
		assert.equal(p.parse("Tobi 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (mwm)", () => {
		const samples = [
			"Tobi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (mwm)", () => {
		assert.equal(p.parse("Juditə 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (mwm)", () => {
		const samples = [
			"Juditə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (mwm)", () => {
		assert.equal(p.parse("Baruk 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (mwm)", () => {
		const samples = [
			"Baruk 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (mwm)", () => {
		assert.equal(p.parse("Sujan 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (mwm)", () => {
		const samples = [
			"Sujan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (mwm)", () => {
		assert.equal(p.parse("1 Makabe Gə̄ 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makabe Gə̄ 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Mak 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (mwm)", () => {
		const samples = [
			"1 Makabe Gə̄ 1:1",
			"1. Makabe Gə̄ 1:1",
			"1Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (mwm)", () => {
		assert.equal(p.parse("2 Makabe Gə̄ 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makabe Gə̄ 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Mak 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (mwm)", () => {
		const samples = [
			"2 Makabe Gə̄ 1:1",
			"2. Makabe Gə̄ 1:1",
			"2Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (mwm)", () => {
		assert.equal(p.parse("Ester kə ta Gərek 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (mwm)", () => {
		const samples = [
			"Ester kə ta Gərek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ester 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Ester 1:1",
			"Ester 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer,Jer (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer,Jer (mwm)", () => {
		assert.equal(p.parse("Makətūbə̄ yā Jeremi 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer,Jer (mwm)", () => {
		const samples = [
			"Makətūbə̄ yā Jeremi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mwm)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mwm)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Makətūbə̄ kə́ ta kəga dɔ ń Ja̰a̰ ndang ní - Makətūbə̄ kə́ nge ko̰ mətá ń Ja̰a̰ ndang ní").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Makətūbə̄ kə́ ta kəga dɔ ń Ja̰a̰ ndang ní – Makətūbə̄ kə́ nge ko̰ mətá ń Ja̰a̰ ndang ní").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Makətūbə̄ kə́ ta kəga dɔ ń Ja̰a̰ ndang ní — Makətūbə̄ kə́ nge ko̰ mətá ń Ja̰a̰ ndang ní").osis(), "1John.1-3John.1");
	});
});
