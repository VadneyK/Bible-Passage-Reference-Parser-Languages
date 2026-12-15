import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/fub.js";

describe("Localized book Gen (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (fub)", () => {
		assert.equal(p.parse("Laataanooji 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("لَاتَانٛوجِ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("لَاتْ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Laat 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (fub)", () => {
		const samples = [
			"Laataanooji 1:1",
			"لَاتَانٛوجِ 1:1",
			"لَاتْ 1:1",
			"Laat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (fub)", () => {
		assert.equal(p.parse("غُرْتَاکِ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Gurtaaki 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("غُرْتْ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Gurt 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (fub)", () => {
		const samples = [
			"غُرْتَاکِ 1:1",
			"Gurtaaki 1:1",
			"غُرْتْ 1:1",
			"Gurt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (fub)", () => {
		assert.equal(p.parse("Beel e Kuuŋga 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bk 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (fub)", () => {
		const samples = [
			"Beel e Kuuŋga 1:1",
			"Bk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (fub)", () => {
		assert.equal(p.parse("ڢَرِلَّاجِ لٜوِعٜنْ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Farillaaji Lewi'en 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ڢْلْ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Fl 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (fub)", () => {
		const samples = [
			"ڢَرِلَّاجِ لٜوِعٜنْ 1:1",
			"Farillaaji Lewi'en 1:1",
			"ڢْلْ 1:1",
			"Fl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (fub)", () => {
		assert.equal(p.parse("لِمْلٜ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Limle 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("لِمْ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Lim 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (fub)", () => {
		const samples = [
			"لِمْلٜ 1:1",
			"Limle 1:1",
			"لِمْ 1:1",
			"Lim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (fub)", () => {
		assert.equal(p.parse("Sirasid 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (fub)", () => {
		const samples = [
			"Sirasid 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (fub)", () => {
		assert.equal(p.parse("Hikma 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Hik 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (fub)", () => {
		const samples = [
			"Hikma 1:1",
			"Hik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (fub)", () => {
		assert.equal(p.parse("غِمٜ بٛيْکِ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Gimi Boyki 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("غْبْ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Gb 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (fub)", () => {
		const samples = [
			"غِمٜ بٛيْکِ 1:1",
			"Gimi Boyki 1:1",
			"غْبْ 1:1",
			"Gb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (fub)", () => {
		assert.equal(p.parse("Bataakewol Yeremiya 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Bye 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (fub)", () => {
		const samples = [
			"Bataakewol Yeremiya 1:1",
			"Bye 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (fub)", () => {
		assert.equal(p.parse("Wahayu Yuhanna 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("وَحَيُ يُحَنَّ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("وْيْ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Wy 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (fub)", () => {
		const samples = [
			"Wahayu Yuhanna 1:1",
			"وَحَيُ يُحَنَّ 1:1",
			"وْيْ 1:1",
			"Wy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (fub)", () => {
		assert.equal(p.parse("تٛوکْتَاکِ تَوْرٜىٰتَ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Tooktaaki Tawreeta 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Tt 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("تّ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (fub)", () => {
		const samples = [
			"تٛوکْتَاکِ تَوْرٜىٰتَ 1:1",
			"Tooktaaki Tawreeta 1:1",
			"Tt 1:1",
			"تّ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (fub)", () => {
		assert.equal(p.parse("Yosuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("يٛسُوَ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("يٛسْ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (fub)", () => {
		const samples = [
			"Yosuwa 1:1",
			"يٛسُوَ 1:1",
			"يٛسْ 1:1",
			"Yos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (fub)", () => {
		assert.equal(p.parse("عَلْکَالِعٜنْ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Alkaali'en 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("عَلْکْ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Alk 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (fub)", () => {
		const samples = [
			"عَلْکَالِعٜنْ 1:1",
			"Alkaali'en 1:1",
			"عَلْکْ 1:1",
			"Alk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (fub)", () => {
		assert.equal(p.parse("رُوتْ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (fub)", () => {
		const samples = [
			"رُوتْ 1:1",
			"Ruut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (fub)", () => {
		assert.equal(p.parse("عٜسَايَ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Esaaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("عٜسَ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Esa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (fub)", () => {
		const samples = [
			"عٜسَايَ 1:1",
			"Esaaya 1:1",
			"عٜسَ 1:1",
			"Esa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (fub)", () => {
		assert.equal(p.parse("1 Samuyila 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 سَمُيِلَ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 سَمْ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuyila 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. سَمُيِلَ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. سَمْ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (fub)", () => {
		const samples = [
			"1 Samuyila 1:1",
			"1 سَمُيِلَ 1:1",
			"1 سَمْ 1:1",
			"1 Sam 1:1",
			"1. Samuyila 1:1",
			"1. سَمُيِلَ 1:1",
			"1. سَمْ 1:1",
			"1. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (fub)", () => {
		assert.equal(p.parse("2 Samuyila 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 سَمُيِلَ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 سَمْ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuyila 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. سَمُيِلَ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. سَمْ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (fub)", () => {
		const samples = [
			"2 Samuyila 1:1",
			"2 سَمُيِلَ 1:1",
			"2 سَمْ 1:1",
			"2 Sam 1:1",
			"2. Samuyila 1:1",
			"2. سَمُيِلَ 1:1",
			"2. سَمْ 1:1",
			"2. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (fub)", () => {
		assert.equal(p.parse("1 لَامِيبٜٔ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Laamiiɓe 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 لَامْ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Laam 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. لَامِيبٜٔ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Laamiiɓe 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. لَامْ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Laam 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (fub)", () => {
		const samples = [
			"1 لَامِيبٜٔ 1:1",
			"1 Laamiiɓe 1:1",
			"1 لَامْ 1:1",
			"1 Laam 1:1",
			"1. لَامِيبٜٔ 1:1",
			"1. Laamiiɓe 1:1",
			"1. لَامْ 1:1",
			"1. Laam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (fub)", () => {
		assert.equal(p.parse("2 لَامِيبٜٔ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Laamiiɓe 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 لَامْ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Laam 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. لَامِيبٜٔ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Laamiiɓe 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. لَامْ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Laam 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (fub)", () => {
		const samples = [
			"2 لَامِيبٜٔ 1:1",
			"2 Laamiiɓe 1:1",
			"2 لَامْ 1:1",
			"2 Laam 1:1",
			"2. لَامِيبٜٔ 1:1",
			"2. Laamiiɓe 1:1",
			"2. لَامْ 1:1",
			"2. Laam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (fub)", () => {
		assert.equal(p.parse("1 Habaruuji Nyalaaɗe 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 حَبَرُوجِ ࢩَلَاطٜ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 حْنْ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Hn 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Habaruuji Nyalaaɗe 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. حَبَرُوجِ ࢩَلَاطٜ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. حْنْ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Hn 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (fub)", () => {
		const samples = [
			"1 Habaruuji Nyalaaɗe 1:1",
			"1 حَبَرُوجِ ࢩَلَاطٜ 1:1",
			"1 حْنْ 1:1",
			"1 Hn 1:1",
			"1. Habaruuji Nyalaaɗe 1:1",
			"1. حَبَرُوجِ ࢩَلَاطٜ 1:1",
			"1. حْنْ 1:1",
			"1. Hn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (fub)", () => {
		assert.equal(p.parse("2 Habaruuji Nyalaaɗe 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 حَبَرُوجِ ࢩَلَاطٜ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 حْنْ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Hn 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Habaruuji Nyalaaɗe 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. حَبَرُوجِ ࢩَلَاطٜ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. حْنْ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Hn 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (fub)", () => {
		const samples = [
			"2 Habaruuji Nyalaaɗe 1:1",
			"2 حَبَرُوجِ ࢩَلَاطٜ 1:1",
			"2 حْنْ 1:1",
			"2 Hn 1:1",
			"2. Habaruuji Nyalaaɗe 1:1",
			"2. حَبَرُوجِ ࢩَلَاطٜ 1:1",
			"2. حْنْ 1:1",
			"2. Hn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (fub)", () => {
		assert.equal(p.parse("عٜسِرَ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esira 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("عٜسِ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esi 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (fub)", () => {
		const samples = [
			"عٜسِرَ 1:1",
			"Esira 1:1",
			"عٜسِ 1:1",
			"Esi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (fub)", () => {
		assert.equal(p.parse("Nehemiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("نٜحٜمِيَ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("نٜحْ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (fub)", () => {
		const samples = [
			"Nehemiya 1:1",
			"نٜحٜمِيَ 1:1",
			"نٜحْ 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (fub)", () => {
		assert.equal(p.parse("أَيُوبَ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ayuba 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("عَيْ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Ay 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (fub)", () => {
		const samples = [
			"أَيُوبَ 1:1",
			"Ayuba 1:1",
			"عَيْ 1:1",
			"Ay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (fub)", () => {
		assert.equal(p.parse("Jabuura 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("جَبُورَ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("جَبْ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Jab 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (fub)", () => {
		const samples = [
			"Jabuura 1:1",
			"جَبُورَ 1:1",
			"جَبْ 1:1",
			"Jab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (fub)", () => {
		assert.equal(p.parse("بَلْندِ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Balndi 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("بَلْ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Bal 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (fub)", () => {
		const samples = [
			"بَلْندِ 1:1",
			"Balndi 1:1",
			"بَلْ 1:1",
			"Bal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (fub)", () => {
		assert.equal(p.parse("Gaazoowo 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("غَازٛووٛ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("غَازْ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Gaaz 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (fub)", () => {
		const samples = [
			"Gaazoowo 1:1",
			"غَازٛووٛ 1:1",
			"غَازْ 1:1",
			"Gaaz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (fub)", () => {
		assert.equal(p.parse("يِمْرٜ سُلَيْمَـٰنُ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Yimre Suleymaanu 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("يْسْ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ys 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (fub)", () => {
		const samples = [
			"يِمْرٜ سُلَيْمَـٰنُ 1:1",
			"Yimre Suleymaanu 1:1",
			"يْسْ 1:1",
			"Ys 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (fub)", () => {
		assert.equal(p.parse("Yeremiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("يٜرٜمِيَ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("يٜرْ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (fub)", () => {
		const samples = [
			"Yeremiya 1:1",
			"يٜرٜمِيَ 1:1",
			"يٜرْ 1:1",
			"Yer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (fub)", () => {
		assert.equal(p.parse("عٜزٜکِيٜلْ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezekiyel 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("عٜزْ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (fub)", () => {
		const samples = [
			"عٜزٜکِيٜلْ 1:1",
			"Ezekiyel 1:1",
			"عٜزْ 1:1",
			"Ez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (fub)", () => {
		assert.equal(p.parse("Hose'a 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("حٛسٜعَ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("حٛسْ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (fub)", () => {
		const samples = [
			"Hose'a 1:1",
			"حٛسٜعَ 1:1",
			"حٛسْ 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (fub)", () => {
		assert.equal(p.parse("يٛوعٜلْ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yo'el 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("يْلْ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (fub)", () => {
		const samples = [
			"يٛوعٜلْ 1:1",
			"Yo'el 1:1",
			"يْلْ 1:1",
			"Yl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (fub)", () => {
		assert.equal(p.parse("عَمٛسْ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("عَمْ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (fub)", () => {
		const samples = [
			"عَمٛسْ 1:1",
			"Amos 1:1",
			"عَمْ 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (fub)", () => {
		assert.equal(p.parse("عٛبَدِيَ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("عٛبَ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (fub)", () => {
		const samples = [
			"عٛبَدِيَ 1:1",
			"Obadiya 1:1",
			"عٛبَ 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (fub)", () => {
		assert.equal(p.parse("يُونُسَ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yonas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("يٛنْ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (fub)", () => {
		const samples = [
			"يُونُسَ 1:1",
			"Yonas 1:1",
			"يٛنْ 1:1",
			"Yon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (fub)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("مِکَ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("مِکْ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (fub)", () => {
		const samples = [
			"Mika 1:1",
			"مِکَ 1:1",
			"مِکْ 1:1",
			"MiK 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (fub)", () => {
		assert.equal(p.parse("نَحُمْ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("نَحْ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (fub)", () => {
		const samples = [
			"نَحُمْ 1:1",
			"Nahum 1:1",
			"نَحْ 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (fub)", () => {
		assert.equal(p.parse("حَبَکُکْ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("حَبْ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (fub)", () => {
		const samples = [
			"حَبَکُکْ 1:1",
			"Habakuk 1:1",
			"حَبْ 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (fub)", () => {
		assert.equal(p.parse("Sefaniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("سٜڢَنِيَ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("سٜڢْ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (fub)", () => {
		const samples = [
			"Sefaniya 1:1",
			"سٜڢَنِيَ 1:1",
			"سٜڢْ 1:1",
			"Sef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (fub)", () => {
		assert.equal(p.parse("حَغَّيْ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haggay 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("حَغْ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (fub)", () => {
		const samples = [
			"حَغَّيْ 1:1",
			"Haggay 1:1",
			"حَغْ 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (fub)", () => {
		assert.equal(p.parse("Zekariya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("جٜکَرِيَ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("زٜکْ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zek 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (fub)", () => {
		const samples = [
			"Zekariya 1:1",
			"جٜکَرِيَ 1:1",
			"زٜکْ 1:1",
			"Zek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (fub)", () => {
		assert.equal(p.parse("Malakiya 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("مَلَکِيَ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("مَلْ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (fub)", () => {
		const samples = [
			"Malakiya 1:1",
			"مَلَکِيَ 1:1",
			"مَلْ 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (fub)", () => {
		assert.equal(p.parse("Matta 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("مَتَّ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("مَتْ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (fub)", () => {
		const samples = [
			"Matta 1:1",
			"مَتَّ 1:1",
			"مَتْ 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (fub)", () => {
		assert.equal(p.parse("مَرْکُسْ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Markus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مْکْ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (fub)", () => {
		const samples = [
			"مَرْکُسْ 1:1",
			"Markus 1:1",
			"مْکْ 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (fub)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لُکَ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لْکْ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (fub)", () => {
		const samples = [
			"Luka 1:1",
			"لُکَ 1:1",
			"لْکْ 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (fub)", () => {
		assert.equal(p.parse("1 Yuhanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 يُحَنَّ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 يُحْ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yuh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuhanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. يُحَنَّ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. يُحْ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (fub)", () => {
		const samples = [
			"1 Yuhanna 1:1",
			"1 يُحَنَّ 1:1",
			"1 يُحْ 1:1",
			"1 Yuh 1:1",
			"1. Yuhanna 1:1",
			"1. يُحَنَّ 1:1",
			"1. يُحْ 1:1",
			"1. Yuh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (fub)", () => {
		assert.equal(p.parse("2 Yuhanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 يُحَنَّ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 يُحْ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yuh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yuhanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. يُحَنَّ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. يُحْ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yuh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (fub)", () => {
		const samples = [
			"2 Yuhanna 1:1",
			"2 يُحَنَّ 1:1",
			"2 يُحْ 1:1",
			"2 Yuh 1:1",
			"2. Yuhanna 1:1",
			"2. يُحَنَّ 1:1",
			"2. يُحْ 1:1",
			"2. Yuh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (fub)", () => {
		assert.equal(p.parse("3 Yuhanna 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 يُحَنَّ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 يُحْ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yuh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yuhanna 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. يُحَنَّ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. يُحْ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yuh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (fub)", () => {
		const samples = [
			"3 Yuhanna 1:1",
			"3 يُحَنَّ 1:1",
			"3 يُحْ 1:1",
			"3 Yuh 1:1",
			"3. Yuhanna 1:1",
			"3. يُحَنَّ 1:1",
			"3. يُحْ 1:1",
			"3. Yuh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (fub)", () => {
		assert.equal(p.parse("Yuhanna 1:1").osis(), "John.1.1");
		assert.equal(p.parse("يُحَنَّ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("يُحْ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yuh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (fub)", () => {
		const samples = [
			"Yuhanna 1:1",
			"يُحَنَّ 1:1",
			"يُحْ 1:1",
			"Yuh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (fub)", () => {
		assert.equal(p.parse("کُوطٜ نٜلَابٜٔ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kuuɗe Nelaaɓe 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("کْنْ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Kn 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (fub)", () => {
		const samples = [
			"کُوطٜ نٜلَابٜٔ 1:1",
			"Kuuɗe Nelaaɓe 1:1",
			"کْنْ 1:1",
			"Kn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (fub)", () => {
		assert.equal(p.parse("رٛمَعٜنْ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Roma'en 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("رْمْ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (fub)", () => {
		const samples = [
			"رٛمَعٜنْ 1:1",
			"Roma'en 1:1",
			"رْمْ 1:1",
			"Rm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (fub)", () => {
		assert.equal(p.parse("1 کٛرِنْتُعٜنْ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintu'en 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 کٛرْ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. کٛرِنْتُعٜنْ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintu'en 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. کٛرْ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (fub)", () => {
		const samples = [
			"1 کٛرِنْتُعٜنْ 1:1",
			"1 Korintu'en 1:1",
			"1 کٛرْ 1:1",
			"1 Kor 1:1",
			"1. کٛرِنْتُعٜنْ 1:1",
			"1. Korintu'en 1:1",
			"1. کٛرْ 1:1",
			"1. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (fub)", () => {
		assert.equal(p.parse("2 کٛرِنْتُعٜنْ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintu'en 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 کٛرْ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. کٛرِنْتُعٜنْ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintu'en 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. کٛرْ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (fub)", () => {
		const samples = [
			"2 کٛرِنْتُعٜنْ 1:1",
			"2 Korintu'en 1:1",
			"2 کٛرْ 1:1",
			"2 Kor 1:1",
			"2. کٛرِنْتُعٜنْ 1:1",
			"2. Korintu'en 1:1",
			"2. کٛرْ 1:1",
			"2. Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (fub)", () => {
		assert.equal(p.parse("کٛلٛسِّعٜنْ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolossi'en 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("کٛلْ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (fub)", () => {
		const samples = [
			"کٛلٛسِّعٜنْ 1:1",
			"Kolossi'en 1:1",
			"کٛلْ 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (fub)", () => {
		assert.equal(p.parse("غَلَاتِيَعٜنْ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galaatiya'en 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("غَلْ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (fub)", () => {
		const samples = [
			"غَلَاتِيَعٜنْ 1:1",
			"Galaatiya'en 1:1",
			"غَلْ 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (fub)", () => {
		assert.equal(p.parse("عٜڢٜسُعٜنْ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesu'en 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("عٜڢْ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (fub)", () => {
		const samples = [
			"عٜڢٜسُعٜنْ 1:1",
			"Efesu'en 1:1",
			"عٜڢْ 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (fub)", () => {
		assert.equal(p.parse("ڢِلِݠِّعٜنْ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filippi'en 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ڢِلْ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (fub)", () => {
		const samples = [
			"ڢِلِݠِّعٜنْ 1:1",
			"Filippi'en 1:1",
			"ڢِلْ 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (fub)", () => {
		assert.equal(p.parse("1 Tessaloniiki'en 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 تٜسَّلٛنِکِعٜنْ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 تٜسّ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tessaloniiki'en 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. تٜسَّلٛنِکِعٜنْ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. تٜسّ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (fub)", () => {
		const samples = [
			"1 Tessaloniiki'en 1:1",
			"1 تٜسَّلٛنِکِعٜنْ 1:1",
			"1 Tess 1:1",
			"1 تٜسّ 1:1",
			"1. Tessaloniiki'en 1:1",
			"1. تٜسَّلٛنِکِعٜنْ 1:1",
			"1. Tess 1:1",
			"1. تٜسّ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (fub)", () => {
		assert.equal(p.parse("2 Tessaloniiki'en 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 تٜسَّلٛنِکِعٜنْ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 تٜسّ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tessaloniiki'en 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. تٜسَّلٛنِکِعٜنْ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. تٜسّ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (fub)", () => {
		const samples = [
			"2 Tessaloniiki'en 1:1",
			"2 تٜسَّلٛنِکِعٜنْ 1:1",
			"2 Tess 1:1",
			"2 تٜسّ 1:1",
			"2. Tessaloniiki'en 1:1",
			"2. تٜسَّلٛنِکِعٜنْ 1:1",
			"2. Tess 1:1",
			"2. تٜسّ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (fub)", () => {
		assert.equal(p.parse("1 Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 تِمٛتٜ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 تِمْ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. تِمٛتٜ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. تِمْ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (fub)", () => {
		const samples = [
			"1 Timote 1:1",
			"1 تِمٛتٜ 1:1",
			"1 تِمْ 1:1",
			"1 Tim 1:1",
			"1. Timote 1:1",
			"1. تِمٛتٜ 1:1",
			"1. تِمْ 1:1",
			"1. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (fub)", () => {
		assert.equal(p.parse("2 Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 تِمٛتٜ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 تِمْ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. تِمٛتٜ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. تِمْ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (fub)", () => {
		const samples = [
			"2 Timote 1:1",
			"2 تِمٛتٜ 1:1",
			"2 تِمْ 1:1",
			"2 Tim 1:1",
			"2. Timote 1:1",
			"2. تِمٛتٜ 1:1",
			"2. تِمْ 1:1",
			"2. Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (fub)", () => {
		assert.equal(p.parse("تِتُسْ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تِتْ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (fub)", () => {
		const samples = [
			"تِتُسْ 1:1",
			"Titus 1:1",
			"تِتْ 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (fub)", () => {
		assert.equal(p.parse("ڢِلٜمٛنْ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ڢْلْمْ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (fub)", () => {
		const samples = [
			"ڢِلٜمٛنْ 1:1",
			"Filemon 1:1",
			"ڢْلْمْ 1:1",
			"Flm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (fub)", () => {
		assert.equal(p.parse("عِبْرَنِنغْکٜعٜنْ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibraniŋke'en 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("عِبْرْ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibr 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (fub)", () => {
		const samples = [
			"عِبْرَنِنغْکٜعٜنْ 1:1",
			"Ibraniŋke'en 1:1",
			"عِبْرْ 1:1",
			"Ibr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (fub)", () => {
		assert.equal(p.parse("Yaakuba 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("يَاکُبَ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("يَاکْ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yaak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (fub)", () => {
		const samples = [
			"Yaakuba 1:1",
			"يَاکُبَ 1:1",
			"يَاکْ 1:1",
			"Yaak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (fub)", () => {
		assert.equal(p.parse("1 ݠِيٜرْ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Piyer 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ݠِ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ݠِيٜرْ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Piyer 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pi 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ݠِ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (fub)", () => {
		const samples = [
			"1 ݠِيٜرْ 1:1",
			"1 Piyer 1:1",
			"1 Pi 1:1",
			"1 ݠِ 1:1",
			"1. ݠِيٜرْ 1:1",
			"1. Piyer 1:1",
			"1. Pi 1:1",
			"1. ݠِ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (fub)", () => {
		assert.equal(p.parse("2 ݠِيٜرْ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Piyer 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ݠِ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ݠِيٜرْ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Piyer 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ݠِ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (fub)", () => {
		const samples = [
			"2 ݠِيٜرْ 1:1",
			"2 Piyer 1:1",
			"2 Pi 1:1",
			"2 ݠِ 1:1",
			"2. ݠِيٜرْ 1:1",
			"2. Piyer 1:1",
			"2. Pi 1:1",
			"2. ݠِ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (fub)", () => {
		assert.equal(p.parse("Yahuuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("يَحُودَ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("يَحْ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yah 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (fub)", () => {
		const samples = [
			"Yahuuda 1:1",
			"يَحُودَ 1:1",
			"يَحْ 1:1",
			"Yah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (fub)", () => {
		assert.equal(p.parse("Tobit 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (fub)", () => {
		const samples = [
			"Tobit 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (fub)", () => {
		assert.equal(p.parse("Yudit 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Yud 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (fub)", () => {
		const samples = [
			"Yudit 1:1",
			"Yud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (fub)", () => {
		assert.equal(p.parse("Baruk 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (fub)", () => {
		const samples = [
			"Baruk 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (fub)", () => {
		assert.equal(p.parse("Suzan 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Suz 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (fub)", () => {
		const samples = [
			"Suzan 1:1",
			"Suz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (fub)", () => {
		assert.equal(p.parse("1 Makabe 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Ma 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makabe 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Ma 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (fub)", () => {
		const samples = [
			"1 Makabe 1:1",
			"1 Ma 1:1",
			"1. Makabe 1:1",
			"1. Ma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (fub)", () => {
		assert.equal(p.parse("2 Makabe 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Ma 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makabe 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Ma 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (fub)", () => {
		const samples = [
			"2 Makabe 1:1",
			"2 Ma 1:1",
			"2. Makabe 1:1",
			"2. Ma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (fub)", () => {
		assert.equal(p.parse("دَنِيٜلْ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Daniyel 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("دَنْ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (fub)", () => {
		const samples = [
			"دَنِيٜلْ 1:1",
			"Daniyel 1:1",
			"دَنْ 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (fub)", () => {
		assert.equal(p.parse("Asta yunaniŋkeere 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Asyu 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (fub)", () => {
		const samples = [
			"Asta yunaniŋkeere 1:1",
			"Asyu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (fub)", () => {
		assert.equal(p.parse("عَسْتَ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("عَسْتْ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Asta 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ast 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (fub)", () => {
		const samples = [
			"عَسْتَ 1:1",
			"عَسْتْ 1:1",
			"Asta 1:1",
			"Ast 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (fub)", () => {
		assert.equal(p.parse("Daniyel yunaniŋkeere (PrAzar) 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (fub)", () => {
		const samples = [
			"Daniyel yunaniŋkeere (PrAzar) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (fub)", () => {
		assert.equal(p.parse("Daniyel yunaniŋkeere (SgThree) 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (fub)", () => {
		const samples = [
			"Daniyel yunaniŋkeere (SgThree) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (fub)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (fub)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (fub)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (fub)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuhanna - 3 Yuhanna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuhanna – 3 Yuhanna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuhanna — 3 Yuhanna").osis(), "1John.1-3John.1");
	});
});
