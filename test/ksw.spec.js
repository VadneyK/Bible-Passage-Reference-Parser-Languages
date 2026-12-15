import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ksw.js";

describe("Localized book Gen (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤမိၤရှ့အခီၣ်ထံးတဘ့ၣ်. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("လံာ်တၢ်ကဲထီၣ်အခီၣ်ထံး 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ကဲထီၣ်. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("၁မိၤ. 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (ksw)", () => {
		const samples = [
			"လံာ်စီၤမိၤရှ့အခီၣ်ထံးတဘ့ၣ်. 1:1",
			"လံာ်တၢ်ကဲထီၣ်အခီၣ်ထံး 1:1",
			"ကဲထီၣ်. 1:1",
			"၁မိၤ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤမိၤရှ့ခံဘ့ၣ်တဘ့ၣ်. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("လံာ်တၢ်ဟးထီၣ်ကွံာ် 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ဟးထီၣ်. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("၂မိၤ. 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (ksw)", () => {
		const samples = [
			"လံာ်စီၤမိၤရှ့ခံဘ့ၣ်တဘ့ၣ်. 1:1",
			"လံာ်တၢ်ဟးထီၣ်ကွံာ် 1:1",
			"ဟးထီၣ်. 1:1",
			"၂မိၤ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤမိၤရှ့သၢဘ့ၣ်တဘ့ၣ်. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("လံာ်တၢ်ဘူၣ်ထီၣ်ဘါထီၣ် 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ဘူၣ်ဘါ. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("၃မိၤ. 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (ksw)", () => {
		const samples = [
			"လံာ်စီၤမိၤရှ့သၢဘ့ၣ်တဘ့ၣ်. 1:1",
			"လံာ်တၢ်ဘူၣ်ထီၣ်ဘါထီၣ် 1:1",
			"ဘူၣ်ဘါ. 1:1",
			"၃မိၤ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤမိၤရှ့လွံၢ်ဘ့ၣ်တဘ့ၣ်. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("လံာ်တၢ်ဂံၢ် 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("တၢ်ဂံၢ်. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("၄မိၤ. 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (ksw)", () => {
		const samples = [
			"လံာ်စီၤမိၤရှ့လွံၢ်ဘ့ၣ်တဘ့ၣ်. 1:1",
			"လံာ်တၢ်ဂံၢ် 1:1",
			"တၢ်ဂံၢ်. 1:1",
			"၄မိၤ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (ksw)", () => {
		assert.equal(p.parse("လံာ်သးသယုၢ်တၢ်. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("လံာ်သးသယုၢ်တၢ် 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("သး. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("သး 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (ksw)", () => {
		const samples = [
			"လံာ်သးသယုၢ်တၢ်. 1:1",
			"လံာ်သးသယုၢ်တၢ် 1:1",
			"သး. 1:1",
			"သး 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ksw)", () => {
		assert.equal(p.parse("လံာ်တၢ်လီၣ်ဖျါလၢစီၤယိၤဟၣ်. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("လံာ်လီၣ်ဖျါ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("လီၣ်. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("လီၣ် 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ksw)", () => {
		const samples = [
			"လံာ်တၢ်လီၣ်ဖျါလၢစီၤယိၤဟၣ်. 1:1",
			"လံာ်လီၣ်ဖျါ 1:1",
			"လီၣ်. 1:1",
			"လီၣ် 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤမိၤရှ့ယဲၢ်ဘ့ၣ်တဘ့ၣ်. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("လံာ်သိၣ်လီၤသီလီၤတၢ် 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("သိၣ်သီ. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("၅မိၤ. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (ksw)", () => {
		const samples = [
			"လံာ်စီၤမိၤရှ့ယဲၢ်ဘ့ၣ်တဘ့ၣ်. 1:1",
			"လံာ်သိၣ်လီၤသီလီၤတၢ် 1:1",
			"သိၣ်သီ. 1:1",
			"၅မိၤ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤယိၤရှူ. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("လံာ်စီၤယိၤၡူ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ရှူ. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ၡူ. 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (ksw)", () => {
		const samples = [
			"လံာ်စီၤယိၤရှူ. 1:1",
			"လံာ်စီၤယိၤၡူ 1:1",
			"ရှူ. 1:1",
			"ၡူ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (ksw)", () => {
		assert.equal(p.parse("လံာ်ပှၤစံၣ်ညီၣ်ကွီၢ်. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("လံာ်ပှၤစံၣ်ညီၣ်ကွီၢ် 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("စံၣ်ညီၣ်. 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (ksw)", () => {
		const samples = [
			"လံာ်ပှၤစံၣ်ညီၣ်ကွီၢ်. 1:1",
			"လံာ်ပှၤစံၣ်ညီၣ်ကွီၢ် 1:1",
			"စံၣ်ညီၣ်. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (ksw)", () => {
		assert.equal(p.parse("လံာ်နီၢ်ရူၤသး. 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("လံာ်နီၢ်ရူၤသး 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ရူၤ. 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ရူၤ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (ksw)", () => {
		const samples = [
			"လံာ်နီၢ်ရူၤသး. 1:1",
			"လံာ်နီၢ်ရူၤသး 1:1",
			"ရူၤ. 1:1",
			"ရူၤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (ksw)", () => {
		assert.equal(p.parse("လံာ်ယၡါယၤ. 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("လံာ်ယၡါယၤ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ရှါ. 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ၡါ. 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (ksw)", () => {
		const samples = [
			"လံာ်ယၡါယၤ. 1:1",
			"လံာ်ယၡါယၤ 1:1",
			"ရှါ. 1:1",
			"ၡါ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (ksw)", () => {
		assert.equal(p.parse("၁ မူၤ. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("၁. မူၤ. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("လံာ်စီၤၡမူၤအ့လးအခီၣ်ထံးတဘ့ၣ်. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("လံာ်စီၤၡမူၤအ့လးအခီၣ်ထံးတဘ့ၣ် 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("၁မူၤ. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (ksw)", () => {
		const samples = [
			"၁ မူၤ. 1:1",
			"၁. မူၤ. 1:1",
			"လံာ်စီၤၡမူၤအ့လးအခီၣ်ထံးတဘ့ၣ်. 1:1",
			"လံာ်စီၤၡမူၤအ့လးအခီၣ်ထံးတဘ့ၣ် 1:1",
			"၁မူၤ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (ksw)", () => {
		assert.equal(p.parse("၂ မူၤ. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂. မူၤ. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("လံာ်စီၤၡမူၤအ့လးခံဘ့ၣ်တဘ့ၣ်. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("လံာ်စီၤၡမူၤအ့လးခံဘ့ၣ်တဘ့ၣ် 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂မူၤ. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (ksw)", () => {
		const samples = [
			"၂ မူၤ. 1:1",
			"၂. မူၤ. 1:1",
			"လံာ်စီၤၡမူၤအ့လးခံဘ့ၣ်တဘ့ၣ်. 1:1",
			"လံာ်စီၤၡမူၤအ့လးခံဘ့ၣ်တဘ့ၣ် 1:1",
			"၂မူၤ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤပၤအခီၣ်ထံးတဘ့ၣ်. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("လံာ်စီၤပၤအခီၣ်ထံးတဘ့ၣ် 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("၁စီၤပၤ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("၁စီၤ. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (ksw)", () => {
		const samples = [
			"လံာ်စီၤပၤအခီၣ်ထံးတဘ့ၣ်. 1:1",
			"လံာ်စီၤပၤအခီၣ်ထံးတဘ့ၣ် 1:1",
			"၁စီၤပၤ 1:1",
			"၁စီၤ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤပၤခံဘ့ၣ်တဘ့ၣ်. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("လံာ်စီၤပၤခံဘ့ၣ်တဘ့ၣ် 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("၂စီၤပၤ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("၂စီၤ. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (ksw)", () => {
		const samples = [
			"လံာ်စီၤပၤခံဘ့ၣ်တဘ့ၣ်. 1:1",
			"လံာ်စီၤပၤခံဘ့ၣ်တဘ့ၣ် 1:1",
			"၂စီၤပၤ 1:1",
			"၂စီၤ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (ksw)", () => {
		assert.equal(p.parse("လံာ်ကွဲးနီၣ်တၢ်အခီၣ်ထံးတဘ့ၣ်. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("လံာ်ကွဲးနီၣ်တၢ်အခီၣ်ထံးတဘ့ၣ် 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁ကွဲး. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (ksw)", () => {
		const samples = [
			"လံာ်ကွဲးနီၣ်တၢ်အခီၣ်ထံးတဘ့ၣ်. 1:1",
			"လံာ်ကွဲးနီၣ်တၢ်အခီၣ်ထံးတဘ့ၣ် 1:1",
			"၁ကွဲး. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (ksw)", () => {
		assert.equal(p.parse("လံာ်ကွဲးနီၣ်တၢ်ခံဘ့ၣ်တဘ့ၣ်. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("လံာ်ကွဲးနီၣ်တၢ်ခံဘ့ၣ်တဘ့ၣ် 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂ကွဲး. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (ksw)", () => {
		const samples = [
			"လံာ်ကွဲးနီၣ်တၢ်ခံဘ့ၣ်တဘ့ၣ်. 1:1",
			"လံာ်ကွဲးနီၣ်တၢ်ခံဘ့ၣ်တဘ့ၣ် 1:1",
			"၂ကွဲး. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤဧ့စြၤ. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("လံာ်စီၤဧ့စြၤ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ဧ့. 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (ksw)", () => {
		const samples = [
			"လံာ်စီၤဧ့စြၤ. 1:1",
			"လံာ်စီၤဧ့စြၤ 1:1",
			"ဧ့. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤနဃ့မယၤ. 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("လံာ်စီၤနဃ့မယၤ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ဃ့. 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (ksw)", () => {
		const samples = [
			"လံာ်စီၤနဃ့မယၤ. 1:1",
			"လံာ်စီၤနဃ့မယၤ 1:1",
			"ဃ့. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (ksw)", () => {
		assert.equal(p.parse("လံာ်နီၢ်အ့ၤစတၢ်. 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("လံာ်နီၢ်အ့ၤစတၢ် 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("အ့ၤ. 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("အ့ၤ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (ksw)", () => {
		const samples = [
			"လံာ်နီၢ်အ့ၤစတၢ်. 1:1",
			"လံာ်နီၢ်အ့ၤစတၢ် 1:1",
			"အ့ၤ. 1:1",
			"အ့ၤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤယိၤဘး 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ယိၤဘး 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ဘး. 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (ksw)", () => {
		const samples = [
			"လံာ်စီၤယိၤဘး 1:1",
			"ယိၤဘး 1:1",
			"ဘး. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (ksw)", () => {
		assert.equal(p.parse("စံးထီၣ်ပတြၢၤ. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("စံးထီၣ်ပတြၢၤ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("စံး. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (ksw)", () => {
		const samples = [
			"စံးထီၣ်ပတြၢၤ. 1:1",
			"စံးထီၣ်ပတြၢၤ 1:1",
			"စံး. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ksw)", () => {
		assert.equal(p.parse("လံာ်တၢ်ကူၣ်သ့အတၢ်ကတိၤ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("တၢ်ကတိၤဒိ. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ကူၣ်သ့ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ကတိၤ. 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ksw)", () => {
		const samples = [
			"လံာ်တၢ်ကူၣ်သ့အတၢ်ကတိၤ 1:1",
			"တၢ်ကတိၤဒိ. 1:1",
			"ကူၣ်သ့ 1:1",
			"ကတိၤ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (ksw)", () => {
		assert.equal(p.parse("လံာ်ပှၤစံၣ်တဲၤတဲလီၤတၢ်. 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("လံာ်ပှၤစံၣ်တဲၤတဲလီၤတၢ် 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("စံၣ်. 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("စံၣ် 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (ksw)", () => {
		const samples = [
			"လံာ်ပှၤစံၣ်တဲၤတဲလီၤတၢ်. 1:1",
			"လံာ်ပှၤစံၣ်တဲၤတဲလီၤတၢ် 1:1",
			"စံၣ်. 1:1",
			"စံၣ် 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (ksw)", () => {
		assert.equal(p.parse("လံာ်တၢ်သးဝံၣ်တဖၣ်အတၢ်သးဝံၣ်. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("လံာ်တၢ်သးဝံၣ်တဖၣ်အတၢ်သးဝံၣ် 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("တၢ်. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("တၢ် 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (ksw)", () => {
		const samples = [
			"လံာ်တၢ်သးဝံၣ်တဖၣ်အတၢ်သးဝံၣ်. 1:1",
			"လံာ်တၢ်သးဝံၣ်တဖၣ်အတၢ်သးဝံၣ် 1:1",
			"တၢ်. 1:1",
			"တၢ် 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (ksw)", () => {
		assert.equal(p.parse("လံာ်ယံးရမံယၤ. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("လံာ်ယံးရမံယၤ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ယံး. 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (ksw)", () => {
		const samples = [
			"လံာ်ယံးရမံယၤ. 1:1",
			"လံာ်ယံးရမံယၤ 1:1",
			"ယံး. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (ksw)", () => {
		assert.equal(p.parse("လံာ်ယဃ့းစက့လး 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ဝံယဃ့းစက့လး. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ဃ့း. 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (ksw)", () => {
		const samples = [
			"လံာ်ယဃ့းစက့လး 1:1",
			"ဝံယဃ့းစက့လး. 1:1",
			"ဃ့း. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (ksw)", () => {
		assert.equal(p.parse("လံာ်ဒၤနံးယ့လး. 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("လံာ်ဒၤနံးယ့လး 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ဒၤ. 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (ksw)", () => {
		const samples = [
			"လံာ်ဒၤနံးယ့လး. 1:1",
			"လံာ်ဒၤနံးယ့လး 1:1",
			"ဒၤ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (ksw)", () => {
		assert.equal(p.parse("လံာ်ဟိၤရှ့. 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("လံာ်ဟိၤၡ့ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ဟိၤ. 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (ksw)", () => {
		const samples = [
			"လံာ်ဟိၤရှ့. 1:1",
			"လံာ်ဟိၤၡ့ 1:1",
			"ဟိၤ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (ksw)", () => {
		assert.equal(p.parse("လံာ်ယိၤအ့လး. 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("လံာ်ယိၤအ့လး 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("အ့. 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (ksw)", () => {
		const samples = [
			"လံာ်ယိၤအ့လး. 1:1",
			"လံာ်ယိၤအ့လး 1:1",
			"အ့. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (ksw)", () => {
		assert.equal(p.parse("လံာ်ဧၤမိၣ်. 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("လံာ်ဧၤမိၣ် 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ဧၤ. 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (ksw)", () => {
		const samples = [
			"လံာ်ဧၤမိၣ်. 1:1",
			"လံာ်ဧၤမိၣ် 1:1",
			"ဧၤ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤဧိၤဘါဒယၤ. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("လံာ်ဧိၤဘါဒယၤ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ဧိၤ. 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (ksw)", () => {
		const samples = [
			"လံာ်စီၤဧိၤဘါဒယၤ. 1:1",
			"လံာ်ဧိၤဘါဒယၤ 1:1",
			"ဧိၤ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (ksw)", () => {
		assert.equal(p.parse("လံာ်ယိၤနါ. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("လံာ်ယိၤနါ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("နါ. 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (ksw)", () => {
		const samples = [
			"လံာ်ယိၤနါ. 1:1",
			"လံာ်ယိၤနါ 1:1",
			"နါ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (ksw)", () => {
		assert.equal(p.parse("လံာ်မံကၤ. 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("လံာ်မံကၤ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("မံ. 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (ksw)", () => {
		const samples = [
			"လံာ်မံကၤ. 1:1",
			"လံာ်မံကၤ 1:1",
			"မံ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (ksw)", () => {
		assert.equal(p.parse("လံာ်နၤဃူၣ်. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("လံာ်နၤဃူၣ် 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("နၤ. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("နၤ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (ksw)", () => {
		const samples = [
			"လံာ်နၤဃူၣ်. 1:1",
			"လံာ်နၤဃူၣ် 1:1",
			"နၤ. 1:1",
			"နၤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (ksw)", () => {
		assert.equal(p.parse("လံာ်ဃဘးကူာ်. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("လံာ်ဃဘးကူာ် 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ဃဘး. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ဃဘး 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (ksw)", () => {
		const samples = [
			"လံာ်ဃဘးကူာ်. 1:1",
			"လံာ်ဃဘးကူာ် 1:1",
			"ဃဘး. 1:1",
			"ဃဘး 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (ksw)", () => {
		assert.equal(p.parse("လံာ်စဖါနယၤ. 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("လံာ်စဖါနယၤ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("စဖါ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ဖါ. 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (ksw)", () => {
		const samples = [
			"လံာ်စဖါနယၤ. 1:1",
			"လံာ်စဖါနယၤ 1:1",
			"စဖါ 1:1",
			"ဖါ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (ksw)", () => {
		assert.equal(p.parse("လံာ်ဃးကဲ. 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("လံာ်ဃးကဲ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ဃး. 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ဃး 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (ksw)", () => {
		const samples = [
			"လံာ်ဃးကဲ. 1:1",
			"လံာ်ဃးကဲ 1:1",
			"ဃး. 1:1",
			"ဃး 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (ksw)", () => {
		assert.equal(p.parse("လံာ်စကၤရယၤ. 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("လံာ်စကၤရယၤ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ကၤ. 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("စကၤ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (ksw)", () => {
		const samples = [
			"လံာ်စကၤရယၤ. 1:1",
			"လံာ်စကၤရယၤ 1:1",
			"ကၤ. 1:1",
			"စကၤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (ksw)", () => {
		assert.equal(p.parse("လံာ်မၤလကံ. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("လံာ်မၤလကံ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("မၤ. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("မၤ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (ksw)", () => {
		const samples = [
			"လံာ်မၤလကံ. 1:1",
			"လံာ်မၤလကံ 1:1",
			"မၤ. 1:1",
			"မၤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ksw)", () => {
		assert.equal(p.parse("လံာ်တၢ်သးခုကစီၣ်လၢခရံာ်အဂ့ၢ်. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("လံာ်မးသဲ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("မး. 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ksw)", () => {
		const samples = [
			"လံာ်တၢ်သးခုကစီၣ်လၢခရံာ်အဂ့ၢ်. 1:1",
			"လံာ်မးသဲ 1:1",
			"မး. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ksw)", () => {
		assert.equal(p.parse("လံာ်တၢ်သးခုကစီၣ်ဒ်စီၤမၢ်ကူးကွဲးဝဲအသိးန့ၣ်. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("လံာ်မၢ်ကူး 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("မၢ်. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ksw)", () => {
		const samples = [
			"လံာ်တၢ်သးခုကစီၣ်ဒ်စီၤမၢ်ကူးကွဲးဝဲအသိးန့ၣ်. 1:1",
			"လံာ်မၢ်ကူး 1:1",
			"မၢ်. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ksw)", () => {
		assert.equal(p.parse("တၢ်သးခုအကစီၣ်ဒ်စီၤလူၤကၣ်ကွဲးဝဲအသိးန့ၣ်. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("လံာ်လူၤကၣ် 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("လူၤ. 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ksw)", () => {
		const samples = [
			"တၢ်သးခုအကစီၣ်ဒ်စီၤလူၤကၣ်ကွဲးဝဲအသိးန့ၣ်. 1:1",
			"လံာ်လူၤကၣ် 1:1",
			"လူၤ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤယိၤဟၣ်ကွဲးဝဲအခီၣ်ထံးတဘ့ၣ်. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁ယိၤ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁ယိၤ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁ ယိၤဟၣ် 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁. ယိၤဟၣ် 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ksw)", () => {
		const samples = [
			"လံာ်စီၤယိၤဟၣ်ကွဲးဝဲအခီၣ်ထံးတဘ့ၣ်. 1:1",
			"၁ယိၤ. 1:1",
			"၁ယိၤ 1:1",
			"၁ ယိၤဟၣ် 1:1",
			"၁. ယိၤဟၣ် 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤယိၤဟၣ်ကွဲးဝဲခံဘ့ၣ်တဘ့ၣ်. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂ယိၤ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂ယိၤ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂ ယိၤဟၣ် 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂. ယိၤဟၣ် 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ksw)", () => {
		const samples = [
			"လံာ်စီၤယိၤဟၣ်ကွဲးဝဲခံဘ့ၣ်တဘ့ၣ်. 1:1",
			"၂ယိၤ. 1:1",
			"၂ယိၤ 1:1",
			"၂ ယိၤဟၣ် 1:1",
			"၂. ယိၤဟၣ် 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤယိၤဟၣ်ကွဲးဝဲသၢဘ့ၣ်တဘ့ၣ်. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("၃ ယိၤဟၣ် 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("၃ယိၤ. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("၃ယိၤ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ksw)", () => {
		const samples = [
			"လံာ်စီၤယိၤဟၣ်ကွဲးဝဲသၢဘ့ၣ်တဘ့ၣ်. 1:1",
			"၃ ယိၤဟၣ် 1:1",
			"၃ယိၤ. 1:1",
			"၃ယိၤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ksw)", () => {
		assert.equal(p.parse("တၢ်သးခုအကစီၣ်ဒ်စီၤယိၤဟၣ်ကွဲးဝဲအသိးန့ၣ်. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("လံာ်ယိၤဟၣ် 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ယိၤ. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ksw)", () => {
		const samples = [
			"တၢ်သးခုအကစီၣ်ဒ်စီၤယိၤဟၣ်ကွဲးဝဲအသိးန့ၣ်. 1:1",
			"လံာ်ယိၤဟၣ် 1:1",
			"ယိၤ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ksw)", () => {
		assert.equal(p.parse("ပှၤတၢ်မၢဖိအမၤတၢ်. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("မၤတၢ်. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("မၤတၢ် 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ksw)", () => {
		const samples = [
			"ပှၤတၢ်မၢဖိအမၤတၢ်. 1:1",
			"မၤတၢ်. 1:1",
			"မၤတၢ် 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤရိမ့ၤဖိ. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ရိမ့ၤ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ရိ. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ရိ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ksw)", () => {
		const samples = [
			"လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤရိမ့ၤဖိ. 1:1",
			"ရိမ့ၤ 1:1",
			"ရိ. 1:1",
			"ရိ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤကရံၣ်သူးဖိအခီၣ်ထံးတဘ့ၣ်. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ကရံၣ်သူး 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁ကရံၣ်. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ksw)", () => {
		const samples = [
			"လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤကရံၣ်သူးဖိအခီၣ်ထံးတဘ့ၣ်. 1:1",
			"1 ကရံၣ်သူး 1:1",
			"၁ကရံၣ်. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ksw)", () => {
		assert.equal(p.parse("၂ ကရံၣ်သူး 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂. ကရံၣ်သူး 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤကရံၣ်သူးဖိပှဲၤထီၣ်ခံဘ့ၣ်တဘ့ၣ်. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂ကရံၣ်. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ksw)", () => {
		const samples = [
			"၂ ကရံၣ်သူး 1:1",
			"၂. ကရံၣ်သူး 1:1",
			"လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤကရံၣ်သူးဖိပှဲၤထီၣ်ခံဘ့ၣ်တဘ့ၣ်. 1:1",
			"၂ကရံၣ်. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤကလီးစဲဖိ. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ကလီးစဲ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ကလီး. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ကလီး 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ksw)", () => {
		const samples = [
			"လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤကလီးစဲဖိ. 1:1",
			"ကလီးစဲ 1:1",
			"ကလီး. 1:1",
			"ကလီး 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤကလၤတံဖိ. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ကလၤတံ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ကလၤ. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ကလၤ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ksw)", () => {
		const samples = [
			"လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤကလၤတံဖိ. 1:1",
			"ကလၤတံ 1:1",
			"ကလၤ. 1:1",
			"ကလၤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤအ့းဖ့းစူးဖိ. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("အ့းဖ့းစူး 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("အ့း. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("အ့း 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ksw)", () => {
		const samples = [
			"လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤအ့းဖ့းစူးဖိ. 1:1",
			"အ့းဖ့းစူး 1:1",
			"အ့း. 1:1",
			"အ့း 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤဖံလံးပံၤဖိ. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ဖံလံးပံၤ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ဖံလံး. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ဖံလံး 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ksw)", () => {
		const samples = [
			"လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤဖံလံးပံၤဖိ. 1:1",
			"ဖံလံးပံၤ 1:1",
			"ဖံလံး. 1:1",
			"ဖံလံး 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ksw)", () => {
		assert.equal(p.parse("၁ သ့းစၤလနံ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁. သ့းစၤလနံ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤသ့းစၤလနံဖိ အခီၣ်ထံးတဘ့ၣ်. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁သ့း. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁သ့း 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ksw)", () => {
		const samples = [
			"၁ သ့းစၤလနံ 1:1",
			"၁. သ့းစၤလနံ 1:1",
			"လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤသ့းစၤလနံဖိ အခီၣ်ထံးတဘ့ၣ်. 1:1",
			"၁သ့း. 1:1",
			"၁သ့း 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ksw)", () => {
		assert.equal(p.parse("၂ သ့းစၤလနံ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂. သ့းစၤလနံ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤသ့းစၤလနံဖိခံဘ့ၣ်တဘ့ၣ်. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂သ့း. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂သ့း 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ksw)", () => {
		const samples = [
			"၂ သ့းစၤလနံ 1:1",
			"၂. သ့းစၤလနံ 1:1",
			"လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤသ့းစၤလနံဖိခံဘ့ၣ်တဘ့ၣ်. 1:1",
			"၂သ့း. 1:1",
			"၂သ့း 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ksw)", () => {
		assert.equal(p.parse("၁ တံၤမသ့း 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁. တံၤမသ့း 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("လံာ်စီၤပီလူးကွဲးန့ၢ်စီၤတံၤမသ့းအခီၣ်ထံးတဘ့ၣ် 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁တံၤ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁တံၤ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ksw)", () => {
		const samples = [
			"၁ တံၤမသ့း 1:1",
			"၁. တံၤမသ့း 1:1",
			"လံာ်စီၤပီလူးကွဲးန့ၢ်စီၤတံၤမသ့းအခီၣ်ထံးတဘ့ၣ် 1:1",
			"၁တံၤ. 1:1",
			"၁တံၤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ksw)", () => {
		assert.equal(p.parse("၂ တံၤမသ့း 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂. တံၤမသ့း 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("လံာ်စီၤပီလူးကွဲးန့ၢ်စီၤတံၤမသ့းခံဘ့ၣ်တဘ့ၣ် 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂တံၤ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂တံၤ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ksw)", () => {
		const samples = [
			"၂ တံၤမသ့း 1:1",
			"၂. တံၤမသ့း 1:1",
			"လံာ်စီၤပီလူးကွဲးန့ၢ်စီၤတံၤမသ့းခံဘ့ၣ်တဘ့ၣ် 1:1",
			"၂တံၤ. 1:1",
			"၂တံၤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤပီလူးကွဲးန့ၢ်စီၤတံတူး. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("တံတူး 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("တံ. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("တံ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ksw)", () => {
		const samples = [
			"လံာ်စီၤပီလူးကွဲးန့ၢ်စီၤတံတူး. 1:1",
			"တံတူး 1:1",
			"တံ. 1:1",
			"တံ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤပီလူးကွဲးန့ၢ်စီၤဖံၤလ့မိၣ်. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ဖံၤလ့မိၣ် 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ဖံၤ. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ဖံၤ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ksw)", () => {
		const samples = [
			"လံာ်စီၤပီလူးကွဲးန့ၢ်စီၤဖံၤလ့မိၣ်. 1:1",
			"ဖံၤလ့မိၣ် 1:1",
			"ဖံၤ. 1:1",
			"ဖံၤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤဧ့ၤဘြံၤဖိ. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ဧ့ၤဘြံၤ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ဧ့ၤ. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ဧ့ၤ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ksw)", () => {
		const samples = [
			"လံာ်စီၤပီလူးကွဲးန့ၢ်ပှၤဧ့ၤဘြံၤဖိ. 1:1",
			"ဧ့ၤဘြံၤ 1:1",
			"ဧ့ၤ. 1:1",
			"ဧ့ၤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤယၤကိာ်ကွဲးဝဲ. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ယၤကိာ် 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ယၤ. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ယၤ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ksw)", () => {
		const samples = [
			"လံာ်စီၤယၤကိာ်ကွဲးဝဲ. 1:1",
			"ယၤကိာ် 1:1",
			"ယၤ. 1:1",
			"ယၤ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ksw)", () => {
		assert.equal(p.parse("၁ ပ့းတရူး 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁. ပ့းတရူး 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("လံာ်စီၤပ့းတရူးကွဲးဝဲအခီၣ်ထံးတဘ့ၣ်. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁ပ့း. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁ပ့း 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ksw)", () => {
		const samples = [
			"၁ ပ့းတရူး 1:1",
			"၁. ပ့းတရူး 1:1",
			"လံာ်စီၤပ့းတရူးကွဲးဝဲအခီၣ်ထံးတဘ့ၣ်. 1:1",
			"၁ပ့း. 1:1",
			"၁ပ့း 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ksw)", () => {
		assert.equal(p.parse("၂ ပ့းတရူး 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂. ပ့းတရူး 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("လံာ်စီၤပ့းတရူးကွဲးဝဲခံဘ့ၣ်တဘ့ၣ် 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂ပ့း. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂ပ့း 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ksw)", () => {
		const samples = [
			"၂ ပ့းတရူး 1:1",
			"၂. ပ့းတရူး 1:1",
			"လံာ်စီၤပ့းတရူးကွဲးဝဲခံဘ့ၣ်တဘ့ၣ် 1:1",
			"၂ပ့း. 1:1",
			"၂ပ့း 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ksw)", () => {
		assert.equal(p.parse("လံာ်စီၤယူဒၤကွဲးဝဲ. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ယူဒၤ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ယူ. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ယူ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ksw)", () => {
		const samples = [
			"လံာ်စီၤယူဒၤကွဲးဝဲ. 1:1",
			"ယူဒၤ 1:1",
			"ယူ. 1:1",
			"ယူ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ksw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ksw)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("လံာ်စီၤယိၤဟၣ်ကွဲးဝဲအခီၣ်ထံးတဘ့ၣ်. - လံာ်စီၤယိၤဟၣ်ကွဲးဝဲသၢဘ့ၣ်တဘ့ၣ်.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("လံာ်စီၤယိၤဟၣ်ကွဲးဝဲအခီၣ်ထံးတဘ့ၣ်. – လံာ်စီၤယိၤဟၣ်ကွဲးဝဲသၢဘ့ၣ်တဘ့ၣ်.").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("လံာ်စီၤယိၤဟၣ်ကွဲးဝဲအခီၣ်ထံးတဘ့ၣ်. — လံာ်စီၤယိၤဟၣ်ကွဲးဝဲသၢဘ့ၣ်တဘ့ၣ်.").osis(), "1John.1-3John.1");
	});
});
