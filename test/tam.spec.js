import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/tam.js";

describe("Localized book Rev (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (tam)", () => {
		assert.equal(p.parse("வெளிப்படுத்தல் 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("யோவானுக்கு வெளிப்படுத்தின விசேஷம் 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Veḷippaṭuttiṉa Vicēṭaṅkaḷ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("வெளிப்படுத்தின விசேடங்கள் 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Veḷippaṭuttiṉa 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("திருவெளிப்பாடு 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("திவெ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("வெளி 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("வெளிப்படுத்தின விசேஷம் 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (tam)", () => {
		const samples = [
			"வெளிப்படுத்தல் 1:1",
			"யோவானுக்கு வெளிப்படுத்தின விசேஷம் 1:1",
			"Veḷippaṭuttiṉa Vicēṭaṅkaḷ 1:1",
			"வெளிப்படுத்தின விசேடங்கள் 1:1",
			"Veḷippaṭuttiṉa 1:1",
			"திருவெளிப்பாடு 1:1",
			"திவெ 1:1",
			"வெளி 1:1",
			"Rev 1:1",
			"வெளிப்படுத்தின விசேஷம் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (tam)", () => {
		assert.equal(p.parse("mārku eɹudhina suvisēsham 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("மாற்கு எழுதிய சுவிசேஷம் 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("மாற்கு எழுதிய நற்செய்தி 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("மாற்கு நற்செய்தி 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Māṛku Naṛceyti 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("மாற்கு 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Māṛku 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("மாற் 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (tam)", () => {
		const samples = [
			"mārku eɹudhina suvisēsham 1:1",
			"மாற்கு எழுதிய சுவிசேஷம் 1:1",
			"மாற்கு எழுதிய நற்செய்தி 1:1",
			"மாற்கு நற்செய்தி 1:1",
			"Māṛku Naṛceyti 1:1",
			"மாற்கு 1:1",
			"Māṛku 1:1",
			"Mark 1:1",
			"மாற் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gen (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (tam)", () => {
		assert.equal(p.parse("தொடக்க நூல் 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ātiyākamam 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ஆதியாகமம் 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("தொநூ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ஆதி 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (tam)", () => {
		const samples = [
			"தொடக்க நூல் 1:1",
			"Ātiyākamam 1:1",
			"ஆதியாகமம் 1:1",
			"தொநூ 1:1",
			"Gen 1:1",
			"ஆதி 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (tam)", () => {
		assert.equal(p.parse("விடுதலைப் பயணம் 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Yāttirākamam 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("யாத்திராகமம் 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Exod 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("யாத் 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("விப 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (tam)", () => {
		const samples = [
			"விடுதலைப் பயணம் 1:1",
			"Yāttirākamam 1:1",
			"யாத்திராகமம் 1:1",
			"Exod 1:1",
			"யாத் 1:1",
			"விப 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (tam)", () => {
		assert.equal(p.parse("பேல் தெய்வமும் அரக்கப்பாம்பும் என்பவையாகும் 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("பேல் தெய்வமும் அரக்கப்பாம்பும் 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("பேல் 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (tam)", () => {
		const samples = [
			"பேல் தெய்வமும் அரக்கப்பாம்பும் என்பவையாகும் 1:1",
			"பேல் தெய்வமும் அரக்கப்பாம்பும் 1:1",
			"பேல் 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (tam)", () => {
		assert.equal(p.parse("Lēviyarākamam 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("லேவியராகமம் 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("லேவியர் 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("லேவி 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (tam)", () => {
		const samples = [
			"Lēviyarākamam 1:1",
			"லேவியராகமம் 1:1",
			"லேவியர் 1:1",
			"லேவி 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (tam)", () => {
		assert.equal(p.parse("Eṇṇākamam 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("எண்ணாகமம் 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("எண்ணிக்கை 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Num 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("எண் 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (tam)", () => {
		const samples = [
			"Eṇṇākamam 1:1",
			"எண்ணாகமம் 1:1",
			"எண்ணிக்கை 1:1",
			"Num 1:1",
			"எண் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (tam)", () => {
		assert.equal(p.parse("சீராக்கின் ஞானம் 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("சீராக் ஆகமம் 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("சீஞா 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (tam)", () => {
		const samples = [
			"சீராக்கின் ஞானம் 1:1",
			"சீராக் ஆகமம் 1:1",
			"சீஞா 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (tam)", () => {
		assert.equal(p.parse("சாலமோனின் ஞானம் 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("ஞானாகமம் 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("சாஞா 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Wis 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (tam)", () => {
		const samples = [
			"சாலமோனின் ஞானம் 1:1",
			"ஞானாகமம் 1:1",
			"சாஞா 1:1",
			"Wis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (tam)", () => {
		assert.equal(p.parse("எரேமியாவின் புலம்பல் 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Pulampal 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("புலம்பல் 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("புலம் 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Lam 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("புல 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (tam)", () => {
		const samples = [
			"எரேமியாவின் புலம்பல் 1:1",
			"Pulampal 1:1",
			"புலம்பல் 1:1",
			"புலம் 1:1",
			"Lam 1:1",
			"புல 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (tam)", () => {
		assert.equal(p.parse("அவை இளைஞர் மூவரின் பாடல் 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("எரேமியாவின் கடிதம் 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("எரேமியாவின் மடல் 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("EpJer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (tam)", () => {
		const samples = [
			"அவை இளைஞர் மூவரின் பாடல் 1:1",
			"எரேமியாவின் கடிதம் 1:1",
			"எரேமியாவின் மடல் 1:1",
			"EpJer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrMan (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrMan (tam)", () => {
		assert.equal(p.parse("PrMan 1:1").osis(), "PrMan.1.1");
	});
	it("should report the position of the whole reference: PrMan (tam)", () => {
		const samples = [
			"PrMan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (tam)", () => {
		assert.equal(p.parse("இணைச் சட்டம் 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Upākamam 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("உபாகமம் 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deut 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("உபா 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("இச 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (tam)", () => {
		const samples = [
			"இணைச் சட்டம் 1:1",
			"Upākamam 1:1",
			"உபாகமம் 1:1",
			"Deut 1:1",
			"உபா 1:1",
			"இச 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (tam)", () => {
		assert.equal(p.parse("யோசுவாவின் புத்தகம் 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yōcuvā 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("யோசுவா 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("யோசு 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (tam)", () => {
		const samples = [
			"யோசுவாவின் புத்தகம் 1:1",
			"Yōcuvā 1:1",
			"யோசுவா 1:1",
			"Josh 1:1",
			"யோசு 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (tam)", () => {
		assert.equal(p.parse("நியாயாதிபதிகளின் புத்தகம் 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("நியாயாதிபதிகள் ஆகமம் 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("நீதித் தலைவர்கள் 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Niyāyātipatikaḷ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("நியாயாதிபதிகள் 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("நீதிபதிகள் 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Judg 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("நியா 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("நீத 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (tam)", () => {
		const samples = [
			"நியாயாதிபதிகளின் புத்தகம் 1:1",
			"நியாயாதிபதிகள் ஆகமம் 1:1",
			"நீதித் தலைவர்கள் 1:1",
			"Niyāyātipatikaḷ 1:1",
			"நியாயாதிபதிகள் 1:1",
			"நீதிபதிகள் 1:1",
			"Judg 1:1",
			"நியா 1:1",
			"நீத 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (tam)", () => {
		assert.equal(p.parse("ரூத்தின் சரித்திரம் 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ரூத்து 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ரூத் 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rūt 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (tam)", () => {
		const samples = [
			"ரூத்தின் சரித்திரம் 1:1",
			"ரூத்து 1:1",
			"Ruth 1:1",
			"ரூத் 1:1",
			"Rūt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Esd (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Esd (tam)", () => {
		assert.equal(p.parse("1 எஸ்திராஸ் 1:1").osis(), "1Esd.1.1");
		assert.equal(p.parse("1Esd 1:1").osis(), "1Esd.1.1");
	});
	it("should report the position of the whole reference: 1Esd (tam)", () => {
		const samples = [
			"1 எஸ்திராஸ் 1:1",
			"1Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Esd (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Esd (tam)", () => {
		assert.equal(p.parse("2 எஸ்திராஸ் 1:1").osis(), "2Esd.1.1");
		assert.equal(p.parse("2Esd 1:1").osis(), "2Esd.1.1");
	});
	it("should report the position of the whole reference: 2Esd (tam)", () => {
		const samples = [
			"2 எஸ்திராஸ் 1:1",
			"2Esd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (tam)", () => {
		assert.equal(p.parse("ஏசாயா தீர்க்கதரிசியின் புத்தகம் 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ecāyā 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("எசாயா 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ஏசாயா 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("எசா 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ஏசா 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (tam)", () => {
		const samples = [
			"ஏசாயா தீர்க்கதரிசியின் புத்தகம் 1:1",
			"Ecāyā 1:1",
			"எசாயா 1:1",
			"ஏசாயா 1:1",
			"Isa 1:1",
			"எசா 1:1",
			"ஏசா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (tam)", () => {
		assert.equal(p.parse("சாமுவேலின் இரண்டாம் புத்தகம் 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 சாமுவேல் 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Cāmuvēl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 அரசுகள் 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 சாமு 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 சாமுயேல் 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (tam)", () => {
		const samples = [
			"சாமுவேலின் இரண்டாம் புத்தகம் 1:1",
			"2 சாமுவேல் 1:1",
			"2 Cāmuvēl 1:1",
			"2 அரசுகள் 1:1",
			"2 சாமு 1:1",
			"2Sam 1:1",
			"2 சாமுயேல் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (tam)", () => {
		assert.equal(p.parse("சாமுவேலின் முதலாம் புத்தகம் 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 சாமுவேல் 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Cāmuvēl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 அரசுகள் 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 சாமு 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 சாமுயேல் 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (tam)", () => {
		const samples = [
			"சாமுவேலின் முதலாம் புத்தகம் 1:1",
			"1 சாமுவேல் 1:1",
			"1 Cāmuvēl 1:1",
			"1 அரசுகள் 1:1",
			"1 சாமு 1:1",
			"1Sam 1:1",
			"1 சாமுயேல் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (tam)", () => {
		assert.equal(p.parse("இராஜாக்களின் இரண்டாம் புத்தகம் 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 இராஜாக்கள் 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Irājākkaḷ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 அரசர்கள் 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("4 அரசுகள் 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 இராஜா 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 இரா 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 அர 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Kgs 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ராஜாக்களின் இரண்டாம் புத்தகம் 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (tam)", () => {
		const samples = [
			"இராஜாக்களின் இரண்டாம் புத்தகம் 1:1",
			"2 இராஜாக்கள் 1:1",
			"2 Irājākkaḷ 1:1",
			"2 அரசர்கள் 1:1",
			"4 அரசுகள் 1:1",
			"2 இராஜா 1:1",
			"2 இரா 1:1",
			"2 அர 1:1",
			"2Kgs 1:1",
			"ராஜாக்களின் இரண்டாம் புத்தகம் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (tam)", () => {
		assert.equal(p.parse("இராஜாக்களின் முதலாம் புத்தகம் 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 இராஜாக்கள் 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Irājākkaḷ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 அரசர்கள் 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("3 அரசுகள் 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 இராஜா 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 இரா 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 அர 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Kgs 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ராஜாக்களின் முதலாம் புத்தகம் 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (tam)", () => {
		const samples = [
			"இராஜாக்களின் முதலாம் புத்தகம் 1:1",
			"1 இராஜாக்கள் 1:1",
			"1 Irājākkaḷ 1:1",
			"1 அரசர்கள் 1:1",
			"3 அரசுகள் 1:1",
			"1 இராஜா 1:1",
			"1 இரா 1:1",
			"1 அர 1:1",
			"1Kgs 1:1",
			"ராஜாக்களின் முதலாம் புத்தகம் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (tam)", () => {
		assert.equal(p.parse("நாளாகமத்தின் இரண்டாம் புத்தகம் 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 குறிப்பேடு 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Nāḷākamam 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 நாளாகமம் 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 குறி 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 நாளா 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Chr 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (tam)", () => {
		const samples = [
			"நாளாகமத்தின் இரண்டாம் புத்தகம் 1:1",
			"2 குறிப்பேடு 1:1",
			"2 Nāḷākamam 1:1",
			"2 நாளாகமம் 1:1",
			"2 குறி 1:1",
			"2 நாளா 1:1",
			"2Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (tam)", () => {
		assert.equal(p.parse("நாளாகமத்தின் முதலாம் புத்தகம் 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 குறிப்பேடு 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Nāḷākamam 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 நாளாகமம் 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 குறி 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 நாளா 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Chr 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (tam)", () => {
		const samples = [
			"நாளாகமத்தின் முதலாம் புத்தகம் 1:1",
			"1 குறிப்பேடு 1:1",
			"1 Nāḷākamam 1:1",
			"1 நாளாகமம் 1:1",
			"1 குறி 1:1",
			"1 நாளா 1:1",
			"1Chr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (tam)", () => {
		assert.equal(p.parse("எஸ்றாவின் புத்தகம் 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("எஸ்ரா 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("எஸ்றா 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esṛā 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (tam)", () => {
		const samples = [
			"எஸ்றாவின் புத்தகம் 1:1",
			"எஸ்ரா 1:1",
			"எஸ்றா 1:1",
			"Esṛā 1:1",
			"Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (tam)", () => {
		assert.equal(p.parse("நெகேமியாவின் புத்தகம் 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nekēmiyā 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("நெகேமியா 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("நெகே 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (tam)", () => {
		const samples = [
			"நெகேமியாவின் புத்தகம் 1:1",
			"Nekēmiyā 1:1",
			"நெகேமியா 1:1",
			"நெகே 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (tam)", () => {
		assert.equal(p.parse("எஸ்தர் (கிரேக்கம்) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("எஸ்தர் (கி) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("எஸ் (கி) 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("GkEsth 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (tam)", () => {
		const samples = [
			"எஸ்தர் (கிரேக்கம்) 1:1",
			"எஸ்தர் (கி) 1:1",
			"எஸ் (கி) 1:1",
			"GkEsth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (tam)", () => {
		assert.equal(p.parse("எஸ்தரின் சரித்திரம் 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("எஸ்தர் 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Estar 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esth 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("எஸ் 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("எஸ்த 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (tam)", () => {
		const samples = [
			"எஸ்தரின் சரித்திரம் 1:1",
			"எஸ்தர் 1:1",
			"Estar 1:1",
			"Esth 1:1",
			"எஸ் 1:1",
			"எஸ்த 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (tam)", () => {
		assert.equal(p.parse("யோபுடைய சரித்திரம் 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Yōpu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("யோபு 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (tam)", () => {
		const samples = [
			"யோபுடைய சரித்திரம் 1:1",
			"Yōpu 1:1",
			"யோபு 1:1",
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (tam)", () => {
		assert.equal(p.parse("இளைஞர் மூவரின் பாடல் 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("SgThree 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (tam)", () => {
		const samples = [
			"இளைஞர் மூவரின் பாடல் 1:1",
			"SgThree 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (tam)", () => {
		assert.equal(p.parse("சாலொமோனின் உன்னதப்பாட்டு 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("இனிமைமிகு பாடல் 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("உன்னத சங்கீதம் 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("உன்னதப்பாட்டு 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Uṉṉatappāṭṭu 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("உன்னத பாட்டு 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Song 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("உன்ன 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("இபா 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("பாடல் 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("உன் 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (tam)", () => {
		const samples = [
			"சாலொமோனின் உன்னதப்பாட்டு 1:1",
			"இனிமைமிகு பாடல் 1:1",
			"உன்னத சங்கீதம் 1:1",
			"உன்னதப்பாட்டு 1:1",
			"Uṉṉatappāṭṭu 1:1",
			"உன்னத பாட்டு 1:1",
			"Song 1:1",
			"உன்ன 1:1",
			"இபா 1:1",
			"பாடல் 1:1",
			"உன் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (tam)", () => {
		assert.equal(p.parse("சங்கீத புத்தகம் 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("திருப்பாடல்கள் 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("சங்கீதங்கள் 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("திருப்பாடல் 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Caṅkītam 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("சங்கீதம் 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("சஙகீதம் 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("சங்கீ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("திபா 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("சங் 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Ps 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (tam)", () => {
		const samples = [
			"சங்கீத புத்தகம் 1:1",
			"திருப்பாடல்கள் 1:1",
			"சங்கீதங்கள் 1:1",
			"திருப்பாடல் 1:1",
			"Caṅkītam 1:1",
			"சங்கீதம் 1:1",
			"சஙகீதம் 1:1",
			"சங்கீ 1:1",
			"திபா 1:1",
			"சங் 1:1",
			"Ps 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (tam)", () => {
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
		assert.equal(p.parse("அசரியா 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (tam)", () => {
		const samples = [
			"PrAzar 1:1",
			"அசரியா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (tam)", () => {
		assert.equal(p.parse("பழமொழி ஆகமம் 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Nītimoḻikaḷ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("நீதிமொழிகள் 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Prov 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("நீதி 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("நீமொ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("நீதிமொழி 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (tam)", () => {
		const samples = [
			"பழமொழி ஆகமம் 1:1",
			"Nītimoḻikaḷ 1:1",
			"நீதிமொழிகள் 1:1",
			"Prov 1:1",
			"நீதி 1:1",
			"நீமொ 1:1",
			"நீதிமொழி 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (tam)", () => {
		assert.equal(p.parse("சங்கத் திருவுரை ஆகமம் 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("சபை உரையாளர் 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Piracaṅki 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("பிரசங்கி 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Eccl 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("பிரச 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("சஉ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (tam)", () => {
		const samples = [
			"சங்கத் திருவுரை ஆகமம் 1:1",
			"சபை உரையாளர் 1:1",
			"Piracaṅki 1:1",
			"பிரசங்கி 1:1",
			"Eccl 1:1",
			"பிரச 1:1",
			"சஉ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (tam)", () => {
		assert.equal(p.parse("எரேமியா தீர்க்கதரிசியின் புத்தகம் 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Erēmiyā 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("எரேமியா 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ஏரேமியா 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("எரே 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ஏரே 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (tam)", () => {
		const samples = [
			"எரேமியா தீர்க்கதரிசியின் புத்தகம் 1:1",
			"Erēmiyā 1:1",
			"எரேமியா 1:1",
			"ஏரேமியா 1:1",
			"Jer 1:1",
			"எரே 1:1",
			"ஏரே 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (tam)", () => {
		assert.equal(p.parse("எசேக்கியேல் தீர்க்கதரிசியின் புத்தகம் 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("எசேக்கியேல் 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ecēkkiyēl 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("எசே 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("எசேக் 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (tam)", () => {
		const samples = [
			"எசேக்கியேல் தீர்க்கதரிசியின் புத்தகம் 1:1",
			"எசேக்கியேல் 1:1",
			"Ecēkkiyēl 1:1",
			"Ezek 1:1",
			"எசே 1:1",
			"எசேக் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (tam)", () => {
		assert.equal(p.parse("தானியேலின் புத்தகம் 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("தானியேல் 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Tāṉiyēl 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("தானி 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (tam)", () => {
		const samples = [
			"தானியேலின் புத்தகம் 1:1",
			"தானியேல் 1:1",
			"Tāṉiyēl 1:1",
			"தானி 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (tam)", () => {
		assert.equal(p.parse("Ōciyā 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ஒசேயா 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ஓசியா 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ஓசேயா 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ஓசி 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ஓசே 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (tam)", () => {
		const samples = [
			"Ōciyā 1:1",
			"ஒசேயா 1:1",
			"ஓசியா 1:1",
			"ஓசேயா 1:1",
			"Hos 1:1",
			"ஓசி 1:1",
			"ஓசே 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (tam)", () => {
		assert.equal(p.parse("யோவேல் 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yōvēl 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("யோவே 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("யோயேல் 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (tam)", () => {
		const samples = [
			"யோவேல் 1:1",
			"Yōvēl 1:1",
			"Joel 1:1",
			"யோவே 1:1",
			"யோயேல் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (tam)", () => {
		assert.equal(p.parse("ஆமோஸ் 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Āmōs 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ஆமோ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (tam)", () => {
		const samples = [
			"ஆமோஸ் 1:1",
			"Amos 1:1",
			"Āmōs 1:1",
			"ஆமோ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (tam)", () => {
		assert.equal(p.parse("Opatiyā 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ஒபதியா 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ஒபதி 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ஒப 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (tam)", () => {
		const samples = [
			"Opatiyā 1:1",
			"ஒபதியா 1:1",
			"Obad 1:1",
			"ஒபதி 1:1",
			"ஒப 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (tam)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yōṉā 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("யோனா 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (tam)", () => {
		const samples = [
			"Jonah 1:1",
			"Yōṉā 1:1",
			"யோனா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (tam)", () => {
		assert.equal(p.parse("மீக்கா 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mīkā 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("மீகா 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("மீக் 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mic 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (tam)", () => {
		const samples = [
			"மீக்கா 1:1",
			"Mīkā 1:1",
			"மீகா 1:1",
			"மீக் 1:1",
			"Mic 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (tam)", () => {
		assert.equal(p.parse("நாகூம் 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nākūm 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("நாகூ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (tam)", () => {
		const samples = [
			"நாகூம் 1:1",
			"Nākūm 1:1",
			"நாகூ 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (tam)", () => {
		assert.equal(p.parse("அபக்கூக்கு 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Āpakūk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ஆபகூக் 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("அப 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ஆப 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (tam)", () => {
		const samples = [
			"அபக்கூக்கு 1:1",
			"Āpakūk 1:1",
			"ஆபகூக் 1:1",
			"Hab 1:1",
			"அப 1:1",
			"ஆப 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (tam)", () => {
		assert.equal(p.parse("Ceppaṉiyā 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("செப்பனியா 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zeph 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("செப் 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("செப்ப 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (tam)", () => {
		const samples = [
			"Ceppaṉiyā 1:1",
			"செப்பனியா 1:1",
			"Zeph 1:1",
			"செப் 1:1",
			"செப்ப 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (tam)", () => {
		assert.equal(p.parse("ஆகாய் 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Ākāy 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ஆகா 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (tam)", () => {
		const samples = [
			"ஆகாய் 1:1",
			"Ākāy 1:1",
			"Hag 1:1",
			"ஆகா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (tam)", () => {
		assert.equal(p.parse("செக்கரியா 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Cakariyā 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("சகரியா 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zech 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("சகரி 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("செக் 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (tam)", () => {
		const samples = [
			"செக்கரியா 1:1",
			"Cakariyā 1:1",
			"சகரியா 1:1",
			"Zech 1:1",
			"சகரி 1:1",
			"செக் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (tam)", () => {
		assert.equal(p.parse("எபிரேயம் 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malkiyā 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("மலாக்கி 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("மல்கியா 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("மல்கி 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("மலா 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (tam)", () => {
		const samples = [
			"எபிரேயம் 1:1",
			"Malkiyā 1:1",
			"மலாக்கி 1:1",
			"மல்கியா 1:1",
			"மல்கி 1:1",
			"Mal 1:1",
			"மலா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (tam)", () => {
		assert.equal(p.parse("மத்தேயு எழுதிய சுவிசேஷம் 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("மத்தேயு எழுதிய நற்செய்தி 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("மத்தேயு நற்செய்தி 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mattēyu Naṛceyti 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mattēyu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("மத்தேயு 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matt 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("மத் 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (tam)", () => {
		const samples = [
			"மத்தேயு எழுதிய சுவிசேஷம் 1:1",
			"மத்தேயு எழுதிய நற்செய்தி 1:1",
			"மத்தேயு நற்செய்தி 1:1",
			"Mattēyu Naṛceyti 1:1",
			"Mattēyu 1:1",
			"மத்தேயு 1:1",
			"Matt 1:1",
			"மத் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (tam)", () => {
		assert.equal(p.parse("லூக்கா எழுதிய சுவிசேஷம் 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("லூக்கா எழுதிய நற்செய்தி 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("லூக்கா நற்செய்தி 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lūkkā Naṛceyti 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("லூக்கா 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lūkkā 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("லூக் 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("லூ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (tam)", () => {
		const samples = [
			"லூக்கா எழுதிய சுவிசேஷம் 1:1",
			"லூக்கா எழுதிய நற்செய்தி 1:1",
			"லூக்கா நற்செய்தி 1:1",
			"Lūkkā Naṛceyti 1:1",
			"லூக்கா 1:1",
			"Lūkkā 1:1",
			"Luke 1:1",
			"லூக் 1:1",
			"லூ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (tam)", () => {
		assert.equal(p.parse("Yōvaṉ Eḻutiya Mutalāvatu Nirupam 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("யோவன் எழுதிய முதலாவது நிருபம் 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("யோவான் எழுதிய முதல் திருமுகம் 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("யோவான் எழுதிய முதலாம் கடிதம் 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("யோவான் முதல் திருமுகம் 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 அருளப்பர் 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 யோவான் 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yōvaṉ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 யோவா 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 யோ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("முதலாவது யோவான் 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("முதலாவது. யோவான் 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Mutalāvatu யோவான் 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("Mutalāvatu. யோவான் 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. யோவான் 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (tam)", () => {
		const samples = [
			"Yōvaṉ Eḻutiya Mutalāvatu Nirupam 1:1",
			"யோவன் எழுதிய முதலாவது நிருபம் 1:1",
			"யோவான் எழுதிய முதல் திருமுகம் 1:1",
			"யோவான் எழுதிய முதலாம் கடிதம் 1:1",
			"யோவான் முதல் திருமுகம் 1:1",
			"1 அருளப்பர் 1:1",
			"1 யோவான் 1:1",
			"1 Yōvaṉ 1:1",
			"1 யோவா 1:1",
			"1John 1:1",
			"1 யோ 1:1",
			"முதலாவது யோவான் 1:1",
			"முதலாவது. யோவான் 1:1",
			"Mutalāvatu யோவான் 1:1",
			"Mutalāvatu. யோவான் 1:1",
			"1. யோவான் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (tam)", () => {
		assert.equal(p.parse("Yōvaṉ Eḻutiya Iraṇṭāvatu Nirupam 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("யோவான் எழுதிய இரண்டாம் திருமுகம் 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("யோவன் எழுதிய இரண்டாவது நிருபம் 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("யோவான் எழுதிய இரண்டாம் கடிதம் 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("யோவான் இரண்டாம் திருமுகம் 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 அருளப்பர் 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 யோவான் 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yōvaṉ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 யோவா 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2John 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 யோ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("இரண்டாம யோவான் 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("இரண்டாம. யோவான் 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("இரண்டாவது யோவான் 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("இரண்டாவது. யோவான் 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Iraṇṭāvatu யோவான் 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("Iraṇṭāvatu. யோவான் 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. யோவான் 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (tam)", () => {
		const samples = [
			"Yōvaṉ Eḻutiya Iraṇṭāvatu Nirupam 1:1",
			"யோவான் எழுதிய இரண்டாம் திருமுகம் 1:1",
			"யோவன் எழுதிய இரண்டாவது நிருபம் 1:1",
			"யோவான் எழுதிய இரண்டாம் கடிதம் 1:1",
			"யோவான் இரண்டாம் திருமுகம் 1:1",
			"2 அருளப்பர் 1:1",
			"2 யோவான் 1:1",
			"2 Yōvaṉ 1:1",
			"2 யோவா 1:1",
			"2John 1:1",
			"2 யோ 1:1",
			"இரண்டாம யோவான் 1:1",
			"இரண்டாம. யோவான் 1:1",
			"இரண்டாவது யோவான் 1:1",
			"இரண்டாவது. யோவான் 1:1",
			"Iraṇṭāvatu யோவான் 1:1",
			"Iraṇṭāvatu. யோவான் 1:1",
			"2. யோவான் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (tam)", () => {
		assert.equal(p.parse("யோவான் எழுதிய முன்றாம் திருமுகம் 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Yōvaṉ Eḻutiya Mūṉṛāvatu Nirupam 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("யோவன் எழுதிய மூன்றாவது நிருபம் 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("யோவான் எழுதிய மூன்றாம் கடிதம் 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("யோவான் மூன்றாம் திருமுகம் 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 அருளப்பர் 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 யோவான் 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yōvaṉ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 யோவா 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3John 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 யோ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("முன்றாம் யோவான் 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("முன்றாம். யோவான் 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("மூன்றாவது யோவான் 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("மூன்றாவது. யோவான் 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Mūṉṛāvatu யோவான் 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("Mūṉṛāvatu. யோவான் 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. யோவான் 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (tam)", () => {
		const samples = [
			"யோவான் எழுதிய முன்றாம் திருமுகம் 1:1",
			"Yōvaṉ Eḻutiya Mūṉṛāvatu Nirupam 1:1",
			"யோவன் எழுதிய மூன்றாவது நிருபம் 1:1",
			"யோவான் எழுதிய மூன்றாம் கடிதம் 1:1",
			"யோவான் மூன்றாம் திருமுகம் 1:1",
			"3 அருளப்பர் 1:1",
			"3 யோவான் 1:1",
			"3 Yōvaṉ 1:1",
			"3 யோவா 1:1",
			"3John 1:1",
			"3 யோ 1:1",
			"முன்றாம் யோவான் 1:1",
			"முன்றாம். யோவான் 1:1",
			"மூன்றாவது யோவான் 1:1",
			"மூன்றாவது. யோவான் 1:1",
			"Mūṉṛāvatu யோவான் 1:1",
			"Mūṉṛāvatu. யோவான் 1:1",
			"3. யோவான் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (tam)", () => {
		assert.equal(p.parse("யோவான் எழுதிய சுவிசேஷம் 1:1").osis(), "John.1.1");
		assert.equal(p.parse("யோவான் எழுதிய நற்செய்தி 1:1").osis(), "John.1.1");
		assert.equal(p.parse("அருளப்பர் நற்செய்தி 1:1").osis(), "John.1.1");
		assert.equal(p.parse("யோவான் நற்செய்தி 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yōvāṉ Naṛceyti 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yōvāṉ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("யோவா 1:1").osis(), "John.1.1");
		assert.equal(p.parse("யோவான் 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (tam)", () => {
		const samples = [
			"யோவான் எழுதிய சுவிசேஷம் 1:1",
			"யோவான் எழுதிய நற்செய்தி 1:1",
			"அருளப்பர் நற்செய்தி 1:1",
			"யோவான் நற்செய்தி 1:1",
			"Yōvāṉ Naṛceyti 1:1",
			"Yōvāṉ 1:1",
			"John 1:1",
			"யோவா 1:1",
			"யோவான் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (tam)", () => {
		assert.equal(p.parse("அப்போஸ்தலருடைய நடபடிகள் 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("திருத்தூதர் பணிகள் 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Appōstalar Paṇi 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("அப்போஸ்தலர் பணி 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("அப்போஸ்தலர் 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("அப்போ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("அப் 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("திப 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (tam)", () => {
		const samples = [
			"அப்போஸ்தலருடைய நடபடிகள் 1:1",
			"திருத்தூதர் பணிகள் 1:1",
			"Appōstalar Paṇi 1:1",
			"அப்போஸ்தலர் பணி 1:1",
			"அப்போஸ்தலர் 1:1",
			"அப்போ 1:1",
			"Acts 1:1",
			"அப் 1:1",
			"திப 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (tam)", () => {
		assert.equal(p.parse("ரோமாபுரியாருக்கு எழுதிய கடிதம் 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("உரோமையருக்கு எழுதிய திருமுகம் 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Urōmarukku Eḻutiya Nirupam 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("உரோமருக்கு எழுதிய நிருபம் 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Urōmarukku 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("உரோமையர் 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ரோமர் 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("உரோ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (tam)", () => {
		const samples = [
			"ரோமாபுரியாருக்கு எழுதிய கடிதம் 1:1",
			"உரோமையருக்கு எழுதிய திருமுகம் 1:1",
			"Urōmarukku Eḻutiya Nirupam 1:1",
			"உரோமருக்கு எழுதிய நிருபம் 1:1",
			"Urōmarukku 1:1",
			"உரோமையர் 1:1",
			"ரோமர் 1:1",
			"Rom 1:1",
			"உரோ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (tam)", () => {
		assert.equal(p.parse("கொரிந்தியருக்கு எழுதிய இரண்டாவது திருமுகம் 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Korintiyarukku Eḻutiya Iraṇṭāvatu Nirupam 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("கொரிந்தியருக்கு எழுதிய இரண்டாம் திருமுகம் 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("கொரிந்தியருக்கு எழுதிய இரண்டாவது நிருபம் 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("கொரிந்தியருக்கு எழுதிய இரண்டாம் கடிதம் 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintiyarukku 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 கொரிந்தியர் 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 கொரி 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 கொ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (tam)", () => {
		const samples = [
			"கொரிந்தியருக்கு எழுதிய இரண்டாவது திருமுகம் 1:1",
			"Korintiyarukku Eḻutiya Iraṇṭāvatu Nirupam 1:1",
			"கொரிந்தியருக்கு எழுதிய இரண்டாம் திருமுகம் 1:1",
			"கொரிந்தியருக்கு எழுதிய இரண்டாவது நிருபம் 1:1",
			"கொரிந்தியருக்கு எழுதிய இரண்டாம் கடிதம் 1:1",
			"2 Korintiyarukku 1:1",
			"2 கொரிந்தியர் 1:1",
			"2 கொரி 1:1",
			"2 கொ 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (tam)", () => {
		assert.equal(p.parse("Korintiyarukku Eḻutiya Mutalāvatu Nirupam 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("கொரிந்தியருக்கு எழுதிய முதலாவது திருமுகம் 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("கொரிந்தியருக்கு எழுதிய முதலாவது நிருபம் 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("கொரிந்தியருக்கு எழுதிய முதல் திருமுகம் 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("கொரிந்தியருக்கு எழுதிய முதலாம் 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintiyarukku 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 கொரிந்தியர் 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 கொரி 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 கொ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (tam)", () => {
		const samples = [
			"Korintiyarukku Eḻutiya Mutalāvatu Nirupam 1:1",
			"கொரிந்தியருக்கு எழுதிய முதலாவது திருமுகம் 1:1",
			"கொரிந்தியருக்கு எழுதிய முதலாவது நிருபம் 1:1",
			"கொரிந்தியருக்கு எழுதிய முதல் திருமுகம் 1:1",
			"கொரிந்தியருக்கு எழுதிய முதலாம் 1:1",
			"1 Korintiyarukku 1:1",
			"1 கொரிந்தியர் 1:1",
			"1 கொரி 1:1",
			"1 கொ 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (tam)", () => {
		assert.equal(p.parse("கலாத்தியருக்கு எழுதிய திருமுகம் 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kalāttiyarukku Eḻutiya Nirupam 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("கலாத்தியருக்கு எழுதிய நிருபம் 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("கலாத்தியருக்கு எழுதிய கடிதம் 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Kalāttiyarukku 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("கலாத்தியர் 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("கலாத் 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("கலா 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (tam)", () => {
		const samples = [
			"கலாத்தியருக்கு எழுதிய திருமுகம் 1:1",
			"Kalāttiyarukku Eḻutiya Nirupam 1:1",
			"கலாத்தியருக்கு எழுதிய நிருபம் 1:1",
			"கலாத்தியருக்கு எழுதிய கடிதம் 1:1",
			"Kalāttiyarukku 1:1",
			"கலாத்தியர் 1:1",
			"கலாத் 1:1",
			"Gal 1:1",
			"கலா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (tam)", () => {
		assert.equal(p.parse("எபேசியருக்கு எழுதிய திருமுகம் 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epēciyarukku Eḻutiya Nirupam 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("எபேசியருக்கு எழுதிய நிருபம் 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("எபேசியருக்கு எழுதிய கடிதம் 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Epēciyarukku 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("எபேசியர் 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("எபேசி 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("எபே 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (tam)", () => {
		const samples = [
			"எபேசியருக்கு எழுதிய திருமுகம் 1:1",
			"Epēciyarukku Eḻutiya Nirupam 1:1",
			"எபேசியருக்கு எழுதிய நிருபம் 1:1",
			"எபேசியருக்கு எழுதிய கடிதம் 1:1",
			"Epēciyarukku 1:1",
			"எபேசியர் 1:1",
			"எபேசி 1:1",
			"Eph 1:1",
			"எபே 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (tam)", () => {
		assert.equal(p.parse("பிலிப்பியருக்கு எழுதிய திருமுகம் 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pilippiyarukku Eḻutiya Nirupam 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("பிலிப்பியருக்கு எழுதிய நிருபம் 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("பிலிப்பியருக்கு எழுதிய கடிதம் 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Pilippiyarukku 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("பிலிப்பியர் 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("பிலிப் 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Phil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("பிலி 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (tam)", () => {
		const samples = [
			"பிலிப்பியருக்கு எழுதிய திருமுகம் 1:1",
			"Pilippiyarukku Eḻutiya Nirupam 1:1",
			"பிலிப்பியருக்கு எழுதிய நிருபம் 1:1",
			"பிலிப்பியருக்கு எழுதிய கடிதம் 1:1",
			"Pilippiyarukku 1:1",
			"பிலிப்பியர் 1:1",
			"பிலிப் 1:1",
			"Phil 1:1",
			"பிலி 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (tam)", () => {
		assert.equal(p.parse("கொலோசையருக்கு எழுதிய திருமுகம் 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolōceyarukku Eḻutiya Nirupam 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("கொலோசெயருக்கு எழுதிய நிருபம் 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("கொலோசெயருக்கு எழுதிய கடிதம் 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolōceyarukku 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("கொலோசெயர் 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("கொலோசையர் 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("கொலோ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("கொலோசேயர் 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (tam)", () => {
		const samples = [
			"கொலோசையருக்கு எழுதிய திருமுகம் 1:1",
			"Kolōceyarukku Eḻutiya Nirupam 1:1",
			"கொலோசெயருக்கு எழுதிய நிருபம் 1:1",
			"கொலோசெயருக்கு எழுதிய கடிதம் 1:1",
			"Kolōceyarukku 1:1",
			"கொலோசெயர் 1:1",
			"கொலோசையர் 1:1",
			"கொலோ 1:1",
			"Col 1:1",
			"கொலோசேயர் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (tam)", () => {
		assert.equal(p.parse("Tecalōṉikkiyarukku Eḻutiya Iraṇṭāvatu Nirupam 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("தெசலோனிக்கருக்கு எழுதிய இரண்டாவது திருமுகம் 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("தெசலோனிக்கியருக்கு எழுதிய இரண்டாவது நிருபம் 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("தெசலோனிக்கருக்கு எழுதிய இரண்டாம் திருமுகம் 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("தெசலோனிக்கேயருக்கு எழுதிய இரண்டாம் கடிதம் 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tecalōṉikkiyarukku 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 தெசலோனிக்கேயர் 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 தெசலோனிக்கர் 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 தெசலோ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Thess 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 தெச 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (tam)", () => {
		const samples = [
			"Tecalōṉikkiyarukku Eḻutiya Iraṇṭāvatu Nirupam 1:1",
			"தெசலோனிக்கருக்கு எழுதிய இரண்டாவது திருமுகம் 1:1",
			"தெசலோனிக்கியருக்கு எழுதிய இரண்டாவது நிருபம் 1:1",
			"தெசலோனிக்கருக்கு எழுதிய இரண்டாம் திருமுகம் 1:1",
			"தெசலோனிக்கேயருக்கு எழுதிய இரண்டாம் கடிதம் 1:1",
			"2 Tecalōṉikkiyarukku 1:1",
			"2 தெசலோனிக்கேயர் 1:1",
			"2 தெசலோனிக்கர் 1:1",
			"2 தெசலோ 1:1",
			"2Thess 1:1",
			"2 தெச 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (tam)", () => {
		assert.equal(p.parse("Tecalōṉikkiyarukku Eḻutiya Mutalāvatu Nirupam 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("தெசலோனிக்கியருக்கு எழுதிய முதலாவது நிருபம் 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("தெசலோனிக்கேயருக்கு எழுதிய முதலாம் கடிதம் 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("தெசலோனிக்கருக்கு எழுதிய முதல் திருமுகம் 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tecalōṉikkiyarukku 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 தெசலோனிக்கேயர் 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 தெசலோனிக்கர் 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 தெசலோ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Thess 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 தெச 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (tam)", () => {
		const samples = [
			"Tecalōṉikkiyarukku Eḻutiya Mutalāvatu Nirupam 1:1",
			"தெசலோனிக்கியருக்கு எழுதிய முதலாவது நிருபம் 1:1",
			"தெசலோனிக்கேயருக்கு எழுதிய முதலாம் கடிதம் 1:1",
			"தெசலோனிக்கருக்கு எழுதிய முதல் திருமுகம் 1:1",
			"1 Tecalōṉikkiyarukku 1:1",
			"1 தெசலோனிக்கேயர் 1:1",
			"1 தெசலோனிக்கர் 1:1",
			"1 தெசலோ 1:1",
			"1Thess 1:1",
			"1 தெச 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (tam)", () => {
		assert.equal(p.parse("திமொத்தேயுவுக்கு எழுதிய இரண்டாம் திருமுகம் 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("திமோத்தேயுவுக்கு எழுதிய இரண்டாம் திருமுகம் 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Tīmōttēyuvukku Eḻutiya Iraṇṭāvatu Nirupam 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("தீமோத்தேயுவுக்கு எழுதிய இரண்டாவது நிருபம் 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("தீமோத்தேயுவுக்கு எழுதிய இரண்டாம் கடிதம் 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tīmōttēyuvukku 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 திமொத்தேயு 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 தீமோத்தேயு 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 தீமோத் 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 திமொ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 தீமோ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (tam)", () => {
		const samples = [
			"திமொத்தேயுவுக்கு எழுதிய இரண்டாம் திருமுகம் 1:1",
			"திமோத்தேயுவுக்கு எழுதிய இரண்டாம் திருமுகம் 1:1",
			"Tīmōttēyuvukku Eḻutiya Iraṇṭāvatu Nirupam 1:1",
			"தீமோத்தேயுவுக்கு எழுதிய இரண்டாவது நிருபம் 1:1",
			"தீமோத்தேயுவுக்கு எழுதிய இரண்டாம் கடிதம் 1:1",
			"2 Tīmōttēyuvukku 1:1",
			"2 திமொத்தேயு 1:1",
			"2 தீமோத்தேயு 1:1",
			"2 தீமோத் 1:1",
			"2 திமொ 1:1",
			"2Tim 1:1",
			"2 தீமோ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (tam)", () => {
		assert.equal(p.parse("Tīmōttēyuvukku Eḻutiya Mutalāvatu Nirupam 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("தீமோத்தேயுவுக்கு எழுதிய முதலாவது நிருபம் 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("திமொத்தேயுவுக்கு எழுதிய முதல் திருமுகம் 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("திமோத்தேயுவுக்கு எழுதிய முதல் திருமுகம் 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("தீமோத்தேயுவுக்கு எழுதிய முதலாம் கடிதம் 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tīmōttēyuvukku 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 திமொத்தேயு 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 தீமோத்தேயு 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 தீமோத் 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 திமொ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 தீமோ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (tam)", () => {
		const samples = [
			"Tīmōttēyuvukku Eḻutiya Mutalāvatu Nirupam 1:1",
			"தீமோத்தேயுவுக்கு எழுதிய முதலாவது நிருபம் 1:1",
			"திமொத்தேயுவுக்கு எழுதிய முதல் திருமுகம் 1:1",
			"திமோத்தேயுவுக்கு எழுதிய முதல் திருமுகம் 1:1",
			"தீமோத்தேயுவுக்கு எழுதிய முதலாம் கடிதம் 1:1",
			"1 Tīmōttēyuvukku 1:1",
			"1 திமொத்தேயு 1:1",
			"1 தீமோத்தேயு 1:1",
			"1 தீமோத் 1:1",
			"1 திமொ 1:1",
			"1Tim 1:1",
			"1 தீமோ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (tam)", () => {
		assert.equal(p.parse("தீத்துவுக்கு எழுதிய திருமுகம் 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("தீத்துக்கு எழுதிய திருமுகம் 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("தீத்துவுக்கு எழுதிய நிருபம் 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tīttuvukku Eḻutiya Nirupam 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("தீத்துவுக்கு எழுதிய கடிதம் 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tīttuvukku 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("தீத்து 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("தீத் 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (tam)", () => {
		const samples = [
			"தீத்துவுக்கு எழுதிய திருமுகம் 1:1",
			"தீத்துக்கு எழுதிய திருமுகம் 1:1",
			"தீத்துவுக்கு எழுதிய நிருபம் 1:1",
			"Tīttuvukku Eḻutiya Nirupam 1:1",
			"தீத்துவுக்கு எழுதிய கடிதம் 1:1",
			"Tīttuvukku 1:1",
			"தீத்து 1:1",
			"Titus 1:1",
			"தீத் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (tam)", () => {
		assert.equal(p.parse("பிலமோனுக்கு எழுதிய திருமுகம் 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pilēmōṉukku Eḻutiya Nirupam 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("பிலேமோனுக்கு எழுதிய நிருபம் 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("பிலேமோனுக்கு எழுதிய கடிதம் 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Pilēmōṉukku 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("பிலேமோன் 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("பிலமோன் 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phlm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("பிலே 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("பில 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (tam)", () => {
		const samples = [
			"பிலமோனுக்கு எழுதிய திருமுகம் 1:1",
			"Pilēmōṉukku Eḻutiya Nirupam 1:1",
			"பிலேமோனுக்கு எழுதிய நிருபம் 1:1",
			"பிலேமோனுக்கு எழுதிய கடிதம் 1:1",
			"Pilēmōṉukku 1:1",
			"பிலேமோன் 1:1",
			"பிலமோன் 1:1",
			"Phlm 1:1",
			"பிலே 1:1",
			"பில 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (tam)", () => {
		assert.equal(p.parse("எபிரேயருக்கு எழுதிய திருமுகம் 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Epireyarukku Eḻutiya Nirupam 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("எபிரெயருக்கு எழுதிய நிருபம் 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("எபிரேயருக்கு எழுதிய கடிதம் 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Epireyarukku 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("எபிரேயர் 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("எபிரே 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("எபி 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("எபிரெயர் 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (tam)", () => {
		const samples = [
			"எபிரேயருக்கு எழுதிய திருமுகம் 1:1",
			"Epireyarukku Eḻutiya Nirupam 1:1",
			"எபிரெயருக்கு எழுதிய நிருபம் 1:1",
			"எபிரேயருக்கு எழுதிய கடிதம் 1:1",
			"Epireyarukku 1:1",
			"எபிரேயர் 1:1",
			"எபிரே 1:1",
			"Heb 1:1",
			"எபி 1:1",
			"எபிரெயர் 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (tam)", () => {
		assert.equal(p.parse("யாக்கோபு எழுதிய திருமுகம் 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yākkōpu Eḻutiya Nirupam 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("யாக்கோபு எழுதிய நிருபம் 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("யாக்கோபு எழுதிய கடிதம் 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("யாகப்பர் திருமுகம் 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("யாக்கோபு திருமுகம் 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("யாக்கோபு 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yākkōpu 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("யாக் 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (tam)", () => {
		const samples = [
			"யாக்கோபு எழுதிய திருமுகம் 1:1",
			"Yākkōpu Eḻutiya Nirupam 1:1",
			"யாக்கோபு எழுதிய நிருபம் 1:1",
			"யாக்கோபு எழுதிய கடிதம் 1:1",
			"யாகப்பர் திருமுகம் 1:1",
			"யாக்கோபு திருமுகம் 1:1",
			"யாக்கோபு 1:1",
			"Yākkōpu 1:1",
			"யாக் 1:1",
			"Jas 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (tam)", () => {
		assert.equal(p.parse("Pēturu Eḻutiya Iraṇṭāvatu Nirupam 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("பேதுரு எழுதிய இரண்டாம் திருமுகம் 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("பேதுரு எழுதிய இரண்டாவது நிருபம் 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("பேதுரு எழுதிய இரண்டாம் கடிதம் 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("பேதுரு இரண்டாம் திருமுகம் 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 இராயப்பர் 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pēturu 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 பேதுரு 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 பேது 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (tam)", () => {
		const samples = [
			"Pēturu Eḻutiya Iraṇṭāvatu Nirupam 1:1",
			"பேதுரு எழுதிய இரண்டாம் திருமுகம் 1:1",
			"பேதுரு எழுதிய இரண்டாவது நிருபம் 1:1",
			"பேதுரு எழுதிய இரண்டாம் கடிதம் 1:1",
			"பேதுரு இரண்டாம் திருமுகம் 1:1",
			"2 இராயப்பர் 1:1",
			"2 Pēturu 1:1",
			"2 பேதுரு 1:1",
			"2 பேது 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (tam)", () => {
		assert.equal(p.parse("Pēturu Eḻutiya Mutalāvatu Nirupam 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("பேதுரு எழுதிய முதலாவது நிருபம் 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("பேதுரு எழுதிய முதல் திருமுகம் 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("பேதுரு எழுதிய முதலாம் கடிதம் 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("பேதுரு முதல் திருமுகம் 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 இராயப்பர் 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pēturu 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 பேதுரு 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 பேது 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (tam)", () => {
		const samples = [
			"Pēturu Eḻutiya Mutalāvatu Nirupam 1:1",
			"பேதுரு எழுதிய முதலாவது நிருபம் 1:1",
			"பேதுரு எழுதிய முதல் திருமுகம் 1:1",
			"பேதுரு எழுதிய முதலாம் கடிதம் 1:1",
			"பேதுரு முதல் திருமுகம் 1:1",
			"1 இராயப்பர் 1:1",
			"1 Pēturu 1:1",
			"1 பேதுரு 1:1",
			"1 பேது 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (tam)", () => {
		assert.equal(p.parse("Yūtā Eḻutiya Nirupam 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("யூதா எழுதிய நிருபம் 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("யூதா எழுதிய கடிதம் 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("யூதா திருமுகம் 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jude 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yūtā 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("யூதா 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (tam)", () => {
		const samples = [
			"Yūtā Eḻutiya Nirupam 1:1",
			"யூதா எழுதிய நிருபம் 1:1",
			"யூதா எழுதிய கடிதம் 1:1",
			"யூதா திருமுகம் 1:1",
			"Jude 1:1",
			"Yūtā 1:1",
			"யூதா 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (tam)", () => {
		assert.equal(p.parse("தொபியாசு ஆகமம் 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("தோபித்து 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("தோபி 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (tam)", () => {
		const samples = [
			"தொபியாசு ஆகமம் 1:1",
			"தோபித்து 1:1",
			"தோபி 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (tam)", () => {
		assert.equal(p.parse("யூதித்து 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("யூதி 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (tam)", () => {
		const samples = [
			"யூதித்து 1:1",
			"யூதி 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (tam)", () => {
		assert.equal(p.parse("பாரூக்கு 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("பாரூ 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (tam)", () => {
		const samples = [
			"பாரூக்கு 1:1",
			"பாரூ 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (tam)", () => {
		assert.equal(p.parse("சூசன்னா 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Sus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (tam)", () => {
		const samples = [
			"சூசன்னா 1:1",
			"Sus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (tam)", () => {
		assert.equal(p.parse("2 மக்கபேயர் 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 மக் 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Macc 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (tam)", () => {
		const samples = [
			"2 மக்கபேயர் 1:1",
			"2 மக் 1:1",
			"2Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3Macc (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3Macc (tam)", () => {
		assert.equal(p.parse("3 மக்கபேயர் 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3 மக் 1:1").osis(), "3Macc.1.1");
		assert.equal(p.parse("3Macc 1:1").osis(), "3Macc.1.1");
	});
	it("should report the position of the whole reference: 3Macc (tam)", () => {
		const samples = [
			"3 மக்கபேயர் 1:1",
			"3 மக் 1:1",
			"3Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 4Macc (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 4Macc (tam)", () => {
		assert.equal(p.parse("4 மக்கபேயர் 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4 மக் 1:1").osis(), "4Macc.1.1");
		assert.equal(p.parse("4Macc 1:1").osis(), "4Macc.1.1");
	});
	it("should report the position of the whole reference: 4Macc (tam)", () => {
		const samples = [
			"4 மக்கபேயர் 1:1",
			"4 மக் 1:1",
			"4Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (tam)", () => {
		assert.equal(p.parse("1 மக்கபேயர் 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 மக் 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Macc 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (tam)", () => {
		const samples = [
			"1 மக்கபேயர் 1:1",
			"1 மக் 1:1",
			"1Macc 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John,Josh,Joel,Jonah (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John,Josh,Joel,Jonah (tam)", () => {
		assert.equal(p.parse("யோ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John,Josh,Joel,Jonah (tam)", () => {
		const samples = [
			"யோ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (tam)", () => {
		assert.equal(p.parse("Titus 1:1 to 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Matt 1to2").osis(), "Matt.1-Matt.2");
		assert.equal(p.parse("Phlm 2 to 3").osis(), "Phlm.1.2-Phlm.1.3");
	});
});
describe("Parser helper should handle chapters (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (tam)", () => {
		assert.equal(p.parse("Titus 1:1, அதிகாரம் 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 அதிகாரம் 6").osis(), "Matt.3.4,Matt.6");
		assert.equal(p.parse("Titus 1:1, அதி 2").osis(), "Titus.1.1,Titus.2");
		assert.equal(p.parse("Matt 3:4 அதி 6").osis(), "Matt.3.4,Matt.6");
	});
});
describe("Parser helper should handle verses (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle verses (tam)", () => {
		assert.equal(p.parse("Exod 1:1 verse 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm verse 6").osis(), "Phlm.1.6");
	});
});
describe("Parser helper should handle 'and' (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'and' (tam)", () => {
		assert.equal(p.parse("Exod 1:1 மற்றும் 3").osis(), "Exod.1.1,Exod.1.3");
		assert.equal(p.parse("Phlm 2 மற்றும் 6").osis(), "Phlm.1.2,Phlm.1.6");
	});
});
describe("Parser helper should handle titles (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle titles (tam)", () => {
		assert.equal(p.parse("Ps 3 title, 4:2, 5:title").osis(), "Ps.3.1,Ps.4.2,Ps.5.1");
	});
});
describe("Parser helper should handle 'ff' (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (tam)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle translations (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (tam)", () => {
		assert.deepEqual(p.parse("Lev 1 (ERV)").osis_and_translations(), [["Lev.1","ERV"]]);
	});
});
describe("Parser helper should handle book ranges (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (tam)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yōvaṉ Eḻutiya Mutalāvatu Nirupam to யோவான் எழுதிய முன்றாம் திருமுகம்").osis(), "1John.1-3John.1");
	});
});
describe("Parser helper should handle boundaries (tam)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle boundaries (tam)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("—Matt—").osis(), "Matt.1-Matt.28");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
		assert.equal(p.parse("“Matt 1:1”").osis(), "Matt.1.1");
	});
});
