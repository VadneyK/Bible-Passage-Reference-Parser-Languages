import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gas.js";

describe("Localized book Rev (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gas)", () => {
		assert.equal(p.parse("પ્રકટીકરણ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("પ્રકા. 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gas)", () => {
		const samples = [
			"પ્રકટીકરણ 1:1",
			"પ્રકા. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gas)", () => {
		assert.equal(p.parse("મત્તિ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gas)", () => {
		const samples = [
			"મત્તિ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gas)", () => {
		assert.equal(p.parse("માર્ક 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("મર. 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gas)", () => {
		const samples = [
			"માર્ક 1:1",
			"મર. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gas)", () => {
		assert.equal(p.parse("લુક. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("લુક 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gas)", () => {
		const samples = [
			"લુક. 1:1",
			"લુક 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gas)", () => {
		assert.equal(p.parse("1 યોહાન 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 યૂહ. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. યોહાન 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. યૂહ. 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gas)", () => {
		const samples = [
			"1 યોહાન 1:1",
			"1 યૂહ. 1:1",
			"1. યોહાન 1:1",
			"1. યૂહ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gas)", () => {
		assert.equal(p.parse("2 યોહાન 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 યૂહ. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. યોહાન 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. યૂહ. 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gas)", () => {
		const samples = [
			"2 યોહાન 1:1",
			"2 યૂહ. 1:1",
			"2. યોહાન 1:1",
			"2. યૂહ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gas)", () => {
		assert.equal(p.parse("3 યોહાન 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 યૂહ. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. યોહાન 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. યૂહ. 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gas)", () => {
		const samples = [
			"3 યોહાન 1:1",
			"3 યૂહ. 1:1",
			"3. યોહાન 1:1",
			"3. યૂહ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gas)", () => {
		assert.equal(p.parse("યોહાન 1:1").osis(), "John.1.1");
		assert.equal(p.parse("યૂહ. 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (gas)", () => {
		const samples = [
			"યોહાન 1:1",
			"યૂહ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gas)", () => {
		assert.equal(p.parse("પ્રેરિતોનાં ક્રત્યો 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("પ્રેરિ. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gas)", () => {
		const samples = [
			"પ્રેરિતોનાં ક્રત્યો 1:1",
			"પ્રેરિ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gas)", () => {
		assert.equal(p.parse("રોમનોનેં પત્ર 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("રોમ. 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gas)", () => {
		const samples = [
			"રોમનોનેં પત્ર 1:1",
			"રોમ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gas)", () => {
		assert.equal(p.parse("1 કરિંથીઓને 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 કુરિ. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. કરિંથીઓને 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. કુરિ. 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gas)", () => {
		const samples = [
			"1 કરિંથીઓને 1:1",
			"1 કુરિ. 1:1",
			"1. કરિંથીઓને 1:1",
			"1. કુરિ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gas)", () => {
		assert.equal(p.parse("2 કરિંથીઓને 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 કુરિ. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. કરિંથીઓને 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. કુરિ. 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gas)", () => {
		const samples = [
			"2 કરિંથીઓને 1:1",
			"2 કુરિ. 1:1",
			"2. કરિંથીઓને 1:1",
			"2. કુરિ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gas)", () => {
		assert.equal(p.parse("કલોસ્સીઓને પત્ર 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("કુલુસી. 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (gas)", () => {
		const samples = [
			"કલોસ્સીઓને પત્ર 1:1",
			"કુલુસી. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gas)", () => {
		assert.equal(p.parse("ગલાતીઓનેં પત્ર 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ગલાતિ. 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gas)", () => {
		const samples = [
			"ગલાતીઓનેં પત્ર 1:1",
			"ગલાતિ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gas)", () => {
		assert.equal(p.parse("એફેસીઓને પત્ર 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ઇફી. 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gas)", () => {
		const samples = [
			"એફેસીઓને પત્ર 1:1",
			"ઇફી. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gas)", () => {
		assert.equal(p.parse("ફિલિપ્પીઓનેં પત્ર 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ફિલી. 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gas)", () => {
		const samples = [
			"ફિલિપ્પીઓનેં પત્ર 1:1",
			"ફિલી. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gas)", () => {
		assert.equal(p.parse("1 થેસ્સલોનિકીઓનેં 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 થિસ્લુ. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. થેસ્સલોનિકીઓનેં 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. થિસ્લુ. 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gas)", () => {
		const samples = [
			"1 થેસ્સલોનિકીઓનેં 1:1",
			"1 થિસ્લુ. 1:1",
			"1. થેસ્સલોનિકીઓનેં 1:1",
			"1. થિસ્લુ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gas)", () => {
		assert.equal(p.parse("2 થેસ્સલોનિકીઓનેં 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 થિસ્લુ. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. થેસ્સલોનિકીઓનેં 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. થિસ્લુ. 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gas)", () => {
		const samples = [
			"2 થેસ્સલોનિકીઓનેં 1:1",
			"2 થિસ્લુ. 1:1",
			"2. થેસ્સલોનિકીઓનેં 1:1",
			"2. થિસ્લુ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gas)", () => {
		assert.equal(p.parse("1 તિમોથીને 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 તિમુ. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. તિમોથીને 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. તિમુ. 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gas)", () => {
		const samples = [
			"1 તિમોથીને 1:1",
			"1 તિમુ. 1:1",
			"1. તિમોથીને 1:1",
			"1. તિમુ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gas)", () => {
		assert.equal(p.parse("2 તિમોથીને 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 તિમુ. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. તિમોથીને 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. તિમુ. 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gas)", () => {
		const samples = [
			"2 તિમોથીને 1:1",
			"2 તિમુ. 1:1",
			"2. તિમોથીને 1:1",
			"2. તિમુ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gas)", () => {
		assert.equal(p.parse("તિતસનં પત્ર 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gas)", () => {
		const samples = [
			"તિતસનં પત્ર 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gas)", () => {
		assert.equal(p.parse("ફિલેમોનનેં પત્ર 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ફિલે. 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gas)", () => {
		const samples = [
			"ફિલેમોનનેં પત્ર 1:1",
			"ફિલે. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gas)", () => {
		assert.equal(p.parse("હિબ્રૂઓનેં પત્ર 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ઈબ્રાનિ. 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gas)", () => {
		const samples = [
			"હિબ્રૂઓનેં પત્ર 1:1",
			"ઈબ્રાનિ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gas)", () => {
		assert.equal(p.parse("યાકૂબ નો 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("યાકુ. 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gas)", () => {
		const samples = [
			"યાકૂબ નો 1:1",
			"યાકુ. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gas)", () => {
		assert.equal(p.parse("1 પિતરનો પત્ર 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 પત. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. પિતરનો પત્ર 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. પત. 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gas)", () => {
		const samples = [
			"1 પિતરનો પત્ર 1:1",
			"1 પત. 1:1",
			"1. પિતરનો પત્ર 1:1",
			"1. પત. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gas)", () => {
		assert.equal(p.parse("2 પિતરનો પત્ર 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 પત. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. પિતરનો પત્ર 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. પત. 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gas)", () => {
		const samples = [
			"2 પિતરનો પત્ર 1:1",
			"2 પત. 1:1",
			"2. પિતરનો પત્ર 1:1",
			"2. પત. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gas)", () => {
		assert.equal(p.parse("યહૂદાનો પત્ર 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("યહૂદા 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gas)", () => {
		const samples = [
			"યહૂદાનો પત્ર 1:1",
			"યહૂદા 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (gas)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gas)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 યોહાન - 3 યોહાન").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 યોહાન – 3 યોહાન").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 યોહાન — 3 યોહાન").osis(), "1John.1-3John.1");
	});
});
