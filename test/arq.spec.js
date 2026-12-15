import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/arq.js";

describe("Localized book Rev (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (arq)", () => {
		assert.equal(p.parse("رُؤْيَا يُوحَنَّا ٱللَّاهُوتِيِّ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (arq)", () => {
		const samples = [
			"رُؤْيَا يُوحَنَّا ٱللَّاهُوتِيِّ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (arq)", () => {
		assert.equal(p.parse("إِنْجِيلُ مَتَّى 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (arq)", () => {
		const samples = [
			"إِنْجِيلُ مَتَّى 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (arq)", () => {
		assert.equal(p.parse("إِنْجِيلُ مَرْقُسَ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (arq)", () => {
		const samples = [
			"إِنْجِيلُ مَرْقُسَ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (arq)", () => {
		assert.equal(p.parse("إِنْجِيلُ لُوقَا 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (arq)", () => {
		const samples = [
			"إِنْجِيلُ لُوقَا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ يُوحَنَّا ٱلرَّسُولِ ٱلْأُولَى 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (arq)", () => {
		const samples = [
			"رِسَالَةُ يُوحَنَّا ٱلرَّسُولِ ٱلْأُولَى 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ يُوحَنَّا ٱلرَّسُولِ ٱلتَّانِيَةُ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (arq)", () => {
		const samples = [
			"رِسَالَةُ يُوحَنَّا ٱلرَّسُولِ ٱلتَّانِيَةُ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ يُوحَنَّا ٱلرَّسُولِ ٱلتَّالِتَةُ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (arq)", () => {
		const samples = [
			"رِسَالَةُ يُوحَنَّا ٱلرَّسُولِ ٱلتَّالِتَةُ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (arq)", () => {
		assert.equal(p.parse("إِنْجِيلُ يُوحَنَّا 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (arq)", () => {
		const samples = [
			"إِنْجِيلُ يُوحَنَّا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (arq)", () => {
		assert.equal(p.parse("أَعْمَالُ ٱلرُّسُلِ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (arq)", () => {
		const samples = [
			"أَعْمَالُ ٱلرُّسُلِ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ بُولُسَ ٱلرَّسُولِ إِلَى أَهْلِ رُومِيَةَ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (arq)", () => {
		const samples = [
			"رِسَالَةُ بُولُسَ ٱلرَّسُولِ إِلَى أَهْلِ رُومِيَةَ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ بُولُسَ ٱلرَّسُولِ ٱلأُولَى إِلَى أَهْلِ كُورِنْتُوسَ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (arq)", () => {
		const samples = [
			"رِسَالَةُ بُولُسَ ٱلرَّسُولِ ٱلأُولَى إِلَى أَهْلِ كُورِنْتُوسَ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ بُولُسَ ٱلرَّسُولِ ٱلتَّانِيةُ إِلَى أَهْلِ كُورِنْتُوسَ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (arq)", () => {
		const samples = [
			"رِسَالَةُ بُولُسَ ٱلرَّسُولِ ٱلتَّانِيةُ إِلَى أَهْلِ كُورِنْتُوسَ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ بُولُسَ ٱلرَّسُولِ إِلَى أَهْلِ كُولُوسِّي 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (arq)", () => {
		const samples = [
			"رِسَالَةُ بُولُسَ ٱلرَّسُولِ إِلَى أَهْلِ كُولُوسِّي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ بُولُسَ ٱلرَّسُولِ إِلَى أَهْلِ غَلَاطِيَّةَ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (arq)", () => {
		const samples = [
			"رِسَالَةُ بُولُسَ ٱلرَّسُولِ إِلَى أَهْلِ غَلَاطِيَّةَ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ بُولُسَ ٱلرَّسُولِ إِلَى أَهْلِ أَفَسُسَ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (arq)", () => {
		const samples = [
			"رِسَالَةُ بُولُسَ ٱلرَّسُولِ إِلَى أَهْلِ أَفَسُسَ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ بُولُسَ ٱلرَّسُولِ إِلَى أَهْلِ فِيلِبِّي 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (arq)", () => {
		const samples = [
			"رِسَالَةُ بُولُسَ ٱلرَّسُولِ إِلَى أَهْلِ فِيلِبِّي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ بُولُسَ ٱلرَّسُولِ ٱلأُولَى إِلَى أَهْلِ تَسَالُونِيكِي 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (arq)", () => {
		const samples = [
			"رِسَالَةُ بُولُسَ ٱلرَّسُولِ ٱلأُولَى إِلَى أَهْلِ تَسَالُونِيكِي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ بُولُسَ ٱلرَّسُولِ ٱلتَّانِيةُ إِلَى أَهْلِ تَسَالُونِيكِي 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (arq)", () => {
		const samples = [
			"رِسَالَةُ بُولُسَ ٱلرَّسُولِ ٱلتَّانِيةُ إِلَى أَهْلِ تَسَالُونِيكِي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ بُولُسَ ٱلرَّسُولِ ٱلْأُولَى إِلَى تِيمُوتَاوُسَ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (arq)", () => {
		const samples = [
			"رِسَالَةُ بُولُسَ ٱلرَّسُولِ ٱلْأُولَى إِلَى تِيمُوتَاوُسَ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ بُولُسَ ٱلرَّسُولِ ٱلتَّانِيةُ إِلَى تِيمُوتَاوُسَ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (arq)", () => {
		const samples = [
			"رِسَالَةُ بُولُسَ ٱلرَّسُولِ ٱلتَّانِيةُ إِلَى تِيمُوتَاوُسَ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ بُولُسَ ٱلرَّسُولِ إِلَى تِيطُسَ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (arq)", () => {
		const samples = [
			"رِسَالَةُ بُولُسَ ٱلرَّسُولِ إِلَى تِيطُسَ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ بُولُسَ ٱلرَّسُولِ إِلَى فِلِيمُونَ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (arq)", () => {
		const samples = [
			"رِسَالَةُ بُولُسَ ٱلرَّسُولِ إِلَى فِلِيمُونَ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (arq)", () => {
		assert.equal(p.parse("اَلرِّسَالَةُ إِلَى ٱلْعِبْرَانِيِّينَ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (arq)", () => {
		const samples = [
			"اَلرِّسَالَةُ إِلَى ٱلْعِبْرَانِيِّينَ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ يَعْقُوبَ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (arq)", () => {
		const samples = [
			"رِسَالَةُ يَعْقُوبَ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ بُطْرُسَ ٱلرَّسُولِ ٱلْأُولَى 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (arq)", () => {
		const samples = [
			"رِسَالَةُ بُطْرُسَ ٱلرَّسُولِ ٱلْأُولَى 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ بُطْرُسَ ٱلرَّسُولِ ٱلتَّانِيَةُ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (arq)", () => {
		const samples = [
			"رِسَالَةُ بُطْرُسَ ٱلرَّسُولِ ٱلتَّانِيَةُ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (arq)", () => {
		assert.equal(p.parse("رِسَالَةُ يَهُوذَا 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (arq)", () => {
		const samples = [
			"رِسَالَةُ يَهُوذَا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (arq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (arq)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("رِسَالَةُ يُوحَنَّا ٱلرَّسُولِ ٱلْأُولَى - رِسَالَةُ يُوحَنَّا ٱلرَّسُولِ ٱلتَّالِتَةُ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("رِسَالَةُ يُوحَنَّا ٱلرَّسُولِ ٱلْأُولَى – رِسَالَةُ يُوحَنَّا ٱلرَّسُولِ ٱلتَّالِتَةُ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("رِسَالَةُ يُوحَنَّا ٱلرَّسُولِ ٱلْأُولَى — رِسَالَةُ يُوحَنَّا ٱلرَّسُولِ ٱلتَّالِتَةُ").osis(), "1John.1-3John.1");
	});
});
