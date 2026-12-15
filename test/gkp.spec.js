import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gkp.js";

describe("Localized book Gen (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (gkp)", () => {
		assert.equal(p.parse("Gɔwɔ tɔɔi 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Zɛnɛse 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gth 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Zɛn 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (gkp)", () => {
		const samples = [
			"Gɔwɔ tɔɔi 1:1",
			"Zɛnɛse 1:1",
			"Gth 1:1",
			"Zɛn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (gkp)", () => {
		assert.equal(p.parse("Lɛɛ gbɔwɔ ɓa 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ɛsedɔ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ɛse 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Lgh 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (gkp)", () => {
		const samples = [
			"Lɛɛ gbɔwɔ ɓa 1:1",
			"Ɛsedɔ 1:1",
			"Ɛse 1:1",
			"Lgh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (gkp)", () => {
		assert.equal(p.parse("Bɛlə 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (gkp)", () => {
		const samples = [
			"Bɛlə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (gkp)", () => {
		assert.equal(p.parse("aláá hɛɓɛ́ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levetekɔ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ah 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (gkp)", () => {
		const samples = [
			"aláá hɛɓɛ́ 1:1",
			"Levetekɔ 1:1",
			"Lev 1:1",
			"ah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (gkp)", () => {
		assert.equal(p.parse("Lonon mo 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nɔŋba 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Lon 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (gkp)", () => {
		const samples = [
			"Lonon mo 1:1",
			"Nɔŋba 1:1",
			"Lon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (gkp)", () => {
		assert.equal(p.parse("Sirasidə 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sira 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (gkp)", () => {
		const samples = [
			"Sirasidə 1:1",
			"Sira 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (gkp)", () => {
		assert.equal(p.parse("Kilikɛɲəi 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Kilikɛ 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (gkp)", () => {
		const samples = [
			"Kilikɛɲəi 1:1",
			"Kilikɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (gkp)", () => {
		assert.equal(p.parse("Zerusâlɛŋ Karáa Maa Wɔ̂lɔ-wooi 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Wɔ̂lɔ-wooi 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Woolaa 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Woola 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (gkp)", () => {
		const samples = [
			"Zerusâlɛŋ Karáa Maa Wɔ̂lɔ-wooi 1:1",
			"Wɔ̂lɔ-wooi 1:1",
			"Woolaa 1:1",
			"Woola 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gkp)", () => {
		assert.equal(p.parse("Kulɔ ponoŋą hɛɓɛ́ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("M̀ɛni-lɛɛi 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Kulpo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("M̀ɛni 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gkp)", () => {
		const samples = [
			"Kulɔ ponoŋą hɛɓɛ́ 1:1",
			"M̀ɛni-lɛɛi 1:1",
			"Kulpo 1:1",
			"M̀ɛni 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (gkp)", () => {
		assert.equal(p.parse("Dɔ́n ɛɓɛ́ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dutɛrɔnome 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dgth 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Dut 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (gkp)", () => {
		const samples = [
			"Dɔ́n ɛɓɛ́ 1:1",
			"Dutɛrɔnome 1:1",
			"Dgth 1:1",
			"Dut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (gkp)", () => {
		assert.equal(p.parse("Zasua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("osue 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Zas 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("os 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (gkp)", () => {
		const samples = [
			"Zasua 1:1",
			"osue 1:1",
			"Zas 1:1",
			"os 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (gkp)", () => {
		assert.equal(p.parse("M̀ɛni-sâa Ƃó-ƃelai 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Nwun mąąɓo 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ƃó-ƃelai 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Nwmh 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (gkp)", () => {
		const samples = [
			"M̀ɛni-sâa Ƃó-ƃelai 1:1",
			"Nwun mąąɓo 1:1",
			"Ƃó-ƃelai 1:1",
			"Nwmh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (gkp)", () => {
		assert.equal(p.parse("Lûfi 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rutə 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (gkp)", () => {
		const samples = [
			"Lûfi 1:1",
			"Rutə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (gkp)", () => {
		assert.equal(p.parse("Azaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Esai 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Esa 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (gkp)", () => {
		const samples = [
			"Azaya 1:1",
			"Esai 1:1",
			"Esa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (gkp)", () => {
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Samia Maa-ŋuŋ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("Samuɛlə dɔlɔɔ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (gkp)", () => {
		const samples = [
			"1 Sam 1:1",
			"1. Sam 1:1",
			"Samia Maa-ŋuŋ 1:1",
			"Samuɛlə dɔlɔɔ 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (gkp)", () => {
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Samuɛlə veelɛ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("Samia Veerɛi 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (gkp)", () => {
		const samples = [
			"2 Sam 1:1",
			"2. Sam 1:1",
			"Samuɛlə veelɛ 1:1",
			"Samia Veerɛi 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (gkp)", () => {
		assert.equal(p.parse("1 Kâloŋ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kâloŋ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Kâloŋ-ŋa Maa-ŋuŋ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Tɔɔɓɛlaa dɔlɔɔ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Tɔɔh 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (gkp)", () => {
		const samples = [
			"1 Kâloŋ 1:1",
			"1. Kâloŋ 1:1",
			"Kâloŋ-ŋa Maa-ŋuŋ 1:1",
			"Tɔɔɓɛlaa dɔlɔɔ 1:1",
			"1Tɔɔh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (gkp)", () => {
		assert.equal(p.parse("2 Kâloŋ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kâloŋ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Kâloŋ-ŋa Veerɛi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Tɔɔɓɛlaa veelɛ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Tɔɔh 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (gkp)", () => {
		const samples = [
			"2 Kâloŋ 1:1",
			"2. Kâloŋ 1:1",
			"Kâloŋ-ŋa Veerɛi 1:1",
			"Tɔɔɓɛlaa veelɛ 1:1",
			"2Tɔɔh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (gkp)", () => {
		assert.equal(p.parse("1 Kɔlɔ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kɔlɔ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Tɔɔɓɛlaa kɛmɛ̨nį dɔlɔɔ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Kɔlɔnikɔ Maa-ŋuŋ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Tɔkh 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (gkp)", () => {
		const samples = [
			"1 Kɔlɔ 1:1",
			"1. Kɔlɔ 1:1",
			"Tɔɔɓɛlaa kɛmɛ̨nį dɔlɔɔ 1:1",
			"Kɔlɔnikɔ Maa-ŋuŋ 1:1",
			"1Tɔkh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (gkp)", () => {
		assert.equal(p.parse("2 Kɔlɔ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kɔlɔ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Tɔɔɓɛlaa kɛmɛ̨nį veelɛ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Kɔlɔnikɔ Veerɛi 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2tTɔkh 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (gkp)", () => {
		const samples = [
			"2 Kɔlɔ 1:1",
			"2. Kɔlɔ 1:1",
			"Tɔɔɓɛlaa kɛmɛ̨nį veelɛ 1:1",
			"Kɔlɔnikɔ Veerɛi 1:1",
			"2tTɔkh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (gkp)", () => {
		assert.equal(p.parse("Ɛsdrasə 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ɛzura 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ɛsdr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (gkp)", () => {
		const samples = [
			"Ɛsdrasə 1:1",
			"Ɛzura 1:1",
			"Ɛsdr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (gkp)", () => {
		assert.equal(p.parse("Niɛmaya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehem 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Niɛ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (gkp)", () => {
		const samples = [
			"Niɛmaya 1:1",
			"Nehemi 1:1",
			"Nehem 1:1",
			"Niɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (gkp)", () => {
		assert.equal(p.parse("Zôo 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ob 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (gkp)", () => {
		const samples = [
			"Zôo 1:1",
			"ob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (gkp)", () => {
		assert.equal(p.parse("Wule-woo-ŋa 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Mąątɛ̨nɛ̨ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Mąątɛ̨ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Wule 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (gkp)", () => {
		const samples = [
			"Wule-woo-ŋa 1:1",
			"Mąątɛ̨nɛ̨ 1:1",
			"Mąątɛ̨ 1:1",
			"Wule 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (gkp)", () => {
		assert.equal(p.parse("Azaria ni 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("Azar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (gkp)", () => {
		const samples = [
			"Azaria ni 1:1",
			"Azar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (gkp)", () => {
		assert.equal(p.parse("Táre-woo-ŋa 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Hanwon 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Hanw 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Táre 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (gkp)", () => {
		const samples = [
			"Táre-woo-ŋa 1:1",
			"Hanwon 1:1",
			"Hanw 1:1",
			"Táre 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (gkp)", () => {
		assert.equal(p.parse("Kilimąą mun 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ikilisiati 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ikili 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kili 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (gkp)", () => {
		const samples = [
			"Kilimąą mun 1:1",
			"Ikilisiati 1:1",
			"Ikili 1:1",
			"Kili 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (gkp)", () => {
		assert.equal(p.parse("Wule-ŋa Kélee Mɛi Wûle 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Wule-ŋa 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Wɛli 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (gkp)", () => {
		const samples = [
			"Wule-ŋa Kélee Mɛi Wûle 1:1",
			"Wule-ŋa 1:1",
			"Wɛli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (gkp)", () => {
		assert.equal(p.parse("Zɛlemaya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ɉeremi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Ɉere 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Zɛl 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (gkp)", () => {
		const samples = [
			"Zɛlemaya 1:1",
			"Ɉeremi 1:1",
			"Ɉere 1:1",
			"Zɛl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (gkp)", () => {
		assert.equal(p.parse("Ezekiɛlə 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Izikiɛ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eze 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Izi 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (gkp)", () => {
		const samples = [
			"Ezekiɛlə 1:1",
			"Izikiɛ 1:1",
			"Eze 1:1",
			"Izi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (gkp)", () => {
		assert.equal(p.parse("Daniɛlə 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Danîa 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dani 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (gkp)", () => {
		const samples = [
			"Daniɛlə 1:1",
			"Danîa 1:1",
			"Dani 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (gkp)", () => {
		assert.equal(p.parse("Osia 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ose 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (gkp)", () => {
		const samples = [
			"Osia 1:1",
			"Ose 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (gkp)", () => {
		assert.equal(p.parse("oɛlə 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Zooɛ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("oɛl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (gkp)", () => {
		const samples = [
			"oɛlə 1:1",
			"Zooɛ 1:1",
			"oɛl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (gkp)", () => {
		assert.equal(p.parse("Amɔsə 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amɔs 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Emɔ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (gkp)", () => {
		const samples = [
			"Amɔsə 1:1",
			"Amɔs 1:1",
			"Emɔ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (gkp)", () => {
		assert.equal(p.parse("Abdiasə 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadaya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (gkp)", () => {
		const samples = [
			"Abdiasə 1:1",
			"Obadaya 1:1",
			"Abd 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (gkp)", () => {
		assert.equal(p.parse("onasə 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Zôna 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (gkp)", () => {
		const samples = [
			"onasə 1:1",
			"Zôna 1:1",
			"ona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (gkp)", () => {
		assert.equal(p.parse("Maka 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mise 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mis 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (gkp)", () => {
		const samples = [
			"Maka 1:1",
			"Mise 1:1",
			"Mis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (gkp)", () => {
		assert.equal(p.parse("Nahumə 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Neeuŋ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahu 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (gkp)", () => {
		const samples = [
			"Nahumə 1:1",
			"Neeuŋ 1:1",
			"Nahu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (gkp)", () => {
		assert.equal(p.parse("Habakukə 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Abaku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habak 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Aba 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (gkp)", () => {
		const samples = [
			"Habakukə 1:1",
			"Abaku 1:1",
			"Habak 1:1",
			"Aba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (gkp)", () => {
		assert.equal(p.parse("Zɛfɛnâya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofoni 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofo 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zɛf 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (gkp)", () => {
		const samples = [
			"Zɛfɛnâya 1:1",
			"Sofoni 1:1",
			"Sofo 1:1",
			"Zɛf 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (gkp)", () => {
		assert.equal(p.parse("Egaa 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Aze 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (gkp)", () => {
		const samples = [
			"Egaa 1:1",
			"Aze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (gkp)", () => {
		assert.equal(p.parse("Zɛkɛrâya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zakari 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zaka 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zɛk 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (gkp)", () => {
		const samples = [
			"Zɛkɛrâya 1:1",
			"Zakari 1:1",
			"Zaka 1:1",
			"Zɛk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (gkp)", () => {
		assert.equal(p.parse("Malakai 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malasi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mala 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (gkp)", () => {
		const samples = [
			"Malakai 1:1",
			"Malasi 1:1",
			"Mala 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gkp)", () => {
		assert.equal(p.parse("Maafîu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matie 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Maaf 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gkp)", () => {
		const samples = [
			"Maafîu 1:1",
			"Matie 1:1",
			"Maaf 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gkp)", () => {
		assert.equal(p.parse("Markə 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mâki 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gkp)", () => {
		const samples = [
			"Markə 1:1",
			"Mâki 1:1",
			"Mark 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gkp)", () => {
		assert.equal(p.parse("Lukə 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lûu 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gkp)", () => {
		const samples = [
			"Lukə 1:1",
			"Lûu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gkp)", () => {
		assert.equal(p.parse("Zɔ̂ŋ Maa-ŋuŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("aan dɔlɔɔ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1aan 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Zɔ̂ŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zɔ̂ŋ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gkp)", () => {
		const samples = [
			"Zɔ̂ŋ Maa-ŋuŋ 1:1",
			"aan dɔlɔɔ 1:1",
			"1aan 1:1",
			"1 Zɔ̂ŋ 1:1",
			"1. Zɔ̂ŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gkp)", () => {
		assert.equal(p.parse("Zɔ̂ŋ Veerɛi 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("aan veelɛ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2aan 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Zɔ̂ŋ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zɔ̂ŋ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gkp)", () => {
		const samples = [
			"Zɔ̂ŋ Veerɛi 1:1",
			"aan veelɛ 1:1",
			"2aan 1:1",
			"2 Zɔ̂ŋ 1:1",
			"2. Zɔ̂ŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gkp)", () => {
		assert.equal(p.parse("Zɔ̂ŋ Zaaƃai 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("aan aaɓa 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Zɔ̂ŋ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3aan 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gkp)", () => {
		const samples = [
			"Zɔ̂ŋ Zaaƃai 1:1",
			"aan aaɓa 1:1",
			"3 Zɔ̂ŋ 1:1",
			"3aan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gkp)", () => {
		assert.equal(p.parse("Ɉaan 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Zɔ̂ŋ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (gkp)", () => {
		const samples = [
			"Ɉaan 1:1",
			"Zɔ̂ŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gkp)", () => {
		assert.equal(p.parse("Zia-ƃelai Kɛ́-mɛni-ŋai 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Díkɛ-mɛni-ŋai 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gɛlaɠaa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Gɛla 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gkp)", () => {
		const samples = [
			"Zia-ƃelai Kɛ́-mɛni-ŋai 1:1",
			"Díkɛ-mɛni-ŋai 1:1",
			"Gɛlaɠaa 1:1",
			"Gɛla 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gkp)", () => {
		assert.equal(p.parse("Lomaŋ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romə 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gkp)", () => {
		const samples = [
			"Lomaŋ 1:1",
			"Romə 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gkp)", () => {
		assert.equal(p.parse("1 Kɔle 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kɔle 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Kɔleŋtiɛŋ Maa-ŋuŋ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Korɛntə dɔlɔɔ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gkp)", () => {
		const samples = [
			"1 Kɔle 1:1",
			"1. Kɔle 1:1",
			"Kɔleŋtiɛŋ Maa-ŋuŋ 1:1",
			"Korɛntə dɔlɔɔ 1:1",
			"1Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gkp)", () => {
		assert.equal(p.parse("2 Kɔle 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kɔle 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Kɔleŋtiɛŋ Veerɛi 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Korɛntə veelɛ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gkp)", () => {
		const samples = [
			"2 Kɔle 1:1",
			"2. Kɔle 1:1",
			"Kɔleŋtiɛŋ Veerɛi 1:1",
			"Korɛntə veelɛ 1:1",
			"2Kor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gkp)", () => {
		assert.equal(p.parse("Kolasiɛŋ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosə 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolos 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (gkp)", () => {
		const samples = [
			"Kolasiɛŋ 1:1",
			"Kolosə 1:1",
			"Kolos 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gkp)", () => {
		assert.equal(p.parse("Galesiɛŋ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatə 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galat 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gkp)", () => {
		const samples = [
			"Galesiɛŋ 1:1",
			"Galatə 1:1",
			"Galat 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gkp)", () => {
		assert.equal(p.parse("Ifisiɛŋ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛsə 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ifi 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gkp)", () => {
		const samples = [
			"Ifisiɛŋ 1:1",
			"Efɛsə 1:1",
			"Efɛs 1:1",
			"Ifi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gkp)", () => {
		assert.equal(p.parse("Felepiɛŋ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipə 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fel 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gkp)", () => {
		const samples = [
			"Felepiɛŋ 1:1",
			"Filipə 1:1",
			"Filip 1:1",
			"Fel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gkp)", () => {
		assert.equal(p.parse("1 Tɛsɛ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsɛ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tɛsɛlôniɛŋ Maa-ŋuŋ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Tɛsalonikə dɔlɔɔ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tɛsa 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gkp)", () => {
		const samples = [
			"1 Tɛsɛ 1:1",
			"1. Tɛsɛ 1:1",
			"Tɛsɛlôniɛŋ Maa-ŋuŋ 1:1",
			"Tɛsalonikə dɔlɔɔ 1:1",
			"1Tɛsa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gkp)", () => {
		assert.equal(p.parse("2 Tɛsɛ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsɛ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tɛsɛlôniɛŋ Veerɛi 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Tɛsalonikə veelɛ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tɛsa 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gkp)", () => {
		const samples = [
			"2 Tɛsɛ 1:1",
			"2. Tɛsɛ 1:1",
			"Tɛsɛlôniɛŋ Veerɛi 1:1",
			"Tɛsalonikə veelɛ 1:1",
			"2Tɛsa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gkp)", () => {
		assert.equal(p.parse("1 Tem 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tem 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Temete Maa-ŋuŋ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Timote dɔlɔɔ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gkp)", () => {
		const samples = [
			"1 Tem 1:1",
			"1. Tem 1:1",
			"Temete Maa-ŋuŋ 1:1",
			"Timote dɔlɔɔ 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gkp)", () => {
		assert.equal(p.parse("2 Tem 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tem 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Temete Veerɛi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Timote veelɛ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gkp)", () => {
		const samples = [
			"2 Tem 1:1",
			"2. Tem 1:1",
			"Temete Veerɛi 1:1",
			"Timote veelɛ 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gkp)", () => {
		assert.equal(p.parse("Taitɔ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titə 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gkp)", () => {
		const samples = [
			"Taitɔ 1:1",
			"Titə 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gkp)", () => {
		assert.equal(p.parse("Falemɔŋ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemɔn 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fal 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gkp)", () => {
		const samples = [
			"Falemɔŋ 1:1",
			"Filemɔn 1:1",
			"Filem 1:1",
			"Fal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gkp)", () => {
		assert.equal(p.parse("Hebreu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebre 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibulu 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ibu 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gkp)", () => {
		const samples = [
			"Hebreu 1:1",
			"Hebre 1:1",
			"Ibulu 1:1",
			"Ibu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gkp)", () => {
		assert.equal(p.parse("akə 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Zĩi 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gkp)", () => {
		const samples = [
			"akə 1:1",
			"Zĩi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gkp)", () => {
		assert.equal(p.parse("Pitɛ Maa-ŋuŋ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Piɛrə dɔlɔɔ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Piɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pitɛ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pitɛ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gkp)", () => {
		const samples = [
			"Pitɛ Maa-ŋuŋ 1:1",
			"Piɛrə dɔlɔɔ 1:1",
			"1Piɛ 1:1",
			"1 Pitɛ 1:1",
			"1. Pitɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gkp)", () => {
		assert.equal(p.parse("Piɛrə veelɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Pitɛ Veerɛi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Piɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pitɛ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pitɛ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gkp)", () => {
		const samples = [
			"Piɛrə veelɛ 1:1",
			"Pitɛ Veerɛi 1:1",
			"2Piɛ 1:1",
			"2 Pitɛ 1:1",
			"2. Pitɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gkp)", () => {
		assert.equal(p.parse("udə 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Zûu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gkp)", () => {
		const samples = [
			"udə 1:1",
			"Zûu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (gkp)", () => {
		assert.equal(p.parse("Tobi 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (gkp)", () => {
		const samples = [
			"Tobi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (gkp)", () => {
		assert.equal(p.parse("uditə 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("udi 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (gkp)", () => {
		const samples = [
			"uditə 1:1",
			"udi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (gkp)", () => {
		assert.equal(p.parse("Barukə 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Baru 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (gkp)", () => {
		const samples = [
			"Barukə 1:1",
			"Baru 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (gkp)", () => {
		assert.equal(p.parse("Susanə 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Susa 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (gkp)", () => {
		const samples = [
			"Susanə 1:1",
			"Susa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (gkp)", () => {
		assert.equal(p.parse("1 Makabe 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makabe 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Maka 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (gkp)", () => {
		const samples = [
			"1 Makabe 1:1",
			"1. Makabe 1:1",
			"1Maka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (gkp)", () => {
		assert.equal(p.parse("2 Makabe 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makabe 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Maka 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (gkp)", () => {
		const samples = [
			"2 Makabe 1:1",
			"2. Makabe 1:1",
			"2Maka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (gkp)", () => {
		assert.equal(p.parse("Ɛstɛrə Grɛkə 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("ƐsGrɛ 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (gkp)", () => {
		const samples = [
			"Ɛstɛrə Grɛkə 1:1",
			"ƐsGrɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (gkp)", () => {
		assert.equal(p.parse("Ɛstɛrə 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ɛstɛ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ɛtɛ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (gkp)", () => {
		const samples = [
			"Ɛstɛrə 1:1",
			"Ɛstɛ 1:1",
			"Ɛtɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (gkp)", () => {
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (gkp)", () => {
		const samples = [
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle translations (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (gkp)", () => {
		assert.deepEqual(p.parse("Lev 1 (KWB)").osis_and_translations(), [["Lev.1","KWB"]]);
		assert.deepEqual(p.parse("Lev 1 (BKPG)").osis_and_translations(), [["Lev.1","BKPG"]]);
		assert.deepEqual(p.parse("Lev 1 (BKPDCG)").osis_and_translations(), [["Lev.1","BKPDCG"]]);
	});
});
describe("Parser helper should handle book ranges (gkp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gkp)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Zɔ̂ŋ Maa-ŋuŋ - Zɔ̂ŋ Zaaƃai").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Zɔ̂ŋ Maa-ŋuŋ – Zɔ̂ŋ Zaaƃai").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Zɔ̂ŋ Maa-ŋuŋ — Zɔ̂ŋ Zaaƃai").osis(), "1John.1-3John.1");
	});
});
