import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mya.js";

describe("Localized book Gen (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (mya)", () => {
		assert.equal(p.parse("ကမ္ဘာဦးကျမ်း။ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ကမ္ဘာဦးကျမ်း 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ကမ႓ာဦးက်မ္း 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("က​မၻာ​ဦး 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ကမ္ဘာ​ဦး 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ကမၻာ​ဦး 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ကမ္ဘာဦး 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ကမၻာဦး 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("က၊ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("က 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("က မ္ဘာ ဦး ကျမ်း။ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (mya)", () => {
		const samples = [
			"ကမ္ဘာဦးကျမ်း။ 1:1",
			"ကမ္ဘာဦးကျမ်း 1:1",
			"ကမ႓ာဦးက်မ္း 1:1",
			"က​မၻာ​ဦး 1:1",
			"ကမ္ဘာ​ဦး 1:1",
			"ကမၻာ​ဦး 1:1",
			"ကမ္ဘာဦး 1:1",
			"ကမၻာဦး 1:1",
			"က၊ 1:1",
			"က 1:1",
			"က မ္ဘာ ဦး ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (mya)", () => {
		assert.equal(p.parse("ထြက္ေျမာက္ရာက်မ္း 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ထွက်မြောက်ရာကျမ်း 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ထွက်လွတ်ရာကျမ်း။ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ထြက္​ေျမာက္​ရာ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ထြက္​ေျမာက္ရာ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ထြက္ေျမာက္ရာ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ထွက်မြောက်ရာ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ထွက်​မြောက် 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ထွက်မြောက် 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ထြ၊ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ထွ၊ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ထြ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ထွ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ထွက် လွတ် ရာ ကျမ်း။ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (mya)", () => {
		const samples = [
			"ထြက္ေျမာက္ရာက်မ္း 1:1",
			"ထွက်မြောက်ရာကျမ်း 1:1",
			"ထွက်လွတ်ရာကျမ်း။ 1:1",
			"ထြက္​ေျမာက္​ရာ 1:1",
			"ထြက္​ေျမာက္ရာ 1:1",
			"ထြက္ေျမာက္ရာ 1:1",
			"ထွက်မြောက်ရာ 1:1",
			"ထွက်​မြောက် 1:1",
			"ထွက်မြောက် 1:1",
			"ထြ၊ 1:1",
			"ထွ၊ 1:1",
			"ထြ 1:1",
			"ထွ 1:1",
			"ထွက် လွတ် ရာ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (mya)", () => {
		assert.equal(p.parse("လေဝိ၀တ်ထုံးကျမ်း။ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ဝတ္ျပဳရာက်မ္း 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ဝတ်ပြုရာကျမ်း 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ဝတ္​ျပဳ​ရာ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ဝတ္ျပဳရာ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ဝတ်ပြုရာ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ဝတ္​ျပဳ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ဝတ်​ပြု 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ဝတ္ျပဳ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ဝတ်ပြု 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ဝတ္၊ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ဝတ်၊ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ဝတ္ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ဝတ် 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("လေ ဝိ ၀တ် ထုံး ကျမ်း။ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (mya)", () => {
		const samples = [
			"လေဝိ၀တ်ထုံးကျမ်း။ 1:1",
			"ဝတ္ျပဳရာက်မ္း 1:1",
			"ဝတ်ပြုရာကျမ်း 1:1",
			"ဝတ္​ျပဳ​ရာ 1:1",
			"ဝတ္ျပဳရာ 1:1",
			"ဝတ်ပြုရာ 1:1",
			"ဝတ္​ျပဳ 1:1",
			"ဝတ်​ပြု 1:1",
			"ဝတ္ျပဳ 1:1",
			"ဝတ်ပြု 1:1",
			"ဝတ္၊ 1:1",
			"ဝတ်၊ 1:1",
			"ဝတ္ 1:1",
			"ဝတ် 1:1",
			"လေ ဝိ ၀တ် ထုံး ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (mya)", () => {
		assert.equal(p.parse("စာရင်းတော်ဝင်ကျမ်း။ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("တောလည်ရာကျမ်း 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ေတာလည္ရာက်မ္း 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ေတာ​လည္​ရာ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ေတာ​လည္ရာ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("တောလည်ရာ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ေတာလည္ရာ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("တော​လည် 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("တောလည် 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("တော၊ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ေတာ၊ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("တော 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ေတာ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("စာ ရင်း တော် ဝင် ကျမ်း။ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (mya)", () => {
		const samples = [
			"စာရင်းတော်ဝင်ကျမ်း။ 1:1",
			"တောလည်ရာကျမ်း 1:1",
			"ေတာလည္ရာက်မ္း 1:1",
			"ေတာ​လည္​ရာ 1:1",
			"ေတာ​လည္ရာ 1:1",
			"တောလည်ရာ 1:1",
			"ေတာလည္ရာ 1:1",
			"တော​လည် 1:1",
			"တောလည် 1:1",
			"တော၊ 1:1",
			"ေတာ၊ 1:1",
			"တော 1:1",
			"ေတာ 1:1",
			"စာ ရင်း တော် ဝင် ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (mya)", () => {
		assert.equal(p.parse("ယေရမိမြည်တမ်းစကား 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ေယ​ရ​မိ​ျမည္​တမ္း 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ေယရမိျမည္တမ္းစကား 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ပရိဒေဝဂီတကျမ်း။ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("မြည်​တမ်း​စ​ကား 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ျမည္​တမ္း​စ​ကား 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ယေရမိမြည်တမ်း 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ေယရမိျမည္တမ္း 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("မြည်တမ်းစကား 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ျမည္တမ္းစကား 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ျမည္​၊ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("မြည်၊ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ျမည္၊ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("မြည် 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ျမည္ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ပ ရိ ဒေ ဝ ဂီ တ ကျမ်း။ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (mya)", () => {
		const samples = [
			"ယေရမိမြည်တမ်းစကား 1:1",
			"ေယ​ရ​မိ​ျမည္​တမ္း 1:1",
			"ေယရမိျမည္တမ္းစကား 1:1",
			"ပရိဒေဝဂီတကျမ်း။ 1:1",
			"မြည်​တမ်း​စ​ကား 1:1",
			"ျမည္​တမ္း​စ​ကား 1:1",
			"ယေရမိမြည်တမ်း 1:1",
			"ေယရမိျမည္တမ္း 1:1",
			"မြည်တမ်းစကား 1:1",
			"ျမည္တမ္းစကား 1:1",
			"ျမည္​၊ 1:1",
			"မြည်၊ 1:1",
			"ျမည္၊ 1:1",
			"မြည် 1:1",
			"ျမည္ 1:1",
			"ပ ရိ ဒေ ဝ ဂီ တ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mya)", () => {
		assert.equal(p.parse("ဗျာဒိတ်တော်ကျမ်း။ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ဗျာဒိတ်ကျမ်း 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ဗ်ာဒိတ္က်မ္း 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ဗျာ​ဒိတ် 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ဗ်ာ​ဒိတ္ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ဗျာဒိတ် 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ဗ်ာဒိတ္ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ဗျာ၊ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ဗ်ာ၊ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ဗျာ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ဗ်ာ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ဗျာ ဒိတ် တော် ကျမ်း။ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mya)", () => {
		const samples = [
			"ဗျာဒိတ်တော်ကျမ်း။ 1:1",
			"ဗျာဒိတ်ကျမ်း 1:1",
			"ဗ်ာဒိတ္က်မ္း 1:1",
			"ဗျာ​ဒိတ် 1:1",
			"ဗ်ာ​ဒိတ္ 1:1",
			"ဗျာဒိတ် 1:1",
			"ဗ်ာဒိတ္ 1:1",
			"ဗျာ၊ 1:1",
			"ဗ်ာ၊ 1:1",
			"ဗျာ 1:1",
			"ဗ်ာ 1:1",
			"ဗျာ ဒိတ် တော် ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (mya)", () => {
		assert.equal(p.parse("ဓမ္မထပ်ဆင့်ကျမ်း။ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("တရားဟောရာကျမ်း 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("တရားေဟာရာက်မ္း 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("တ​ရား​ေဟာ​ရာ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("တ​ရား​ေဟာရာ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("တ​ရား​ဟော 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("တရားဟောရာ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("တရားေဟာရာ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("တရားဟော 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("တ​ရား၊ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("တရား၊ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("တရား 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ဓ မ္မ ထပ် ဆင့် ကျမ်း။ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (mya)", () => {
		const samples = [
			"ဓမ္မထပ်ဆင့်ကျမ်း။ 1:1",
			"တရားဟောရာကျမ်း 1:1",
			"တရားေဟာရာက်မ္း 1:1",
			"တ​ရား​ေဟာ​ရာ 1:1",
			"တ​ရား​ေဟာရာ 1:1",
			"တ​ရား​ဟော 1:1",
			"တရားဟောရာ 1:1",
			"တရားေဟာရာ 1:1",
			"တရားဟော 1:1",
			"တ​ရား၊ 1:1",
			"တရား၊ 1:1",
			"တရား 1:1",
			"ဓ မ္မ ထပ် ဆင့် ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (mya)", () => {
		assert.equal(p.parse("ယောရှုမှတ်စာ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ေယာ႐ႈမွတ္စာ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ေယာ​ရွု၊ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ယော​ရှု 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ယောရှု၊ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ယောရှု။ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ေယာ​ရွု 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ေယာရွု၊ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ယောရှု 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ေယာရွု 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ေယာရႈ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ယော ရှု။ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (mya)", () => {
		const samples = [
			"ယောရှုမှတ်စာ 1:1",
			"ေယာ႐ႈမွတ္စာ 1:1",
			"ေယာ​ရွု၊ 1:1",
			"ယော​ရှု 1:1",
			"ယောရှု၊ 1:1",
			"ယောရှု။ 1:1",
			"ေယာ​ရွု 1:1",
			"ေယာရွု၊ 1:1",
			"ယောရှု 1:1",
			"ေယာရွု 1:1",
			"ေယာရႈ 1:1",
			"ယော ရှု။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (mya)", () => {
		assert.equal(p.parse("တရားသူကြီးမှတ်စာ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("တရားသူႀကီးမွတ္စာ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("တ​ရား​သူ​ႀကီး 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("တရားသူကြီး 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("တရားသူႀကီး 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("တရားမင်း။ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("သူ​ႀကီး၊ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("သူ​ကြီး 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("သူကြီး၊ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("သူ​ႀကီး 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("သူႀကီး၊ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("သူကြီး 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("သူႀကီး 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("တ ရား မင်း။ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (mya)", () => {
		const samples = [
			"တရားသူကြီးမှတ်စာ 1:1",
			"တရားသူႀကီးမွတ္စာ 1:1",
			"တ​ရား​သူ​ႀကီး 1:1",
			"တရားသူကြီး 1:1",
			"တရားသူႀကီး 1:1",
			"တရားမင်း။ 1:1",
			"သူ​ႀကီး၊ 1:1",
			"သူ​ကြီး 1:1",
			"သူကြီး၊ 1:1",
			"သူ​ႀကီး 1:1",
			"သူႀကီး၊ 1:1",
			"သူကြီး 1:1",
			"သူႀကီး 1:1",
			"တ ရား မင်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (mya)", () => {
		assert.equal(p.parse("ရုသဝတ္ထု 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("႐ုသဝတၳဳ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("႐ု​သ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ရု​သ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ရုသ။ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("႐ု၊ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("႐ုသ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ရု၊ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ရုသ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("႐ု 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ရု 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ရု သ။ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (mya)", () => {
		const samples = [
			"ရုသဝတ္ထု 1:1",
			"႐ုသဝတၳဳ 1:1",
			"႐ု​သ 1:1",
			"ရု​သ 1:1",
			"ရုသ။ 1:1",
			"႐ု၊ 1:1",
			"႐ုသ 1:1",
			"ရု၊ 1:1",
			"ရုသ 1:1",
			"႐ု 1:1",
			"ရု 1:1",
			"ရု သ။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (mya)", () => {
		assert.equal(p.parse("ဟေရှာယအနာဂတ္တိကျမ်း 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ေဟ႐ွာယအနာဂတၱိက်မ္း 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ဟေရှာယကျမ်း။ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ဟေ​ရှာ​ယ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ေဟ​ရွာ​ယ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ေဟ​ရွာ၊ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ဟေရှာ၊ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ဟေရှာယ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ေဟရွာ၊ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ေဟရွာယ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ဟေရှာ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ေဟရွာ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ဟေ ရှာ ယ ကျမ်း။ 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (mya)", () => {
		const samples = [
			"ဟေရှာယအနာဂတ္တိကျမ်း 1:1",
			"ေဟ႐ွာယအနာဂတၱိက်မ္း 1:1",
			"ဟေရှာယကျမ်း။ 1:1",
			"ဟေ​ရှာ​ယ 1:1",
			"ေဟ​ရွာ​ယ 1:1",
			"ေဟ​ရွာ၊ 1:1",
			"ဟေရှာ၊ 1:1",
			"ဟေရှာယ 1:1",
			"ေဟရွာ၊ 1:1",
			"ေဟရွာယ 1:1",
			"ဟေရှာ 1:1",
			"ေဟရွာ 1:1",
			"ဟေ ရှာ ယ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (mya)", () => {
		assert.equal(p.parse("ဓမ္မရာဇဝင်ပထမစောင် 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ဓမၼရာဇဝင္ပထမေစာင္ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("၁ရာ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("၁ ဓ​မၼ​ရာ​ဇ​ဝင္ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("၁ ဓမၼ​ရာဇဝင္ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("၁ ဓမ္မရာဇဝင် 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("၁ ဓမၼရာဇဝင္ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("၁ ရှမွေလ။ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("၁ ရာ၊ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("၁ ရာ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("၁. ဓ​မၼ​ရာ​ဇ​ဝင္ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("၁. ဓမၼ​ရာဇဝင္ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("၁. ဓမ္မရာဇဝင် 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("၁. ဓမၼရာဇဝင္ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("၁. ရှမွေလ။ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("၁. ရာ၊ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("၁. ရာ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("၁ ရှ မွေ လ။ 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (mya)", () => {
		const samples = [
			"ဓမ္မရာဇဝင်ပထမစောင် 1:1",
			"ဓမၼရာဇဝင္ပထမေစာင္ 1:1",
			"၁ရာ 1:1",
			"၁ ဓ​မၼ​ရာ​ဇ​ဝင္ 1:1",
			"၁ ဓမၼ​ရာဇဝင္ 1:1",
			"၁ ဓမ္မရာဇဝင် 1:1",
			"၁ ဓမၼရာဇဝင္ 1:1",
			"၁ ရှမွေလ။ 1:1",
			"၁ ရာ၊ 1:1",
			"၁ ရာ 1:1",
			"၁. ဓ​မၼ​ရာ​ဇ​ဝင္ 1:1",
			"၁. ဓမၼ​ရာဇဝင္ 1:1",
			"၁. ဓမ္မရာဇဝင် 1:1",
			"၁. ဓမၼရာဇဝင္ 1:1",
			"၁. ရှမွေလ။ 1:1",
			"၁. ရာ၊ 1:1",
			"၁. ရာ 1:1",
			"၁ ရှ မွေ လ။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (mya)", () => {
		assert.equal(p.parse("ဓမ္မရာဇဝင်ဒုတိယစောင် 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ဓမၼရာဇဝင္ဒုတိယေစာင္ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂ရာ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂ ဓ​မၼ​ရာ​ဇ​ဝင္ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂ ဓမၼ​ရာဇဝင္ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂ ဓမ္မရာဇဝင် 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂ ဓမၼရာဇဝင္ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂ ရှမွေလ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂ ရာ၊ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂ ရာ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂. ဓ​မၼ​ရာ​ဇ​ဝင္ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂. ဓမၼ​ရာဇဝင္ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂. ဓမ္မရာဇဝင် 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂. ဓမၼရာဇဝင္ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂. ရှမွေလ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂. ရာ၊ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂. ရာ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂​ ဓ​မၼ​ရာ​ဇ​ဝင္ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂​ ဓမၼ​ရာဇဝင္ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂​ ဓမ္မရာဇဝင် 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂​ ဓမၼရာဇဝင္ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂​ ရှမွေလ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂​ ရာ၊ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂​ ရာ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂​. ဓ​မၼ​ရာ​ဇ​ဝင္ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂​. ဓမၼ​ရာဇဝင္ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂​. ဓမ္မရာဇဝင် 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂​. ဓမၼရာဇဝင္ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂​. ရှမွေလ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂​. ရာ၊ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂​. ရာ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("၂ ရှ မွေ လ 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (mya)", () => {
		const samples = [
			"ဓမ္မရာဇဝင်ဒုတိယစောင် 1:1",
			"ဓမၼရာဇဝင္ဒုတိယေစာင္ 1:1",
			"၂ရာ 1:1",
			"၂ ဓ​မၼ​ရာ​ဇ​ဝင္ 1:1",
			"၂ ဓမၼ​ရာဇဝင္ 1:1",
			"၂ ဓမ္မရာဇဝင် 1:1",
			"၂ ဓမၼရာဇဝင္ 1:1",
			"၂ ရှမွေလ 1:1",
			"၂ ရာ၊ 1:1",
			"၂ ရာ 1:1",
			"၂. ဓ​မၼ​ရာ​ဇ​ဝင္ 1:1",
			"၂. ဓမၼ​ရာဇဝင္ 1:1",
			"၂. ဓမ္မရာဇဝင် 1:1",
			"၂. ဓမၼရာဇဝင္ 1:1",
			"၂. ရှမွေလ 1:1",
			"၂. ရာ၊ 1:1",
			"၂. ရာ 1:1",
			"၂​ ဓ​မၼ​ရာ​ဇ​ဝင္ 1:1",
			"၂​ ဓမၼ​ရာဇဝင္ 1:1",
			"၂​ ဓမ္မရာဇဝင် 1:1",
			"၂​ ဓမၼရာဇဝင္ 1:1",
			"၂​ ရှမွေလ 1:1",
			"၂​ ရာ၊ 1:1",
			"၂​ ရာ 1:1",
			"၂​. ဓ​မၼ​ရာ​ဇ​ဝင္ 1:1",
			"၂​. ဓမၼ​ရာဇဝင္ 1:1",
			"၂​. ဓမ္မရာဇဝင် 1:1",
			"၂​. ဓမၼရာဇဝင္ 1:1",
			"၂​. ရှမွေလ 1:1",
			"၂​. ရာ၊ 1:1",
			"၂​. ရာ 1:1",
			"၂ ရှ မွေ လ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (mya)", () => {
		assert.equal(p.parse("၁ ဘုရင်မင်း။ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("၁. ဘုရင်မင်း။ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ဓမ္မရာဇဝင်တတိယစောင် 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ဓမၼရာဇဝင္တတိယေစာင္ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("၃ ဓ​မၼ​ရာ​ဇ​ဝင္ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("၃ ဓမၼ​ရာဇဝင္ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("၃ ဓမ္မရာဇဝင် 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("၃ ဓမၼရာဇဝင္ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("၃ ရာ၊ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("၃ ရာ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("၃ရာ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("၁ ဘု ရင် မင်း။ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (mya)", () => {
		const samples = [
			"၁ ဘုရင်မင်း။ 1:1",
			"၁. ဘုရင်မင်း။ 1:1",
			"ဓမ္မရာဇဝင်တတိယစောင် 1:1",
			"ဓမၼရာဇဝင္တတိယေစာင္ 1:1",
			"၃ ဓ​မၼ​ရာ​ဇ​ဝင္ 1:1",
			"၃ ဓမၼ​ရာဇဝင္ 1:1",
			"၃ ဓမ္မရာဇဝင် 1:1",
			"၃ ဓမၼရာဇဝင္ 1:1",
			"၃ ရာ၊ 1:1",
			"၃ ရာ 1:1",
			"၃ရာ 1:1",
			"၁ ဘု ရင် မင်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (mya)", () => {
		assert.equal(p.parse("၂ ဘုရင်မင်း။ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("၂. ဘုရင်မင်း။ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("၂​ ဘုရင်မင်း။ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("၂​. ဘုရင်မင်း။ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ဓမ္မရာဇဝင်စတုတ္ထစောင် 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ဓမၼရာဇဝင္စတုတၳေစာင္ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("၄ ဓ​မၼ​ရာ​ဇ​ဝင္ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("၄ ဓမၼ​ရာဇဝင္ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("၄ ဓမ္မရာဇဝင် 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("၄ ဓမၼရာဇဝင္ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("၄ ရာ၊ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("၄ ရာ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("၄ရာ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("၂ ဘု ရင် မင်း။ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (mya)", () => {
		const samples = [
			"၂ ဘုရင်မင်း။ 1:1",
			"၂. ဘုရင်မင်း။ 1:1",
			"၂​ ဘုရင်မင်း။ 1:1",
			"၂​. ဘုရင်မင်း။ 1:1",
			"ဓမ္မရာဇဝင်စတုတ္ထစောင် 1:1",
			"ဓမၼရာဇဝင္စတုတၳေစာင္ 1:1",
			"၄ ဓ​မၼ​ရာ​ဇ​ဝင္ 1:1",
			"၄ ဓမၼ​ရာဇဝင္ 1:1",
			"၄ ဓမ္မရာဇဝင် 1:1",
			"၄ ဓမၼရာဇဝင္ 1:1",
			"၄ ရာ၊ 1:1",
			"၄ ရာ 1:1",
			"၄ရာ 1:1",
			"၂ ဘု ရင် မင်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (mya)", () => {
		assert.equal(p.parse("၁ ရာ​ဇ​ဝင္​ခ်ဳပ္ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁ ရာဇ​ဝင္​ခ်ဳပ္ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁ ရာဇဝင္ခ်ဳပ္ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁ ရာဇဝင်ချုပ် 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁ ရာ​ခ်ဳပ္၊ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁ ရာ​ချုပ် 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁ ရာခ်ဳပ္၊ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁ ရာချုပ် 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁ ရာဇဝံသ။ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁. ရာ​ဇ​ဝင္​ခ်ဳပ္ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁. ရာဇ​ဝင္​ခ်ဳပ္ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁. ရာဇဝင္ခ်ဳပ္ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁. ရာဇဝင်ချုပ် 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁. ရာ​ခ်ဳပ္၊ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁. ရာ​ချုပ် 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁. ရာခ်ဳပ္၊ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁. ရာချုပ် 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁. ရာဇဝံသ။ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ရာဇဝင္ခ်ဳပ္ပထမေစာင္ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ရာဇဝင်ချုပ်ပထမစောင် 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၅ ရာ၊ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၅ရာ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("၁ ရာ ဇ ဝံ သ။ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (mya)", () => {
		const samples = [
			"၁ ရာ​ဇ​ဝင္​ခ်ဳပ္ 1:1",
			"၁ ရာဇ​ဝင္​ခ်ဳပ္ 1:1",
			"၁ ရာဇဝင္ခ်ဳပ္ 1:1",
			"၁ ရာဇဝင်ချုပ် 1:1",
			"၁ ရာ​ခ်ဳပ္၊ 1:1",
			"၁ ရာ​ချုပ် 1:1",
			"၁ ရာခ်ဳပ္၊ 1:1",
			"၁ ရာချုပ် 1:1",
			"၁ ရာဇဝံသ။ 1:1",
			"၁. ရာ​ဇ​ဝင္​ခ်ဳပ္ 1:1",
			"၁. ရာဇ​ဝင္​ခ်ဳပ္ 1:1",
			"၁. ရာဇဝင္ခ်ဳပ္ 1:1",
			"၁. ရာဇဝင်ချုပ် 1:1",
			"၁. ရာ​ခ်ဳပ္၊ 1:1",
			"၁. ရာ​ချုပ် 1:1",
			"၁. ရာခ်ဳပ္၊ 1:1",
			"၁. ရာချုပ် 1:1",
			"၁. ရာဇဝံသ။ 1:1",
			"ရာဇဝင္ခ်ဳပ္ပထမေစာင္ 1:1",
			"ရာဇဝင်ချုပ်ပထမစောင် 1:1",
			"၅ ရာ၊ 1:1",
			"၅ရာ 1:1",
			"၁ ရာ ဇ ဝံ သ။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (mya)", () => {
		assert.equal(p.parse("၂ ရာ​ဇ​ဝင္​ခ်ဳပ္ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂ ရာဇဝင္ခ်ဳပ္ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂ ရာဇဝင်ချုပ် 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂ ရာ​ခ်ဳပ္၊ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂ ရာ​ချုပ် 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂ ရာ​ခ်ဳပ္ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂ ရာခ်ဳပ္၊ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂ ရာချုပ် 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂ ရာခ်ဳပ္ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂. ရာ​ဇ​ဝင္​ခ်ဳပ္ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂. ရာဇဝင္ခ်ဳပ္ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂. ရာဇဝင်ချုပ် 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂. ရာ​ခ်ဳပ္၊ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂. ရာ​ချုပ် 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂. ရာ​ခ်ဳပ္ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂. ရာခ်ဳပ္၊ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂. ရာချုပ် 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂. ရာခ်ဳပ္ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂​ ရာ​ဇ​ဝင္​ခ်ဳပ္ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂​ ရာဇဝင္ခ်ဳပ္ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂​ ရာဇဝင်ချုပ် 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂​ ရာ​ခ်ဳပ္၊ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂​ ရာ​ချုပ် 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂​ ရာ​ခ်ဳပ္ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂​ ရာခ်ဳပ္၊ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂​ ရာချုပ် 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂​ ရာခ်ဳပ္ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂​. ရာ​ဇ​ဝင္​ခ်ဳပ္ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂​. ရာဇဝင္ခ်ဳပ္ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂​. ရာဇဝင်ချုပ် 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂​. ရာ​ခ်ဳပ္၊ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂​. ရာ​ချုပ် 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂​. ရာ​ခ်ဳပ္ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂​. ရာခ်ဳပ္၊ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂​. ရာချုပ် 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၂​. ရာခ်ဳပ္ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ရာဇဝင္ခ်ဳပ္ဒုတိယေစာင္ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ရာဇဝင်ချုပ်ဒုတိယစောင် 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ရာဇဝံသကျမ်းဒုတိယတွဲ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၆​ ရာ၊ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၆ ရာ၊ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("၆ရာ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ရာ ဇ ဝံ သ ကျမ်း ဒု တိ ယ တွဲ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (mya)", () => {
		const samples = [
			"၂ ရာ​ဇ​ဝင္​ခ်ဳပ္ 1:1",
			"၂ ရာဇဝင္ခ်ဳပ္ 1:1",
			"၂ ရာဇဝင်ချုပ် 1:1",
			"၂ ရာ​ခ်ဳပ္၊ 1:1",
			"၂ ရာ​ချုပ် 1:1",
			"၂ ရာ​ခ်ဳပ္ 1:1",
			"၂ ရာခ်ဳပ္၊ 1:1",
			"၂ ရာချုပ် 1:1",
			"၂ ရာခ်ဳပ္ 1:1",
			"၂. ရာ​ဇ​ဝင္​ခ်ဳပ္ 1:1",
			"၂. ရာဇဝင္ခ်ဳပ္ 1:1",
			"၂. ရာဇဝင်ချုပ် 1:1",
			"၂. ရာ​ခ်ဳပ္၊ 1:1",
			"၂. ရာ​ချုပ် 1:1",
			"၂. ရာ​ခ်ဳပ္ 1:1",
			"၂. ရာခ်ဳပ္၊ 1:1",
			"၂. ရာချုပ် 1:1",
			"၂. ရာခ်ဳပ္ 1:1",
			"၂​ ရာ​ဇ​ဝင္​ခ်ဳပ္ 1:1",
			"၂​ ရာဇဝင္ခ်ဳပ္ 1:1",
			"၂​ ရာဇဝင်ချုပ် 1:1",
			"၂​ ရာ​ခ်ဳပ္၊ 1:1",
			"၂​ ရာ​ချုပ် 1:1",
			"၂​ ရာ​ခ်ဳပ္ 1:1",
			"၂​ ရာခ်ဳပ္၊ 1:1",
			"၂​ ရာချုပ် 1:1",
			"၂​ ရာခ်ဳပ္ 1:1",
			"၂​. ရာ​ဇ​ဝင္​ခ်ဳပ္ 1:1",
			"၂​. ရာဇဝင္ခ်ဳပ္ 1:1",
			"၂​. ရာဇဝင်ချုပ် 1:1",
			"၂​. ရာ​ခ်ဳပ္၊ 1:1",
			"၂​. ရာ​ချုပ် 1:1",
			"၂​. ရာ​ခ်ဳပ္ 1:1",
			"၂​. ရာခ်ဳပ္၊ 1:1",
			"၂​. ရာချုပ် 1:1",
			"၂​. ရာခ်ဳပ္ 1:1",
			"ရာဇဝင္ခ်ဳပ္ဒုတိယေစာင္ 1:1",
			"ရာဇဝင်ချုပ်ဒုတိယစောင် 1:1",
			"ရာဇဝံသကျမ်းဒုတိယတွဲ 1:1",
			"၆​ ရာ၊ 1:1",
			"၆ ရာ၊ 1:1",
			"၆ရာ 1:1",
			"ရာ ဇ ဝံ သ ကျမ်း ဒု တိ ယ တွဲ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (mya)", () => {
		assert.equal(p.parse("ဧဇရမွတ္စာ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ဧဇရမှတ်စာ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ဧ​ဇ​ရ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ဧ​ဇ၊ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ဧဇရ။ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ဧဇ၊ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ဧဇရ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ဧဇ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ဧ ဇ ရ။ 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (mya)", () => {
		const samples = [
			"ဧဇရမွတ္စာ 1:1",
			"ဧဇရမှတ်စာ 1:1",
			"ဧ​ဇ​ရ 1:1",
			"ဧ​ဇ၊ 1:1",
			"ဧဇရ။ 1:1",
			"ဧဇ၊ 1:1",
			"ဧဇရ 1:1",
			"ဧဇ 1:1",
			"ဧ ဇ ရ။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (mya)", () => {
		assert.equal(p.parse("နေဟမိမှတ်စာ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ေနဟမိမွတ္စာ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("နေ​ဟ​မိ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ေန​ဟ​မိ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("နေဟမိ။ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("နေဟမိ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ေနဟမိ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("နေ၊ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ေန၊ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("နေ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ေန 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("နေ ဟ မိ။ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (mya)", () => {
		const samples = [
			"နေဟမိမှတ်စာ 1:1",
			"ေနဟမိမွတ္စာ 1:1",
			"နေ​ဟ​မိ 1:1",
			"ေန​ဟ​မိ 1:1",
			"နေဟမိ။ 1:1",
			"နေဟမိ 1:1",
			"ေနဟမိ 1:1",
			"နေ၊ 1:1",
			"ေန၊ 1:1",
			"နေ 1:1",
			"ေန 1:1",
			"နေ ဟ မိ။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (mya)", () => {
		assert.equal(p.parse("ဧသတာဝတ္ထု 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ဧသတာဝတၳဳ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ဧ​သ​တာ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ဧသတာ။ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ဧ​သ၊ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ဧသတာ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ဧသ၊ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ဧသ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ဧ သ တာ။ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (mya)", () => {
		const samples = [
			"ဧသတာဝတ္ထု 1:1",
			"ဧသတာဝတၳဳ 1:1",
			"ဧ​သ​တာ 1:1",
			"ဧသတာ။ 1:1",
			"ဧ​သ၊ 1:1",
			"ဧသတာ 1:1",
			"ဧသ၊ 1:1",
			"ဧသ 1:1",
			"ဧ သ တာ။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (mya)", () => {
		assert.equal(p.parse("ယောဘဝတ္တု။ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ယောဘဝတ္ထု 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ေယာဘဝတၳဳ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ေယာ​ဘ၊ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ယောဘ၊ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ယောဘ။ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ေယာ​ဘ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ေယာဘ၊ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ယောဘ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ေယာဘ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ယော ဘ။ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (mya)", () => {
		const samples = [
			"ယောဘဝတ္တု။ 1:1",
			"ယောဘဝတ္ထု 1:1",
			"ေယာဘဝတၳဳ 1:1",
			"ေယာ​ဘ၊ 1:1",
			"ယောဘ၊ 1:1",
			"ယောဘ။ 1:1",
			"ေယာ​ဘ 1:1",
			"ေယာဘ၊ 1:1",
			"ယောဘ 1:1",
			"ေယာဘ 1:1",
			"ယော ဘ။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (mya)", () => {
		assert.equal(p.parse("ဆာလံကျမ်း 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ဆာလံက်မ္း 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ဆာ​လံ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ဆာလံ။ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ဆာလံ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ဆာ၊ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ဆာ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (mya)", () => {
		const samples = [
			"ဆာလံကျမ်း 1:1",
			"ဆာလံက်မ္း 1:1",
			"ဆာ​လံ 1:1",
			"ဆာလံ။ 1:1",
			"ဆာလံ 1:1",
			"ဆာ၊ 1:1",
			"ဆာ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (mya)", () => {
		assert.equal(p.parse("နယပုံပြင်ကျမ်း။ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("သုတ္တံကျမ်း။ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("သုတ္တံကျမ်း 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("သုတၱံက်မ္း 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("သု​တၱံ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("သုတ္တံ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("သုတၱံ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("သု၊ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("သု 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("န ယ ပုံ ပြင် ကျမ်း။ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (mya)", () => {
		const samples = [
			"နယပုံပြင်ကျမ်း။ 1:1",
			"သုတ္တံကျမ်း။ 1:1",
			"သုတ္တံကျမ်း 1:1",
			"သုတၱံက်မ္း 1:1",
			"သု​တၱံ 1:1",
			"သုတ္တံ 1:1",
			"သုတၱံ 1:1",
			"သု၊ 1:1",
			"သု 1:1",
			"န ယ ပုံ ပြင် ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (mya)", () => {
		assert.equal(p.parse("အာစရိယောဝါဒကျမ်း။ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ဒေသနာကျမ်း။ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ဒေသနာကျမ်း 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ေဒသနာက်မ္း 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ေဒ​သ​နာ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ဒေသနာ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ေဒသနာ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ဒေ၊ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ေဒ၊ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ဒေ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ေဒ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("အာ စ ရိ ယော ဝါ ဒ ကျမ်း။ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (mya)", () => {
		const samples = [
			"အာစရိယောဝါဒကျမ်း။ 1:1",
			"ဒေသနာကျမ်း။ 1:1",
			"ဒေသနာကျမ်း 1:1",
			"ေဒသနာက်မ္း 1:1",
			"ေဒ​သ​နာ 1:1",
			"ဒေသနာ 1:1",
			"ေဒသနာ 1:1",
			"ဒေ၊ 1:1",
			"ေဒ၊ 1:1",
			"ဒေ 1:1",
			"ေဒ 1:1",
			"အာ စ ရိ ယော ဝါ ဒ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (mya)", () => {
		assert.equal(p.parse("ရှောလမုန်သီချင်း။ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ရှောလမုန်သီချင်း 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ေ႐ွာလမုန္သီခ်င္း 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("သီ​ခ်င္း၊ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ဂီတမေဒဏီ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("သီခ်င္း၊ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("သီချင်း 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("သီခ်င္း 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("သီ၊ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("သီ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ဂီ တ မေ ဒ ဏီ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (mya)", () => {
		const samples = [
			"ရှောလမုန်သီချင်း။ 1:1",
			"ရှောလမုန်သီချင်း 1:1",
			"ေ႐ွာလမုန္သီခ်င္း 1:1",
			"သီ​ခ်င္း၊ 1:1",
			"ဂီတမေဒဏီ 1:1",
			"သီခ်င္း၊ 1:1",
			"သီချင်း 1:1",
			"သီခ်င္း 1:1",
			"သီ၊ 1:1",
			"သီ 1:1",
			"ဂီ တ မေ ဒ ဏီ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (mya)", () => {
		assert.equal(p.parse("ယေရမိအနာဂတ္တိကျမ်း 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ေယရမိအနာဂတၱိက်မ္း 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ယေရမိကျမ်း။ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ယေ​ရ​မိ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ေယ​ရ​မိ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ယေရမိ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ေယရမိ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ယေ၊ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ေယ၊ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ယေ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ေယ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ယေ ရ မိ ကျမ်း။ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ေယ​ရ​မိ​ 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (mya)", () => {
		const samples = [
			"ယေရမိအနာဂတ္တိကျမ်း 1:1",
			"ေယရမိအနာဂတၱိက်မ္း 1:1",
			"ယေရမိကျမ်း။ 1:1",
			"ယေ​ရ​မိ 1:1",
			"ေယ​ရ​မိ 1:1",
			"ယေရမိ 1:1",
			"ေယရမိ 1:1",
			"ယေ၊ 1:1",
			"ေယ၊ 1:1",
			"ယေ 1:1",
			"ေယ 1:1",
			"ယေ ရ မိ ကျမ်း။ 1:1",
			"ေယ​ရ​မိ​ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (mya)", () => {
		assert.equal(p.parse("ယေဇကျေလအနာဂတ္တိကျမ်း 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ေယဇေက်လအနာဂတၱိက်မ္း 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ယေဇကျေလကျမ်း။ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ယေ​ဇ​ကျေ​လ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ေယ​ဇ​ေက်​လ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ယေဇကျေလ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ေယဇေက်လ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ေယ​ဇ၊ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ယေဇ၊ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ေယဇ၊ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ယေဇ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ေယဇ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ယေ ဇ ကျေ လ ကျမ်း။ 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (mya)", () => {
		const samples = [
			"ယေဇကျေလအနာဂတ္တိကျမ်း 1:1",
			"ေယဇေက်လအနာဂတၱိက်မ္း 1:1",
			"ယေဇကျေလကျမ်း။ 1:1",
			"ယေ​ဇ​ကျေ​လ 1:1",
			"ေယ​ဇ​ေက်​လ 1:1",
			"ယေဇကျေလ 1:1",
			"ေယဇေက်လ 1:1",
			"ေယ​ဇ၊ 1:1",
			"ယေဇ၊ 1:1",
			"ေယဇ၊ 1:1",
			"ယေဇ 1:1",
			"ေယဇ 1:1",
			"ယေ ဇ ကျေ လ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (mya)", () => {
		assert.equal(p.parse("ဒံယေလအနာဂတ္တိကျမ်း 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ဒံေယလအနာဂတၱိက်မ္း 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ဒံယေလကျမ်း။ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ဒံ​ယေ​လ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ဒံ​ေယ​လ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ဒံယေလ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ဒံေယလ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ဒံ၊ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ဒံ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ဒံ ယေ လ ကျမ်း။ 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (mya)", () => {
		const samples = [
			"ဒံယေလအနာဂတ္တိကျမ်း 1:1",
			"ဒံေယလအနာဂတၱိက်မ္း 1:1",
			"ဒံယေလကျမ်း။ 1:1",
			"ဒံ​ယေ​လ 1:1",
			"ဒံ​ေယ​လ 1:1",
			"ဒံယေလ 1:1",
			"ဒံေယလ 1:1",
			"ဒံ၊ 1:1",
			"ဒံ 1:1",
			"ဒံ ယေ လ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (mya)", () => {
		assert.equal(p.parse("ဟောရှေအနာဂတ္တိကျမ်း 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ေဟာေ႐ွအနာဂတၱိက်မ္း 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ဟောရှေကျမ်း။ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ဟော​ရှေ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ေဟာ​ေရွ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ဟောရှေ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ေဟာေရွ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ဟော၊ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ေဟာ၊ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ဟော 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ေဟာ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ဟော ရှေ ကျမ်း။ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (mya)", () => {
		const samples = [
			"ဟောရှေအနာဂတ္တိကျမ်း 1:1",
			"ေဟာေ႐ွအနာဂတၱိက်မ္း 1:1",
			"ဟောရှေကျမ်း။ 1:1",
			"ဟော​ရှေ 1:1",
			"ေဟာ​ေရွ 1:1",
			"ဟောရှေ 1:1",
			"ေဟာေရွ 1:1",
			"ဟော၊ 1:1",
			"ေဟာ၊ 1:1",
			"ဟော 1:1",
			"ေဟာ 1:1",
			"ဟော ရှေ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (mya)", () => {
		assert.equal(p.parse("ယောလအနာဂတ္တိကျမ်း 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ေယာလအနာဂတၱိက်မ္း 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ယောလကျမ်း။ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ေယာ​လ၊ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ယော​လ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ယောလ၊ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ေယာ​လ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ေယာလ၊ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ယောလ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ေယာလ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ယော လ ကျမ်း။ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (mya)", () => {
		const samples = [
			"ယောလအနာဂတ္တိကျမ်း 1:1",
			"ေယာလအနာဂတၱိက်မ္း 1:1",
			"ယောလကျမ်း။ 1:1",
			"ေယာ​လ၊ 1:1",
			"ယော​လ 1:1",
			"ယောလ၊ 1:1",
			"ေယာ​လ 1:1",
			"ေယာလ၊ 1:1",
			"ယောလ 1:1",
			"ေယာလ 1:1",
			"ယော လ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (mya)", () => {
		assert.equal(p.parse("အာမုတ်အနာဂတ္တိကျမ်း 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("အာမုတ္အနာဂတၱိက်မ္း 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("အာမုတ်ကျမ်း။ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("အာ​မုတ္ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("အာ​မုတ် 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("အာမုတ္ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("အာမုတ် 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("အာ၊ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("အာ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("အာ မုတ် ကျမ်း။ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (mya)", () => {
		const samples = [
			"အာမုတ်အနာဂတ္တိကျမ်း 1:1",
			"အာမုတ္အနာဂတၱိက်မ္း 1:1",
			"အာမုတ်ကျမ်း။ 1:1",
			"အာ​မုတ္ 1:1",
			"အာ​မုတ် 1:1",
			"အာမုတ္ 1:1",
			"အာမုတ် 1:1",
			"အာ၊ 1:1",
			"အာ 1:1",
			"အာ မုတ် ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (mya)", () => {
		assert.equal(p.parse("ဩဗဒိအနာဂတ္တိကျမ်း 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ဩဗဒိအနာဂတၱိက်မ္း 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ဩဗဒိကျမ်း။ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ၾသ​ဗ​ဒိ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("သြ​ဗ​ဒိ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ဩ​ဗ​ဒိ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ၾသဗဒိ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("သြဗဒိ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ဩဗဒိ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ၾသ၊ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ဩ၊ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ဩ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ဩ ဗ ဒိ ကျမ်း။ 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (mya)", () => {
		const samples = [
			"ဩဗဒိအနာဂတ္တိကျမ်း 1:1",
			"ဩဗဒိအနာဂတၱိက်မ္း 1:1",
			"ဩဗဒိကျမ်း။ 1:1",
			"ၾသ​ဗ​ဒိ 1:1",
			"သြ​ဗ​ဒိ 1:1",
			"ဩ​ဗ​ဒိ 1:1",
			"ၾသဗဒိ 1:1",
			"သြဗဒိ 1:1",
			"ဩဗဒိ 1:1",
			"ၾသ၊ 1:1",
			"ဩ၊ 1:1",
			"ဩ 1:1",
			"ဩ ဗ ဒိ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (mya)", () => {
		assert.equal(p.parse("ယောနကျမ်း 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ယောနဝတ္ထု 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ေယာနဝတၳဳ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ေယာ​န၊ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ယော​န 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ယောန၊ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ေယာ​န 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ေယာန၊ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ယောန 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ေယာန 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ယော န ကျမ်း 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ေယာ​န​ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (mya)", () => {
		const samples = [
			"ယောနကျမ်း 1:1",
			"ယောနဝတ္ထု 1:1",
			"ေယာနဝတၳဳ 1:1",
			"ေယာ​န၊ 1:1",
			"ယော​န 1:1",
			"ယောန၊ 1:1",
			"ေယာ​န 1:1",
			"ေယာန၊ 1:1",
			"ယောန 1:1",
			"ေယာန 1:1",
			"ယော န ကျမ်း 1:1",
			"ေယာ​န​ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (mya)", () => {
		assert.equal(p.parse("မိက္ခာအနာဂတ္တိကျမ်း 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("မိကၡာအနာဂတၱိက်မ္း 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("မိက္ခာကျမ်း။ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("မိ​ကၡာ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("မိက္ခာ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("မိကၡာ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("မိ၊ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("မိ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("မိ က္ခာ ကျမ်း။ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("မိ​ကၡာ​ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (mya)", () => {
		const samples = [
			"မိက္ခာအနာဂတ္တိကျမ်း 1:1",
			"မိကၡာအနာဂတၱိက်မ္း 1:1",
			"မိက္ခာကျမ်း။ 1:1",
			"မိ​ကၡာ 1:1",
			"မိက္ခာ 1:1",
			"မိကၡာ 1:1",
			"မိ၊ 1:1",
			"မိ 1:1",
			"မိ က္ခာ ကျမ်း။ 1:1",
			"မိ​ကၡာ​ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (mya)", () => {
		assert.equal(p.parse("နာဟုံအနာဂတ္တိကျမ်း 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("နာဟုံအနာဂတၱိက်မ္း 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("နာဟုံကျမ်း။ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("နာ​ဟုံ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("နာဟုံ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("နာ၊ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("နာ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("နာ ဟုံ ကျမ်း။ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (mya)", () => {
		const samples = [
			"နာဟုံအနာဂတ္တိကျမ်း 1:1",
			"နာဟုံအနာဂတၱိက်မ္း 1:1",
			"နာဟုံကျမ်း။ 1:1",
			"နာ​ဟုံ 1:1",
			"နာဟုံ 1:1",
			"နာ၊ 1:1",
			"နာ 1:1",
			"နာ ဟုံ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (mya)", () => {
		assert.equal(p.parse("ဟာဗက္ကုတ်အနာဂတ္တိကျမ်း 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ဟာဗကၠဳတ္အနာဂတၱိက်မ္း 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ဟဗက္ကုတ်ကျမ်း။ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ဟ​ဗ​ကၠဳတ္ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ဟ​ဗက္ကုတ် 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ဟ​ဗကၠဳတ္ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ဟဗက္ကုတ် 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ဟဗကၠဳတ္ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ဟ​ဗ၊ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ဟဗ၊ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ဟဗ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ဟ ဗ က္ကုတ် ကျမ်း။ 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (mya)", () => {
		const samples = [
			"ဟာဗက္ကုတ်အနာဂတ္တိကျမ်း 1:1",
			"ဟာဗကၠဳတ္အနာဂတၱိက်မ္း 1:1",
			"ဟဗက္ကုတ်ကျမ်း။ 1:1",
			"ဟ​ဗ​ကၠဳတ္ 1:1",
			"ဟ​ဗက္ကုတ် 1:1",
			"ဟ​ဗကၠဳတ္ 1:1",
			"ဟဗက္ကုတ် 1:1",
			"ဟဗကၠဳတ္ 1:1",
			"ဟ​ဗ၊ 1:1",
			"ဟဗ၊ 1:1",
			"ဟဗ 1:1",
			"ဟ ဗ က္ကုတ် ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (mya)", () => {
		assert.equal(p.parse("ဇေဖနိအနာဂတ္တိကျမ်း 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ေဇဖနိအနာဂတၱိက်မ္း 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ဇေဖနိကျမ်း။ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ေဇ​ဖ​နိ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ဇေဖနိ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ေဇဖနိ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ဇေ၊ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ေဇ၊ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ဇေ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ေဇ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ဇေ ဖ နိ ကျမ်း။ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (mya)", () => {
		const samples = [
			"ဇေဖနိအနာဂတ္တိကျမ်း 1:1",
			"ေဇဖနိအနာဂတၱိက်မ္း 1:1",
			"ဇေဖနိကျမ်း။ 1:1",
			"ေဇ​ဖ​နိ 1:1",
			"ဇေဖနိ 1:1",
			"ေဇဖနိ 1:1",
			"ဇေ၊ 1:1",
			"ေဇ၊ 1:1",
			"ဇေ 1:1",
			"ေဇ 1:1",
			"ဇေ ဖ နိ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (mya)", () => {
		assert.equal(p.parse("ဟဂ္ဂဲအနာဂတ္တိကျမ်း 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ဟဂၢဲအနာဂတၱိက်မ္း 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ဟဂ္ဂဲကျမ်း။ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ဟ​ဂၢဲ၊ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ဟဂ္ဂဲ၊ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ဟ​ဂၢဲ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ဟဂၢဲ၊ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ဟဂ္ဂဲ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ဟဂၢဲ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ဟ္ဂဲ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ဟ ဂ္ဂဲ ကျမ်း။ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (mya)", () => {
		const samples = [
			"ဟဂ္ဂဲအနာဂတ္တိကျမ်း 1:1",
			"ဟဂၢဲအနာဂတၱိက်မ္း 1:1",
			"ဟဂ္ဂဲကျမ်း။ 1:1",
			"ဟ​ဂၢဲ၊ 1:1",
			"ဟဂ္ဂဲ၊ 1:1",
			"ဟ​ဂၢဲ 1:1",
			"ဟဂၢဲ၊ 1:1",
			"ဟဂ္ဂဲ 1:1",
			"ဟဂၢဲ 1:1",
			"ဟ္ဂဲ 1:1",
			"ဟ ဂ္ဂဲ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (mya)", () => {
		assert.equal(p.parse("ဇာခရိအနာဂတ္တိကျမ်း 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ဇာခရိအနာဂတၱိက်မ္း 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ဇာခရိကျမ်း။ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ဇာ​ခ​ရိ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ဇာခရိ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ဇာ၊ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ဇာ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ဇာ ခ ရိ ကျမ်း။ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (mya)", () => {
		const samples = [
			"ဇာခရိအနာဂတ္တိကျမ်း 1:1",
			"ဇာခရိအနာဂတၱိက်မ္း 1:1",
			"ဇာခရိကျမ်း။ 1:1",
			"ဇာ​ခ​ရိ 1:1",
			"ဇာခရိ 1:1",
			"ဇာ၊ 1:1",
			"ဇာ 1:1",
			"ဇာ ခ ရိ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (mya)", () => {
		assert.equal(p.parse("မာလခိအနာဂတ္တိကျမ်း 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("မာလခိအနာဂတၱိက်မ္း 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("မာလခိကျမ်း။ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("မာ​လ​ခိ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("မာ​လ၊ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("မာလခိ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("မာလ၊ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("မာလ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("မာ လ ခိ ကျမ်း။ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (mya)", () => {
		const samples = [
			"မာလခိအနာဂတ္တိကျမ်း 1:1",
			"မာလခိအနာဂတၱိက်မ္း 1:1",
			"မာလခိကျမ်း။ 1:1",
			"မာ​လ​ခိ 1:1",
			"မာ​လ၊ 1:1",
			"မာလခိ 1:1",
			"မာလ၊ 1:1",
			"မာလ 1:1",
			"မာ လ ခိ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mya)", () => {
		assert.equal(p.parse("ရွင္မႆဲခရစ္ဝင္ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ရှင်မဿဲခရစ်ဝင် 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ရွင္​မႆဲ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ရှင်မဿဲ။ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ရွင္မႆဲ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ရှင်မဿဲ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("မဿဲ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("မ၊ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("မ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ရှင် မဿဲ။ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mya)", () => {
		const samples = [
			"ရွင္မႆဲခရစ္ဝင္ 1:1",
			"ရှင်မဿဲခရစ်ဝင် 1:1",
			"ရွင္​မႆဲ 1:1",
			"ရှင်မဿဲ။ 1:1",
			"ရွင္မႆဲ 1:1",
			"ရှင်မဿဲ 1:1",
			"မဿဲ 1:1",
			"မ၊ 1:1",
			"မ 1:1",
			"ရှင် မဿဲ။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mya)", () => {
		assert.equal(p.parse("႐ွင္မာကုခရစ္ဝင္ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ရှင်မာကုခရစ်ဝင် 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ရွင္​မာ​ကု 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ရွင္မာကု 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ရှင်မာကု 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("မာကု 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("မာ၊ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("မာ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ရှင် မာ ကု 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mya)", () => {
		const samples = [
			"႐ွင္မာကုခရစ္ဝင္ 1:1",
			"ရှင်မာကုခရစ်ဝင် 1:1",
			"ရွင္​မာ​ကု 1:1",
			"ရွင္မာကု 1:1",
			"ရှင်မာကု 1:1",
			"မာကု 1:1",
			"မာ၊ 1:1",
			"မာ 1:1",
			"ရှင် မာ ကု 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mya)", () => {
		assert.equal(p.parse("႐ွင္လုကာခရစ္ဝင္ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ရှင်လုကာခရစ်ဝင် 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ရွင္​လု​ကာ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ရွင္လုကာ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ရှင်လုကာ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("လုကာ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("လု၊ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("လု 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ရှင် လု ကာ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mya)", () => {
		const samples = [
			"႐ွင္လုကာခရစ္ဝင္ 1:1",
			"ရှင်လုကာခရစ်ဝင် 1:1",
			"ရွင္​လု​ကာ 1:1",
			"ရွင္လုကာ 1:1",
			"ရှင်လုကာ 1:1",
			"လုကာ 1:1",
			"လု၊ 1:1",
			"လု 1:1",
			"ရှင် လု ကာ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mya)", () => {
		assert.equal(p.parse("ယောဟန်၏ဩဝါဒကျမ်းပဌမစောင်။ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ရွင္ေယာဟန္ဩဝါဒစာပထမေစာင္ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ရှင်ယောဟန်ဩဝါဒစာပထမစောင် 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁ယော 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁ေယာ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁ ရွင္​ေယာ​ဟန္ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁ ရွင္ေယာဟန္ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁ ရှင်ယောဟန် 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁ ယောဟန် 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁ ေယာဟန္ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁ ယော၊ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁ ေယာ၊ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁ ယော 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁. ရွင္​ေယာ​ဟန္ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁. ရွင္ေယာဟန္ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁. ရှင်ယောဟန် 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁. ယောဟန် 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁. ေယာဟန္ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁. ယော၊ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁. ေယာ၊ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("၁. ယော 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ယော ဟန်၏ ဩ ဝါ ဒ ကျမ်း ပ ဌ မ စောင်။ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mya)", () => {
		const samples = [
			"ယောဟန်၏ဩဝါဒကျမ်းပဌမစောင်။ 1:1",
			"ရွင္ေယာဟန္ဩဝါဒစာပထမေစာင္ 1:1",
			"ရှင်ယောဟန်ဩဝါဒစာပထမစောင် 1:1",
			"၁ယော 1:1",
			"၁ေယာ 1:1",
			"၁ ရွင္​ေယာ​ဟန္ 1:1",
			"၁ ရွင္ေယာဟန္ 1:1",
			"၁ ရှင်ယောဟန် 1:1",
			"၁ ယောဟန် 1:1",
			"၁ ေယာဟန္ 1:1",
			"၁ ယော၊ 1:1",
			"၁ ေယာ၊ 1:1",
			"၁ ယော 1:1",
			"၁. ရွင္​ေယာ​ဟန္ 1:1",
			"၁. ရွင္ေယာဟန္ 1:1",
			"၁. ရှင်ယောဟန် 1:1",
			"၁. ယောဟန် 1:1",
			"၁. ေယာဟန္ 1:1",
			"၁. ယော၊ 1:1",
			"၁. ေယာ၊ 1:1",
			"၁. ယော 1:1",
			"ယော ဟန်၏ ဩ ဝါ ဒ ကျမ်း ပ ဌ မ စောင်။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mya)", () => {
		assert.equal(p.parse("႐ွင္ေယာဟန္ဩဝါဒစာဒုတိယေစာင္ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ရှင်ယောဟန်ဩဝါဒစာဒုတိယစောင် 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂ယော 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂ေယာ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂ ရွင္​ေယာ​ဟန္ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂ ရွင္ေယာဟန္ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂ ရှင်ယောဟန် 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂ ယောဟန်။ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂ ယောဟန် 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂ ေယာဟန္ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂ ယော၊ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂ ေယာ၊ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂ ယော 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂. ရွင္​ေယာ​ဟန္ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂. ရွင္ေယာဟန္ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂. ရှင်ယောဟန် 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂. ယောဟန်။ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂. ယောဟန် 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂. ေယာဟန္ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂. ယော၊ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂. ေယာ၊ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂. ယော 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂​ ရွင္​ေယာ​ဟန္ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂​ ရွင္ေယာဟန္ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂​ ရှင်ယောဟန် 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂​ ယောဟန်။ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂​ ယောဟန် 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂​ ေယာဟန္ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂​ ယော၊ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂​ ေယာ၊ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂​ ယော 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂​. ရွင္​ေယာ​ဟန္ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂​. ရွင္ေယာဟန္ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂​. ရှင်ယောဟန် 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂​. ယောဟန်။ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂​. ယောဟန် 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂​. ေယာဟန္ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂​. ယော၊ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂​. ေယာ၊ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂​. ယော 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("၂ ယော ဟန်။ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mya)", () => {
		const samples = [
			"႐ွင္ေယာဟန္ဩဝါဒစာဒုတိယေစာင္ 1:1",
			"ရှင်ယောဟန်ဩဝါဒစာဒုတိယစောင် 1:1",
			"၂ယော 1:1",
			"၂ေယာ 1:1",
			"၂ ရွင္​ေယာ​ဟန္ 1:1",
			"၂ ရွင္ေယာဟန္ 1:1",
			"၂ ရှင်ယောဟန် 1:1",
			"၂ ယောဟန်။ 1:1",
			"၂ ယောဟန် 1:1",
			"၂ ေယာဟန္ 1:1",
			"၂ ယော၊ 1:1",
			"၂ ေယာ၊ 1:1",
			"၂ ယော 1:1",
			"၂. ရွင္​ေယာ​ဟန္ 1:1",
			"၂. ရွင္ေယာဟန္ 1:1",
			"၂. ရှင်ယောဟန် 1:1",
			"၂. ယောဟန်။ 1:1",
			"၂. ယောဟန် 1:1",
			"၂. ေယာဟန္ 1:1",
			"၂. ယော၊ 1:1",
			"၂. ေယာ၊ 1:1",
			"၂. ယော 1:1",
			"၂​ ရွင္​ေယာ​ဟန္ 1:1",
			"၂​ ရွင္ေယာဟန္ 1:1",
			"၂​ ရှင်ယောဟန် 1:1",
			"၂​ ယောဟန်။ 1:1",
			"၂​ ယောဟန် 1:1",
			"၂​ ေယာဟန္ 1:1",
			"၂​ ယော၊ 1:1",
			"၂​ ေယာ၊ 1:1",
			"၂​ ယော 1:1",
			"၂​. ရွင္​ေယာ​ဟန္ 1:1",
			"၂​. ရွင္ေယာဟန္ 1:1",
			"၂​. ရှင်ယောဟန် 1:1",
			"၂​. ယောဟန်။ 1:1",
			"၂​. ယောဟန် 1:1",
			"၂​. ေယာဟန္ 1:1",
			"၂​. ယော၊ 1:1",
			"၂​. ေယာ၊ 1:1",
			"၂​. ယော 1:1",
			"၂ ယော ဟန်။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mya)", () => {
		assert.equal(p.parse("႐ွင္ေယာဟန္ဩဝါဒစာတတိယေစာင္ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("ရှင်ယောဟန်ဩဝါဒစာတတိယစောင် 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("၃ ရွင္​ေယာ​ဟန္ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("၃ ရွင္ေယာဟန္ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("၃ ရှင်ယောဟန် 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("၃ ယောဟန်။ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("၃ ယောဟန် 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("၃ ေယာဟန္ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("၃ ယော၊ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("၃ ေယာ၊ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("၃ ယော 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("၃ယော 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("၃ေယာ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("၃ ယော ဟန်။ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mya)", () => {
		const samples = [
			"႐ွင္ေယာဟန္ဩဝါဒစာတတိယေစာင္ 1:1",
			"ရှင်ယောဟန်ဩဝါဒစာတတိယစောင် 1:1",
			"၃ ရွင္​ေယာ​ဟန္ 1:1",
			"၃ ရွင္ေယာဟန္ 1:1",
			"၃ ရှင်ယောဟန် 1:1",
			"၃ ယောဟန်။ 1:1",
			"၃ ယောဟန် 1:1",
			"၃ ေယာဟန္ 1:1",
			"၃ ယော၊ 1:1",
			"၃ ေယာ၊ 1:1",
			"၃ ယော 1:1",
			"၃ယော 1:1",
			"၃ေယာ 1:1",
			"၃ ယော ဟန်။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mya)", () => {
		assert.equal(p.parse("႐ွင္ေယာဟန္ခရစ္ဝင္ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ရှင်ယောဟန်ခရစ်ဝင် 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ရွင္​ေယာ​ဟန္ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ရွင္ေယာဟန္ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ရှင်ယောဟန် 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ယောဟန် 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ယော၊ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ေယာ၊ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ယော 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ေယာ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mya)", () => {
		const samples = [
			"႐ွင္ေယာဟန္ခရစ္ဝင္ 1:1",
			"ရှင်ယောဟန်ခရစ်ဝင် 1:1",
			"ရွင္​ေယာ​ဟန္ 1:1",
			"ရွင္ေယာဟန္ 1:1",
			"ရှင်ယောဟန် 1:1",
			"ယောဟန် 1:1",
			"ယော၊ 1:1",
			"ေယာ၊ 1:1",
			"ယော 1:1",
			"ေယာ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mya)", () => {
		assert.equal(p.parse("တမန်တော်ဝတ္ထု။ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("တမန်တော်ဝတ္ထု 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("တမန္ေတာ္ဝတၳဳ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("တ​မန္​ေတာ္ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("တမန္ေတာ္ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("တမန်တော် 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("တ၊ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("တ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("တ မန် တော် ဝ တ္ထု။ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("တ​မန္​ေတာ္​ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mya)", () => {
		const samples = [
			"တမန်တော်ဝတ္ထု။ 1:1",
			"တမန်တော်ဝတ္ထု 1:1",
			"တမန္ေတာ္ဝတၳဳ 1:1",
			"တ​မန္​ေတာ္ 1:1",
			"တမန္ေတာ္ 1:1",
			"တမန်တော် 1:1",
			"တ၊ 1:1",
			"တ 1:1",
			"တ မန် တော် ဝ တ္ထု။ 1:1",
			"တ​မန္​ေတာ္​ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mya)", () => {
		assert.equal(p.parse("ရောမဩဝါဒကျမ်း။ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ရောမဩဝါဒစာ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ေရာမဩဝါဒစာ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ရော​မ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ေရာ​မ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ရော၊ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ရောမ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ေရာ၊ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ေရာမ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ရော 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ေရာ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ရော မ ဩ ဝါ ဒ ကျမ်း။ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mya)", () => {
		const samples = [
			"ရောမဩဝါဒကျမ်း။ 1:1",
			"ရောမဩဝါဒစာ 1:1",
			"ေရာမဩဝါဒစာ 1:1",
			"ရော​မ 1:1",
			"ေရာ​မ 1:1",
			"ရော၊ 1:1",
			"ရောမ 1:1",
			"ေရာ၊ 1:1",
			"ေရာမ 1:1",
			"ရော 1:1",
			"ေရာ 1:1",
			"ရော မ ဩ ဝါ ဒ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mya)", () => {
		assert.equal(p.parse("၁ ကောရိန္သုဩဝါဒကျမ်း 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁ ေကာ​ရိ​ႏ္သဳ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁ ကောရိန္သု 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁ ေကာရိန္သု 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁ ေကာရိႏ္သဳ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁ ကော၊ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁ ေကာ၊ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁ ကော 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁. ကောရိန္သုဩဝါဒကျမ်း 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁. ေကာ​ရိ​ႏ္သဳ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁. ကောရိန္သု 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁. ေကာရိန္သု 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁. ေကာရိႏ္သဳ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁. ကော၊ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁. ေကာ၊ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁. ကော 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ကောရိန္သုဩဝါဒစာပထမစောင် 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ေကာရိန္သုဩဝါဒစာပထမေစာင္ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁ကော 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁ေကာ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁ ကော ရိ န္သု ဩ ဝါ ဒ ကျမ်း 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("၁ ေကာ​ရိ​ႏ္သဳ​ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mya)", () => {
		const samples = [
			"၁ ကောရိန္သုဩဝါဒကျမ်း 1:1",
			"၁ ေကာ​ရိ​ႏ္သဳ 1:1",
			"၁ ကောရိန္သု 1:1",
			"၁ ေကာရိန္သု 1:1",
			"၁ ေကာရိႏ္သဳ 1:1",
			"၁ ကော၊ 1:1",
			"၁ ေကာ၊ 1:1",
			"၁ ကော 1:1",
			"၁. ကောရိန္သုဩဝါဒကျမ်း 1:1",
			"၁. ေကာ​ရိ​ႏ္သဳ 1:1",
			"၁. ကောရိန္သု 1:1",
			"၁. ေကာရိန္သု 1:1",
			"၁. ေကာရိႏ္သဳ 1:1",
			"၁. ကော၊ 1:1",
			"၁. ေကာ၊ 1:1",
			"၁. ကော 1:1",
			"ကောရိန္သုဩဝါဒစာပထမစောင် 1:1",
			"ေကာရိန္သုဩဝါဒစာပထမေစာင္ 1:1",
			"၁ကော 1:1",
			"၁ေကာ 1:1",
			"၁ ကော ရိ န္သု ဩ ဝါ ဒ ကျမ်း 1:1",
			"၁ ေကာ​ရိ​ႏ္သဳ​ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mya)", () => {
		assert.equal(p.parse("၂ ကောရိန္သုဩဝါဒကျမ်း။ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂ ေကာ​ရိ​ႏ္သဳ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂ ကောရိန္သု 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂ ေကာရိန္သု 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂ ေကာရိႏ္သဳ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂ ကော၊ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂ ေကာ၊ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂ ကော 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂. ကောရိန္သုဩဝါဒကျမ်း။ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂. ေကာ​ရိ​ႏ္သဳ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂. ကောရိန္သု 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂. ေကာရိန္သု 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂. ေကာရိႏ္သဳ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂. ကော၊ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂. ေကာ၊ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂. ကော 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂​ ကောရိန္သုဩဝါဒကျမ်း။ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂​ ေကာ​ရိ​ႏ္သဳ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂​ ကောရိန္သု 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂​ ေကာရိန္သု 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂​ ေကာရိႏ္သဳ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂​ ကော၊ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂​ ေကာ၊ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂​ ကော 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂​. ကောရိန္သုဩဝါဒကျမ်း။ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂​. ေကာ​ရိ​ႏ္သဳ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂​. ကောရိန္သု 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂​. ေကာရိန္သု 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂​. ေကာရိႏ္သဳ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂​. ကော၊ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂​. ေကာ၊ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂​. ကော 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ကောရိန္သုဩဝါဒစာဒုတိယစောင် 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ေကာရိန္သုဩဝါဒစာဒုတိယေစာင္ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂ကော 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂ေကာ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂ ကော ရိ န္သု ဩ ဝါ ဒ ကျမ်း။ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("၂ ေကာ​ရိ​ႏ္သဳ​ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mya)", () => {
		const samples = [
			"၂ ကောရိန္သုဩဝါဒကျမ်း။ 1:1",
			"၂ ေကာ​ရိ​ႏ္သဳ 1:1",
			"၂ ကောရိန္သု 1:1",
			"၂ ေကာရိန္သု 1:1",
			"၂ ေကာရိႏ္သဳ 1:1",
			"၂ ကော၊ 1:1",
			"၂ ေကာ၊ 1:1",
			"၂ ကော 1:1",
			"၂. ကောရိန္သုဩဝါဒကျမ်း။ 1:1",
			"၂. ေကာ​ရိ​ႏ္သဳ 1:1",
			"၂. ကောရိန္သု 1:1",
			"၂. ေကာရိန္သု 1:1",
			"၂. ေကာရိႏ္သဳ 1:1",
			"၂. ကော၊ 1:1",
			"၂. ေကာ၊ 1:1",
			"၂. ကော 1:1",
			"၂​ ကောရိန္သုဩဝါဒကျမ်း။ 1:1",
			"၂​ ေကာ​ရိ​ႏ္သဳ 1:1",
			"၂​ ကောရိန္သု 1:1",
			"၂​ ေကာရိန္သု 1:1",
			"၂​ ေကာရိႏ္သဳ 1:1",
			"၂​ ကော၊ 1:1",
			"၂​ ေကာ၊ 1:1",
			"၂​ ကော 1:1",
			"၂​. ကောရိန္သုဩဝါဒကျမ်း။ 1:1",
			"၂​. ေကာ​ရိ​ႏ္သဳ 1:1",
			"၂​. ကောရိန္သု 1:1",
			"၂​. ေကာရိန္သု 1:1",
			"၂​. ေကာရိႏ္သဳ 1:1",
			"၂​. ကော၊ 1:1",
			"၂​. ေကာ၊ 1:1",
			"၂​. ကော 1:1",
			"ကောရိန္သုဩဝါဒစာဒုတိယစောင် 1:1",
			"ေကာရိန္သုဩဝါဒစာဒုတိယေစာင္ 1:1",
			"၂ကော 1:1",
			"၂ေကာ 1:1",
			"၂ ကော ရိ န္သု ဩ ဝါ ဒ ကျမ်း။ 1:1",
			"၂ ေကာ​ရိ​ႏ္သဳ​ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mya)", () => {
		assert.equal(p.parse("ကောလောသဲဩဝါဒကျမ်း။ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ကောလောသဲဩဝါဒစာ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ေကာေလာသဲဩဝါဒစာ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ကော​လော​သဲ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ေကာ​ေလာ​သဲ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ကောလောသဲ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ေကာေလာသဲ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ကော၊ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ေကာ၊ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ကော 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ေကာ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ကော လော သဲ ဩ ဝါ ဒ ကျမ်း။ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ေကာ​ေလာ​သဲ​ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mya)", () => {
		const samples = [
			"ကောလောသဲဩဝါဒကျမ်း။ 1:1",
			"ကောလောသဲဩဝါဒစာ 1:1",
			"ေကာေလာသဲဩဝါဒစာ 1:1",
			"ကော​လော​သဲ 1:1",
			"ေကာ​ေလာ​သဲ 1:1",
			"ကောလောသဲ 1:1",
			"ေကာေလာသဲ 1:1",
			"ကော၊ 1:1",
			"ေကာ၊ 1:1",
			"ကော 1:1",
			"ေကာ 1:1",
			"ကော လော သဲ ဩ ဝါ ဒ ကျမ်း။ 1:1",
			"ေကာ​ေလာ​သဲ​ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mya)", () => {
		assert.equal(p.parse("ဂလာတိဩဝါဒကျမ်း။ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ဂလာတိဩဝါဒစာ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ဂ​လာ​တိ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ဂလာတိ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ဂ​လ၊ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ဂလ၊ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ဂလာ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ဂလ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ဂ လာ တိ ဩ ဝါ ဒ ကျမ်း။ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mya)", () => {
		const samples = [
			"ဂလာတိဩဝါဒကျမ်း။ 1:1",
			"ဂလာတိဩဝါဒစာ 1:1",
			"ဂ​လာ​တိ 1:1",
			"ဂလာတိ 1:1",
			"ဂ​လ၊ 1:1",
			"ဂလ၊ 1:1",
			"ဂလာ 1:1",
			"ဂလ 1:1",
			"ဂ လာ တိ ဩ ဝါ ဒ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mya)", () => {
		assert.equal(p.parse("ဧဖက်ဩဝါဒကျမ်း။ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ဧဖက္ဩဝါဒစာ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ဧဖက်ဩဝါဒစာ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ဧ​ဖက္ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ဧ​ဖက် 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ဧဖက္ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ဧဖက် 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ဧ၊ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ဧ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ဧ ဖက် ဩ ဝါ ဒ ကျမ်း။ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mya)", () => {
		const samples = [
			"ဧဖက်ဩဝါဒကျမ်း။ 1:1",
			"ဧဖက္ဩဝါဒစာ 1:1",
			"ဧဖက်ဩဝါဒစာ 1:1",
			"ဧ​ဖက္ 1:1",
			"ဧ​ဖက် 1:1",
			"ဧဖက္ 1:1",
			"ဧဖက် 1:1",
			"ဧ၊ 1:1",
			"ဧ 1:1",
			"ဧ ဖက် ဩ ဝါ ဒ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mya)", () => {
		assert.equal(p.parse("ဖိလိပ္ပိဩဝါဒကျမ်း။ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ဖိလိပ္ပိသြဝါဒစာ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ဖိလိပၸိၾသဝါဒစာ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ဖိ​လိ​ပၸိ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ဖိ​လိပ္ပိ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ဖိ​လိပၸိ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ဖိလိပ္ပိ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ဖိလိပၸိ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ဖိ၊ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ဖိ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ဖိ လိ ပ္ပိ ဩ ဝါ ဒ ကျမ်း။ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ဖိ​လိ​ပၸိ​ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mya)", () => {
		const samples = [
			"ဖိလိပ္ပိဩဝါဒကျမ်း။ 1:1",
			"ဖိလိပ္ပိသြဝါဒစာ 1:1",
			"ဖိလိပၸိၾသဝါဒစာ 1:1",
			"ဖိ​လိ​ပၸိ 1:1",
			"ဖိ​လိပ္ပိ 1:1",
			"ဖိ​လိပၸိ 1:1",
			"ဖိလိပ္ပိ 1:1",
			"ဖိလိပၸိ 1:1",
			"ဖိ၊ 1:1",
			"ဖိ 1:1",
			"ဖိ လိ ပ္ပိ ဩ ဝါ ဒ ကျမ်း။ 1:1",
			"ဖိ​လိ​ပၸိ​ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mya)", () => {
		assert.equal(p.parse("သက်သာလောနိတ်ဩဝါဒကျမ်း ပဌမစောင်။ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("သက္သာေလာနိတ္ဩဝါဒစာပထမေစာင္ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("သက်သာလောနိတ်ဩဝါဒစာပထမစောင် 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁​ သက္၊ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁သက္ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁သက် 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁ သက္​သာ​ေလာ​နိတ္ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁ သက္သာေလာနိတ္ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁ သက်သာလောနိတ် 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁ သက္၊ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁ သက်၊ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁ သက် 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁. သက္​သာ​ေလာ​နိတ္ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁. သက္သာေလာနိတ္ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁. သက်သာလောနိတ် 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁. သက္၊ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁. သက်၊ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁. သက် 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("သက် သာ လော နိတ် ဩ ဝါ ဒ ကျမ်း ပ ဌ မ စောင်။ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("၁ သက္​သာ​ေလာ​နိတ္​ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mya)", () => {
		const samples = [
			"သက်သာလောနိတ်ဩဝါဒကျမ်း ပဌမစောင်။ 1:1",
			"သက္သာေလာနိတ္ဩဝါဒစာပထမေစာင္ 1:1",
			"သက်သာလောနိတ်ဩဝါဒစာပထမစောင် 1:1",
			"၁​ သက္၊ 1:1",
			"၁သက္ 1:1",
			"၁သက် 1:1",
			"၁ သက္​သာ​ေလာ​နိတ္ 1:1",
			"၁ သက္သာေလာနိတ္ 1:1",
			"၁ သက်သာလောနိတ် 1:1",
			"၁ သက္၊ 1:1",
			"၁ သက်၊ 1:1",
			"၁ သက် 1:1",
			"၁. သက္​သာ​ေလာ​နိတ္ 1:1",
			"၁. သက္သာေလာနိတ္ 1:1",
			"၁. သက်သာလောနိတ် 1:1",
			"၁. သက္၊ 1:1",
			"၁. သက်၊ 1:1",
			"၁. သက် 1:1",
			"သက် သာ လော နိတ် ဩ ဝါ ဒ ကျမ်း ပ ဌ မ စောင်။ 1:1",
			"၁ သက္​သာ​ေလာ​နိတ္​ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mya)", () => {
		assert.equal(p.parse("၂ သက္​သာ​ေလာ​နိတ္ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂ သက္သာေလာနိတ္ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂ သက်သာလောနိတ် 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂ သက္၊ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂ သက်၊ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂ သက် 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂. သက္​သာ​ေလာ​နိတ္ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂. သက္သာေလာနိတ္ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂. သက်သာလောနိတ် 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂. သက္၊ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂. သက်၊ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂. သက် 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂​ သက္​သာ​ေလာ​နိတ္ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂​ သက္သာေလာနိတ္ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂​ သက်သာလောနိတ် 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂​ သက္၊ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂​ သက်၊ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂​ သက် 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂​. သက္​သာ​ေလာ​နိတ္ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂​. သက္သာေလာနိတ္ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂​. သက်သာလောနိတ် 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂​. သက္၊ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂​. သက်၊ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂​. သက် 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("သက်သာလောနိတ်ဩဝါဒကျမ်း ဒုတိယစောင်။ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("သက္သာေလာနိတ္ဩဝါဒစာဒုတိယေစာင္ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("သက်သာလောနိတ်ဩဝါဒစာဒုတိယစောင် 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂သက္ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂သက် 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("သက် သာ လော နိတ် ဩ ဝါ ဒ ကျမ်း ဒု တိ ယ စောင်။ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("၂ သက္​သာ​ေလာ​နိတ္​ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mya)", () => {
		const samples = [
			"၂ သက္​သာ​ေလာ​နိတ္ 1:1",
			"၂ သက္သာေလာနိတ္ 1:1",
			"၂ သက်သာလောနိတ် 1:1",
			"၂ သက္၊ 1:1",
			"၂ သက်၊ 1:1",
			"၂ သက် 1:1",
			"၂. သက္​သာ​ေလာ​နိတ္ 1:1",
			"၂. သက္သာေလာနိတ္ 1:1",
			"၂. သက်သာလောနိတ် 1:1",
			"၂. သက္၊ 1:1",
			"၂. သက်၊ 1:1",
			"၂. သက် 1:1",
			"၂​ သက္​သာ​ေလာ​နိတ္ 1:1",
			"၂​ သက္သာေလာနိတ္ 1:1",
			"၂​ သက်သာလောနိတ် 1:1",
			"၂​ သက္၊ 1:1",
			"၂​ သက်၊ 1:1",
			"၂​ သက် 1:1",
			"၂​. သက္​သာ​ေလာ​နိတ္ 1:1",
			"၂​. သက္သာေလာနိတ္ 1:1",
			"၂​. သက်သာလောနိတ် 1:1",
			"၂​. သက္၊ 1:1",
			"၂​. သက်၊ 1:1",
			"၂​. သက် 1:1",
			"သက်သာလောနိတ်ဩဝါဒကျမ်း ဒုတိယစောင်။ 1:1",
			"သက္သာေလာနိတ္ဩဝါဒစာဒုတိယေစာင္ 1:1",
			"သက်သာလောနိတ်ဩဝါဒစာဒုတိယစောင် 1:1",
			"၂သက္ 1:1",
			"၂သက် 1:1",
			"သက် သာ လော နိတ် ဩ ဝါ ဒ ကျမ်း ဒု တိ ယ စောင်။ 1:1",
			"၂ သက္​သာ​ေလာ​နိတ္​ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mya)", () => {
		assert.equal(p.parse("၁ တိ​ေမာ​ေသ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁ တိမောသေ။ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁ တိမောသေ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁ တိေမာေသ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁ တိ၊ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁ တိ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁. တိ​ေမာ​ေသ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁. တိမောသေ။ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁. တိမောသေ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁. တိေမာေသ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁. တိ၊ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁. တိ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("တိမောသေဩဝါဒစာပထမစောင် 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("တိေမာေသဩဝါဒစာပထမေစာင္ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁တိ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("၁ တိ မော သေ။ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mya)", () => {
		const samples = [
			"၁ တိ​ေမာ​ေသ 1:1",
			"၁ တိမောသေ။ 1:1",
			"၁ တိမောသေ 1:1",
			"၁ တိေမာေသ 1:1",
			"၁ တိ၊ 1:1",
			"၁ တိ 1:1",
			"၁. တိ​ေမာ​ေသ 1:1",
			"၁. တိမောသေ။ 1:1",
			"၁. တိမောသေ 1:1",
			"၁. တိေမာေသ 1:1",
			"၁. တိ၊ 1:1",
			"၁. တိ 1:1",
			"တိမောသေဩဝါဒစာပထမစောင် 1:1",
			"တိေမာေသဩဝါဒစာပထမေစာင္ 1:1",
			"၁တိ 1:1",
			"၁ တိ မော သေ။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mya)", () => {
		assert.equal(p.parse("၂ တိ​ေမာ​ေသ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂ တိမောသေ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂ တိေမာေသ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂ တိ၊ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂ တိ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂. တိ​ေမာ​ေသ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂. တိမောသေ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂. တိေမာေသ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂. တိ၊ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂. တိ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂​ တိ​ေမာ​ေသ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂​ တိမောသေ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂​ တိေမာေသ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂​ တိ၊ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂​ တိ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂​. တိ​ေမာ​ေသ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂​. တိမောသေ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂​. တိေမာေသ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂​. တိ၊ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂​. တိ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("တိမောသေဩဝါဒကျမ်း ဒုတိယစောင်။ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("တိမောသေဩဝါဒစာဒုတိယစောင် 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("တိေမာေသဩဝါဒစာဒုတိယေစာင္ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("၂တိ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("တိ မော သေ ဩ ဝါ ဒကျမ်း ဒု တိ ယ စောင်။ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mya)", () => {
		const samples = [
			"၂ တိ​ေမာ​ေသ 1:1",
			"၂ တိမောသေ 1:1",
			"၂ တိေမာေသ 1:1",
			"၂ တိ၊ 1:1",
			"၂ တိ 1:1",
			"၂. တိ​ေမာ​ေသ 1:1",
			"၂. တိမောသေ 1:1",
			"၂. တိေမာေသ 1:1",
			"၂. တိ၊ 1:1",
			"၂. တိ 1:1",
			"၂​ တိ​ေမာ​ေသ 1:1",
			"၂​ တိမောသေ 1:1",
			"၂​ တိေမာေသ 1:1",
			"၂​ တိ၊ 1:1",
			"၂​ တိ 1:1",
			"၂​. တိ​ေမာ​ေသ 1:1",
			"၂​. တိမောသေ 1:1",
			"၂​. တိေမာေသ 1:1",
			"၂​. တိ၊ 1:1",
			"၂​. တိ 1:1",
			"တိမောသေဩဝါဒကျမ်း ဒုတိယစောင်။ 1:1",
			"တိမောသေဩဝါဒစာဒုတိယစောင် 1:1",
			"တိေမာေသဩဝါဒစာဒုတိယေစာင္ 1:1",
			"၂တိ 1:1",
			"တိ မော သေ ဩ ဝါ ဒကျမ်း ဒု တိ ယ စောင်။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mya)", () => {
		assert.equal(p.parse("တိတုဩဝါဒကျမ်း။ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("တိတုဩဝါဒစာ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("တိ​တု 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("တိတု 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("တိ၊ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("တိ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("တိ တု ဩ ဝါ ဒ ကျမ်း။ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mya)", () => {
		const samples = [
			"တိတုဩဝါဒကျမ်း။ 1:1",
			"တိတုဩဝါဒစာ 1:1",
			"တိ​တု 1:1",
			"တိတု 1:1",
			"တိ၊ 1:1",
			"တိ 1:1",
			"တိ တု ဩ ဝါ ဒ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mya)", () => {
		assert.equal(p.parse("ဖိလေမုန်ဩဝါဒကျမ်း။ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ဖိလေမုန်ဩဝါဒစာ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ဖိေလမုန္ဩဝါဒစာ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ဖိ​လေ​မုန် 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ဖိ​ေလ​မုန္ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ဖိလေမုန် 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ဖိေလမုန္ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ဖိ​ေလ၊ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ဖိလေ၊ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ဖိေလ၊ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ဖိလေ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ဖိေလ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ဖိ လေ မုန် ဩ ဝါ ဒ ကျမ်း။ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mya)", () => {
		const samples = [
			"ဖိလေမုန်ဩဝါဒကျမ်း။ 1:1",
			"ဖိလေမုန်ဩဝါဒစာ 1:1",
			"ဖိေလမုန္ဩဝါဒစာ 1:1",
			"ဖိ​လေ​မုန် 1:1",
			"ဖိ​ေလ​မုန္ 1:1",
			"ဖိလေမုန် 1:1",
			"ဖိေလမုန္ 1:1",
			"ဖိ​ေလ၊ 1:1",
			"ဖိလေ၊ 1:1",
			"ဖိေလ၊ 1:1",
			"ဖိလေ 1:1",
			"ဖိေလ 1:1",
			"ဖိ လေ မုန် ဩ ဝါ ဒ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mya)", () => {
		assert.equal(p.parse("ဟေဗြဲဩဝါဒကျမ်း။ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ဟေဗြဲဩဝါဒစာ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ေဟၿဗဲဩဝါဒစာ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ေဟ​ျဗဲ၊ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ဟေ​ဗြဲ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ဟေဗြဲ၊ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ေဟ​ျဗဲ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ေဟျဗဲ၊ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ဟေဗြဲ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ေဟၿဗဲ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ေဟျဗဲ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ဟေ ဗြဲ ဩ ဝါ ဒ ကျမ်း။ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mya)", () => {
		const samples = [
			"ဟေဗြဲဩဝါဒကျမ်း။ 1:1",
			"ဟေဗြဲဩဝါဒစာ 1:1",
			"ေဟၿဗဲဩဝါဒစာ 1:1",
			"ေဟ​ျဗဲ၊ 1:1",
			"ဟေ​ဗြဲ 1:1",
			"ဟေဗြဲ၊ 1:1",
			"ေဟ​ျဗဲ 1:1",
			"ေဟျဗဲ၊ 1:1",
			"ဟေဗြဲ 1:1",
			"ေဟၿဗဲ 1:1",
			"ေဟျဗဲ 1:1",
			"ဟေ ဗြဲ ဩ ဝါ ဒ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mya)", () => {
		assert.equal(p.parse("႐ွင္ယာကုပ္ဩဝါဒစာ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ယာကုပ်ဩဝါဒကျမ်း။ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ရှင်ယာကုပ်ဩဝါဒစာ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ရွင္​ယာ​ကုပ္ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ရွင္ယာကုပ္ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ရှင်ယာကုပ် 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ယာ​ကုပ္ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ယာ​ကုပ် 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ယာကုပ္ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ယာကုပ် 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ယာ၊ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ယာ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ယာ ကုပ် ဩ ဝါ ဒ ကျမ်း။ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mya)", () => {
		const samples = [
			"႐ွင္ယာကုပ္ဩဝါဒစာ 1:1",
			"ယာကုပ်ဩဝါဒကျမ်း။ 1:1",
			"ရှင်ယာကုပ်ဩဝါဒစာ 1:1",
			"ရွင္​ယာ​ကုပ္ 1:1",
			"ရွင္ယာကုပ္ 1:1",
			"ရှင်ယာကုပ် 1:1",
			"ယာ​ကုပ္ 1:1",
			"ယာ​ကုပ် 1:1",
			"ယာကုပ္ 1:1",
			"ယာကုပ် 1:1",
			"ယာ၊ 1:1",
			"ယာ 1:1",
			"ယာ ကုပ် ဩ ဝါ ဒ ကျမ်း။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mya)", () => {
		assert.equal(p.parse("၁ ရွင္​ေပ​တ​႐ု 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁ ရွင္ေပတ႐ု 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁ ရှင်ပေတရု 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁ ပေတရု 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁ ေပတ႐ု 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁ ပေ၊ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁ ေပ၊ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁ ပေ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁. ရွင္​ေပ​တ​႐ု 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁. ရွင္ေပတ႐ု 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁. ရှင်ပေတရု 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁. ပေတရု 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁. ေပတ႐ု 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁. ပေ၊ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁. ေပ၊ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁. ပေ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ပေတရုဩဝါဒကျမ်းပဌမစောင်။ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ရွင္ေပတ႐ုဩဝါဒစာပထမေစာင္ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ရှင်ပေတရုဩဝါဒစာပထမစောင် 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁ပေ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("၁ေပ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ပေ တ ရု ဩ ဝါ ဒ ကျမ်း ပ ဌ မ စောင်။ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mya)", () => {
		const samples = [
			"၁ ရွင္​ေပ​တ​႐ု 1:1",
			"၁ ရွင္ေပတ႐ု 1:1",
			"၁ ရှင်ပေတရု 1:1",
			"၁ ပေတရု 1:1",
			"၁ ေပတ႐ု 1:1",
			"၁ ပေ၊ 1:1",
			"၁ ေပ၊ 1:1",
			"၁ ပေ 1:1",
			"၁. ရွင္​ေပ​တ​႐ု 1:1",
			"၁. ရွင္ေပတ႐ု 1:1",
			"၁. ရှင်ပေတရု 1:1",
			"၁. ပေတရု 1:1",
			"၁. ေပတ႐ု 1:1",
			"၁. ပေ၊ 1:1",
			"၁. ေပ၊ 1:1",
			"၁. ပေ 1:1",
			"ပေတရုဩဝါဒကျမ်းပဌမစောင်။ 1:1",
			"ရွင္ေပတ႐ုဩဝါဒစာပထမေစာင္ 1:1",
			"ရှင်ပေတရုဩဝါဒစာပထမစောင် 1:1",
			"၁ပေ 1:1",
			"၁ေပ 1:1",
			"ပေ တ ရု ဩ ဝါ ဒ ကျမ်း ပ ဌ မ စောင်။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mya)", () => {
		assert.equal(p.parse("၂ ရွင္​ေပ​တ​႐ု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂ ရွင္ေပတ႐ု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂ ရှင်ပေတရု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂ ပေတရု။ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂ ပေတရု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂ ေပတ႐ု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂ ပေ၊ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂ ေပ၊ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂ ပေ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂. ရွင္​ေပ​တ​႐ု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂. ရွင္ေပတ႐ု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂. ရှင်ပေတရု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂. ပေတရု။ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂. ပေတရု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂. ေပတ႐ု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂. ပေ၊ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂. ေပ၊ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂. ပေ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂​ ရွင္​ေပ​တ​႐ု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂​ ရွင္ေပတ႐ု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂​ ရှင်ပေတရု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂​ ပေတရု။ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂​ ပေတရု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂​ ေပတ႐ု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂​ ပေ၊ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂​ ေပ၊ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂​ ပေ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂​. ရွင္​ေပ​တ​႐ု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂​. ရွင္ေပတ႐ု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂​. ရှင်ပေတရု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂​. ပေတရု။ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂​. ပေတရု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂​. ေပတ႐ု 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂​. ပေ၊ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂​. ေပ၊ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂​. ပေ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("႐ွင္ေပတ႐ုဩဝါဒစာဒုတိယေစာင္ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ရှင်ပေတရုဩဝါဒစာဒုတိယစောင် 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂ပေ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂ေပ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("၂ ပေ တ ရု။ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mya)", () => {
		const samples = [
			"၂ ရွင္​ေပ​တ​႐ု 1:1",
			"၂ ရွင္ေပတ႐ု 1:1",
			"၂ ရှင်ပေတရု 1:1",
			"၂ ပေတရု။ 1:1",
			"၂ ပေတရု 1:1",
			"၂ ေပတ႐ု 1:1",
			"၂ ပေ၊ 1:1",
			"၂ ေပ၊ 1:1",
			"၂ ပေ 1:1",
			"၂. ရွင္​ေပ​တ​႐ု 1:1",
			"၂. ရွင္ေပတ႐ု 1:1",
			"၂. ရှင်ပေတရု 1:1",
			"၂. ပေတရု။ 1:1",
			"၂. ပေတရု 1:1",
			"၂. ေပတ႐ု 1:1",
			"၂. ပေ၊ 1:1",
			"၂. ေပ၊ 1:1",
			"၂. ပေ 1:1",
			"၂​ ရွင္​ေပ​တ​႐ု 1:1",
			"၂​ ရွင္ေပတ႐ု 1:1",
			"၂​ ရှင်ပေတရု 1:1",
			"၂​ ပေတရု။ 1:1",
			"၂​ ပေတရု 1:1",
			"၂​ ေပတ႐ု 1:1",
			"၂​ ပေ၊ 1:1",
			"၂​ ေပ၊ 1:1",
			"၂​ ပေ 1:1",
			"၂​. ရွင္​ေပ​တ​႐ု 1:1",
			"၂​. ရွင္ေပတ႐ု 1:1",
			"၂​. ရှင်ပေတရု 1:1",
			"၂​. ပေတရု။ 1:1",
			"၂​. ပေတရု 1:1",
			"၂​. ေပတ႐ု 1:1",
			"၂​. ပေ၊ 1:1",
			"၂​. ေပ၊ 1:1",
			"၂​. ပေ 1:1",
			"႐ွင္ေပတ႐ုဩဝါဒစာဒုတိယေစာင္ 1:1",
			"ရှင်ပေတရုဩဝါဒစာဒုတိယစောင် 1:1",
			"၂ပေ 1:1",
			"၂ေပ 1:1",
			"၂ ပေ တ ရု။ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mya)", () => {
		assert.equal(p.parse("႐ွင္ယုဒဩဝါဒစာ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ယုဒဩဝါဒကျမ်း။ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ရှင်ယုဒဩဝါဒစာ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ရွင္​ယု​ဒ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ရွင္ယုဒ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ရှင်ယုဒ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ယု​ဒ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ယု၊ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ယုဒ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ယု 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ယု ဒ ဩ ဝါ ဒ ကျမ်း။ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ရွင္​ယု​ဒ​ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mya)", () => {
		const samples = [
			"႐ွင္ယုဒဩဝါဒစာ 1:1",
			"ယုဒဩဝါဒကျမ်း။ 1:1",
			"ရှင်ယုဒဩဝါဒစာ 1:1",
			"ရွင္​ယု​ဒ 1:1",
			"ရွင္ယုဒ 1:1",
			"ရှင်ယုဒ 1:1",
			"ယု​ဒ 1:1",
			"ယု၊ 1:1",
			"ယုဒ 1:1",
			"ယု 1:1",
			"ယု ဒ ဩ ဝါ ဒ ကျမ်း။ 1:1",
			"ရွင္​ယု​ဒ​ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mya)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ယောဟန်၏ဩဝါဒကျမ်းပဌမစောင်။ - ႐ွင္ေယာဟန္ဩဝါဒစာတတိယေစာင္").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ယောဟန်၏ဩဝါဒကျမ်းပဌမစောင်။ – ႐ွင္ေယာဟန္ဩဝါဒစာတတိယေစာင္").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ယောဟန်၏ဩဝါဒကျမ်းပဌမစောင်။ — ႐ွင္ေယာဟန္ဩဝါဒစာတတိယေစာင္").osis(), "1John.1-3John.1");
	});
});
describe("Custom tests (mya)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should accept a name typed without its zero-width spaces", () => {
		assert.equal(p.parse("ကမၻာဦး 1:1").osis(), "Gen.1.1");
	});
	it("should accept a name that keeps its zero-width spaces", () => {
		assert.equal(p.parse("က​မၻာ​ဦး 1:1").osis(), "Gen.1.1");
	});
});
