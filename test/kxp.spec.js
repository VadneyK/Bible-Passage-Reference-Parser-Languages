import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kxp.js";

describe("Localized book Rev (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kxp)", () => {
		assert.equal(p.parse("પ્રકટીકરણ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("પ્રકટી. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kxp)", () => {
		const samples = [
			"પ્રકટીકરણ 1:1",
			"પ્રકટી. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kxp)", () => {
		assert.equal(p.parse("માથ્થી 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kxp)", () => {
		const samples = [
			"માથ્થી 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kxp)", () => {
		assert.equal(p.parse("માર્ક 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kxp)", () => {
		const samples = [
			"માર્ક 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kxp)", () => {
		assert.equal(p.parse("લૂક 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kxp)", () => {
		const samples = [
			"લૂક 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kxp)", () => {
		assert.equal(p.parse("1 યોહાન 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 યોહ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. યોહાન 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. યોહ. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kxp)", () => {
		const samples = [
			"1 યોહાન 1:1",
			"1 યોહ. 1:1",
			"1. યોહાન 1:1",
			"1. યોહ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kxp)", () => {
		assert.equal(p.parse("2 યોહાન 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 યોહ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. યોહાન 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. યોહ. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kxp)", () => {
		const samples = [
			"2 યોહાન 1:1",
			"2 યોહ. 1:1",
			"2. યોહાન 1:1",
			"2. યોહ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kxp)", () => {
		assert.equal(p.parse("3 યોહાન 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 યોહ. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. યોહાન 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. યોહ. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kxp)", () => {
		const samples = [
			"3 યોહાન 1:1",
			"3 યોહ. 1:1",
			"3. યોહાન 1:1",
			"3. યોહ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kxp)", () => {
		assert.equal(p.parse("યોહાન 1:1").osis(), "John.1.1");
		assert.equal(p.parse("યોહ. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kxp)", () => {
		const samples = [
			"યોહાન 1:1",
			"યોહ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kxp)", () => {
		assert.equal(p.parse("પ્રેરિતોનાં કૃત્યો 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("પ્રે.કૃ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kxp)", () => {
		const samples = [
			"પ્રેરિતોનાં કૃત્યો 1:1",
			"પ્રે.કૃ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kxp)", () => {
		assert.equal(p.parse("રોમનોને પત્ર 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("રોમ. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kxp)", () => {
		const samples = [
			"રોમનોને પત્ર 1:1",
			"રોમ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kxp)", () => {
		assert.equal(p.parse("1 કરિંથીઓને પત્ર 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 કરિં. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. કરિંથીઓને પત્ર 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. કરિં. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kxp)", () => {
		const samples = [
			"1 કરિંથીઓને પત્ર 1:1",
			"1 કરિં. 1:1",
			"1. કરિંથીઓને પત્ર 1:1",
			"1. કરિં. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kxp)", () => {
		assert.equal(p.parse("2 કરિંથીઓને પત્ર 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 કરિં. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. કરિંથીઓને પત્ર 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. કરિં. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kxp)", () => {
		const samples = [
			"2 કરિંથીઓને પત્ર 1:1",
			"2 કરિં. 1:1",
			"2. કરિંથીઓને પત્ર 1:1",
			"2. કરિં. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kxp)", () => {
		assert.equal(p.parse("કલોસ્સીઓને પત્ર 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("કલો. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kxp)", () => {
		const samples = [
			"કલોસ્સીઓને પત્ર 1:1",
			"કલો. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kxp)", () => {
		assert.equal(p.parse("ગલાતીઓને પત્ર 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ગલા. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kxp)", () => {
		const samples = [
			"ગલાતીઓને પત્ર 1:1",
			"ગલા. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kxp)", () => {
		assert.equal(p.parse("એફેસીઓને પત્ર 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("એફે. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kxp)", () => {
		const samples = [
			"એફેસીઓને પત્ર 1:1",
			"એફે. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kxp)", () => {
		assert.equal(p.parse("ફિલિપ્પીઓને પત્ર 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ફિલિ. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kxp)", () => {
		const samples = [
			"ફિલિપ્પીઓને પત્ર 1:1",
			"ફિલિ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kxp)", () => {
		assert.equal(p.parse("1 થેસ્સાલોનિકીઓને પત્ર 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 થેસ્સ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. થેસ્સાલોનિકીઓને પત્ર 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. થેસ્સ. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kxp)", () => {
		const samples = [
			"1 થેસ્સાલોનિકીઓને પત્ર 1:1",
			"1 થેસ્સ. 1:1",
			"1. થેસ્સાલોનિકીઓને પત્ર 1:1",
			"1. થેસ્સ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kxp)", () => {
		assert.equal(p.parse("2 થેસ્સાલોનિકીઓને પત્ર 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 થેસ્સ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. થેસ્સાલોનિકીઓને પત્ર 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. થેસ્સ. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kxp)", () => {
		const samples = [
			"2 થેસ્સાલોનિકીઓને પત્ર 1:1",
			"2 થેસ્સ. 1:1",
			"2. થેસ્સાલોનિકીઓને પત્ર 1:1",
			"2. થેસ્સ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kxp)", () => {
		assert.equal(p.parse("1 તિમોથીને પત્ર 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 તિમો. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. તિમોથીને પત્ર 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. તિમો. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kxp)", () => {
		const samples = [
			"1 તિમોથીને પત્ર 1:1",
			"1 તિમો. 1:1",
			"1. તિમોથીને પત્ર 1:1",
			"1. તિમો. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kxp)", () => {
		assert.equal(p.parse("2 તિમોથીને પત્ર 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 તિમો. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. તિમોથીને પત્ર 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. તિમો. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kxp)", () => {
		const samples = [
			"2 તિમોથીને પત્ર 1:1",
			"2 તિમો. 1:1",
			"2. તિમોથીને પત્ર 1:1",
			"2. તિમો. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kxp)", () => {
		assert.equal(p.parse("તિતસને પત્ર 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kxp)", () => {
		const samples = [
			"તિતસને પત્ર 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kxp)", () => {
		assert.equal(p.parse("ફીલેમોન ને પત્ર 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ફીલે. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kxp)", () => {
		const samples = [
			"ફીલેમોન ને પત્ર 1:1",
			"ફીલે. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kxp)", () => {
		assert.equal(p.parse("હિબ્રૂઓને પત્ર 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("હિબ્રૂ. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kxp)", () => {
		const samples = [
			"હિબ્રૂઓને પત્ર 1:1",
			"હિબ્રૂ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kxp)", () => {
		assert.equal(p.parse("યાકૂબનો પત્ર 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("યાકૂ. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kxp)", () => {
		const samples = [
			"યાકૂબનો પત્ર 1:1",
			"યાકૂ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kxp)", () => {
		assert.equal(p.parse("1 પિતરનો પત્ર 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 પિત. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. પિતરનો પત્ર 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. પિત. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kxp)", () => {
		const samples = [
			"1 પિતરનો પત્ર 1:1",
			"1 પિત. 1:1",
			"1. પિતરનો પત્ર 1:1",
			"1. પિત. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kxp)", () => {
		assert.equal(p.parse("2 પિતરનો પત્ર 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 પિત. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. પિતરનો પત્ર 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. પિત. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kxp)", () => {
		const samples = [
			"2 પિતરનો પત્ર 1:1",
			"2 પિત. 1:1",
			"2. પિતરનો પત્ર 1:1",
			"2. પિત. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kxp)", () => {
		assert.equal(p.parse("યહૂદાનો પત્ર 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("યહૂ. 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kxp)", () => {
		const samples = [
			"યહૂદાનો પત્ર 1:1",
			"યહૂ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (kxp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kxp)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 યોહાન - 3 યોહાન").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 યોહાન – 3 યોહાન").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 યોહાન — 3 યોહાન").osis(), "1John.1-3John.1");
	});
});
