import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/div.js";

describe("Localized book Gen (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (div)", () => {
		assert.equal(p.parse("ފެށުން 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (div)", () => {
		const samples = [
			"ފެށުން 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (div)", () => {
		assert.equal(p.parse("ނެރުއްވުން 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (div)", () => {
		const samples = [
			"ނެރުއްވުން 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (div)", () => {
		assert.equal(p.parse("ހާމަކޮށްދެއްވުންތަކެއް 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (div)", () => {
		const samples = [
			"ހާމަކޮށްދެއްވުންތަކެއް 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (div)", () => {
		assert.equal(p.parse("ރާޢޫތު 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (div)", () => {
		const samples = [
			"ރާޢޫތު 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (div)", () => {
		assert.equal(p.parse("1 ޞަމޫއީލް 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (div)", () => {
		const samples = [
			"1 ޞަމޫއީލް 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (div)", () => {
		assert.equal(p.parse("2 ޞަމޫއީލް 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (div)", () => {
		const samples = [
			"2 ޞަމޫއީލް 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (div)", () => {
		assert.equal(p.parse("ހަރުބަސްތައް 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (div)", () => {
		const samples = [
			"ހަރުބަސްތައް 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (div)", () => {
		assert.equal(p.parse("ޔޫނުސް 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (div)", () => {
		const samples = [
			"ޔޫނުސް 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (div)", () => {
		assert.equal(p.parse("މައްތާ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (div)", () => {
		const samples = [
			"މައްތާ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (div)", () => {
		assert.equal(p.parse("މަރުކުސް 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (div)", () => {
		const samples = [
			"މަރުކުސް 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (div)", () => {
		assert.equal(p.parse("ލޫކާސް 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (div)", () => {
		const samples = [
			"ލޫކާސް 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (div)", () => {
		assert.equal(p.parse("ޔޫޙަންނާގެ ފުރަތަމަ ސިޓީ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (div)", () => {
		const samples = [
			"ޔޫޙަންނާގެ ފުރަތަމަ ސިޓީ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (div)", () => {
		assert.equal(p.parse("ޔޫޙަންނާގެ ދެވަނަ ސިޓީ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (div)", () => {
		const samples = [
			"ޔޫޙަންނާގެ ދެވަނަ ސިޓީ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (div)", () => {
		assert.equal(p.parse("ޔޫޙަންނާގެ ތިންވަނަ ސިޓީ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (div)", () => {
		const samples = [
			"ޔޫޙަންނާގެ ތިންވަނަ ސިޓީ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (div)", () => {
		assert.equal(p.parse("ޔޫޙަންނާ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (div)", () => {
		const samples = [
			"ޔޫޙަންނާ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (div)", () => {
		assert.equal(p.parse("މަންދޫބުންގެ މަސައްކަތް 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (div)", () => {
		const samples = [
			"މަންދޫބުންގެ މަސައްކަތް 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (div)", () => {
		assert.equal(p.parse("ކުލޫއްސީގެ މަސީޙީންނަށް ސިޓީ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (div)", () => {
		const samples = [
			"ކުލޫއްސީގެ މަސީޙީންނަށް ސިޓީ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (div)", () => {
		assert.equal(p.parse("ގަލާތިޔާގެ މަސީޙީންނަށް ސިޓީ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (div)", () => {
		const samples = [
			"ގަލާތިޔާގެ މަސީޙީންނަށް ސިޓީ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (div)", () => {
		assert.equal(p.parse("އެފޭސުސްގެ މަސީޙީންނަށް ސިޓީ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (div)", () => {
		const samples = [
			"އެފޭސުސްގެ މަސީޙީންނަށް ސިޓީ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (div)", () => {
		assert.equal(p.parse("ފިލިއްޕީގެ މަސީޙީންނަށް ސިޓީ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (div)", () => {
		const samples = [
			"ފިލިއްޕީގެ މަސީޙީންނަށް ސިޓީ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (div)", () => {
		assert.equal(p.parse("ތިސަލޯނިކާގެ މަސީޙީންނަށް ފުރަތަމަ ސިޓީ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (div)", () => {
		const samples = [
			"ތިސަލޯނިކާގެ މަސީޙީންނަށް ފުރަތަމަ ސިޓީ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (div)", () => {
		assert.equal(p.parse("ތިސަލޯނިކާގެ މަސީޙީންނަށް ދެވަނަ ސިޓީ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (div)", () => {
		const samples = [
			"ތިސަލޯނިކާގެ މަސީޙީންނަށް ދެވަނަ ސިޓީ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (div)", () => {
		assert.equal(p.parse("ތިމޮތީއަށް ފުރަތަމަ ސިޓީ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (div)", () => {
		const samples = [
			"ތިމޮތީއަށް ފުރަތަމަ ސިޓީ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (div)", () => {
		assert.equal(p.parse("ތިމޮތީއަށް ދެވަނަ ސިޓީ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (div)", () => {
		const samples = [
			"ތިމޮތީއަށް ދެވަނަ ސިޓީ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (div)", () => {
		assert.equal(p.parse("ތީތުސްއަށް ސިޓީ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (div)", () => {
		const samples = [
			"ތީތުސްއަށް ސިޓީ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (div)", () => {
		assert.equal(p.parse("ފިލަމެންއަށް ސިޓީ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (div)", () => {
		const samples = [
			"ފިލަމެންއަށް ސިޓީ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (div)", () => {
		assert.equal(p.parse("ޢިބްރާނީންނަށް ސިޓީ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (div)", () => {
		const samples = [
			"ޢިބްރާނީންނަށް ސިޓީ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (div)", () => {
		assert.equal(p.parse("ޔާމިޒުގެ ސިޓީ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (div)", () => {
		const samples = [
			"ޔާމިޒުގެ ސިޓީ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (div)", () => {
		assert.equal(p.parse("ޕަތަރަސްގެ ފުރަތަމަ ސިޓީ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (div)", () => {
		const samples = [
			"ޕަތަރަސްގެ ފުރަތަމަ ސިޓީ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (div)", () => {
		assert.equal(p.parse("ޕަތަރަސްގެ ދެވަނަ ސިޓީ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (div)", () => {
		const samples = [
			"ޕަތަރަސްގެ ދެވަނަ ސިޓީ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (div)", () => {
		assert.equal(p.parse("ޔަހޫޛާގެ ސިޓީ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (div)", () => {
		const samples = [
			"ޔަހޫޛާގެ ސިޓީ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (div)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (div)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ޔޫޙަންނާގެ ފުރަތަމަ ސިޓީ - ޔޫޙަންނާގެ ތިންވަނަ ސިޓީ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ޔޫޙަންނާގެ ފުރަތަމަ ސިޓީ – ޔޫޙަންނާގެ ތިންވަނަ ސިޓީ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ޔޫޙަންނާގެ ފުރަތަމަ ސިޓީ — ޔޫޙަންނާގެ ތިންވަނަ ސިޓީ").osis(), "1John.1-3John.1");
	});
});
