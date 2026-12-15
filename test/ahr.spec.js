import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ahr.js";

describe("Localized book Rev (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ahr)", () => {
		assert.equal(p.parse("योहान ले हुयेल प्रकटीकरण 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("प्रकटीकरण 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ahr)", () => {
		const samples = [
			"योहान ले हुयेल प्रकटीकरण 1:1",
			"प्रकटीकरण 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ahr)", () => {
		assert.equal(p.parse("मत्तय 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ahr)", () => {
		const samples = [
			"मत्तय 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ahr)", () => {
		assert.equal(p.parse("मार्क 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ahr)", () => {
		const samples = [
			"मार्क 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ahr)", () => {
		assert.equal(p.parse("लूक 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ahr)", () => {
		const samples = [
			"लूक 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ahr)", () => {
		assert.equal(p.parse("योहान ना पहिला पत्र 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 योहा 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. योहा 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ahr)", () => {
		const samples = [
			"योहान ना पहिला पत्र 1:1",
			"1 योहा 1:1",
			"1. योहा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ahr)", () => {
		assert.equal(p.parse("योहान ना दुसरा पत्र 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 योहा 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. योहा 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ahr)", () => {
		const samples = [
			"योहान ना दुसरा पत्र 1:1",
			"2 योहा 1:1",
			"2. योहा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ahr)", () => {
		assert.equal(p.parse("योहान ना तिसरा पत्र 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 योहा 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ahr)", () => {
		const samples = [
			"योहान ना तिसरा पत्र 1:1",
			"3 योहा 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ahr)", () => {
		assert.equal(p.parse("योहान 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ahr)", () => {
		const samples = [
			"योहान 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ahr)", () => {
		assert.equal(p.parse("प्रेषितस्ना काम 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रेषित. 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ahr)", () => {
		const samples = [
			"प्रेषितस्ना काम 1:1",
			"प्रेषित. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ahr)", () => {
		assert.equal(p.parse("रोमकरस्ले पत्र 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("रोम 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ahr)", () => {
		const samples = [
			"रोमकरस्ले पत्र 1:1",
			"रोम 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ahr)", () => {
		assert.equal(p.parse("1 करिं. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. करिं. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("करिंथकरांसस्ले पहिल पत्र 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ahr)", () => {
		const samples = [
			"1 करिं. 1:1",
			"1. करिं. 1:1",
			"करिंथकरांसस्ले पहिल पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ahr)", () => {
		assert.equal(p.parse("2 करिंथकरांस 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 करिं 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. करिंथकरांस 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. करिं 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ahr)", () => {
		const samples = [
			"2 करिंथकरांस 1:1",
			"2 करिं 1:1",
			"2. करिंथकरांस 1:1",
			"2. करिं 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ahr)", () => {
		assert.equal(p.parse("कलस्सैकरस्ले पत्र 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("कल 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ahr)", () => {
		const samples = [
			"कलस्सैकरस्ले पत्र 1:1",
			"कल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ahr)", () => {
		assert.equal(p.parse("गलतीकरांस पत्र 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("गल 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ahr)", () => {
		const samples = [
			"गलतीकरांस पत्र 1:1",
			"गल 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ahr)", () => {
		assert.equal(p.parse("इफिसकरस्ले पत्र 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("इफि 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ahr)", () => {
		const samples = [
			"इफिसकरस्ले पत्र 1:1",
			"इफि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ahr)", () => {
		assert.equal(p.parse("फिलिप्पैकरस्ले पत्र 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("फिलि 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ahr)", () => {
		const samples = [
			"फिलिप्पैकरस्ले पत्र 1:1",
			"फिलि 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ahr)", () => {
		assert.equal(p.parse("1 थेस्स 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. थेस्स 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("थेस्सलनीकरस्ले पहिला पत्र 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ahr)", () => {
		const samples = [
			"1 थेस्स 1:1",
			"1. थेस्स 1:1",
			"थेस्सलनीकरस्ले पहिला पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ahr)", () => {
		assert.equal(p.parse("2 थेस्स 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. थेस्स 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("थेस्सलनीकरस्ले दुसरा पत्र 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ahr)", () => {
		const samples = [
			"2 थेस्स 1:1",
			"2. थेस्स 1:1",
			"थेस्सलनीकरस्ले दुसरा पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ahr)", () => {
		assert.equal(p.parse("तीमुथियुस ले पहिला पत्र 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1तिमु 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ahr)", () => {
		const samples = [
			"तीमुथियुस ले पहिला पत्र 1:1",
			"1तिमु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ahr)", () => {
		assert.equal(p.parse("2 तिमु 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. तिमु 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("तीमुथियुस ले दुसरा पत्र 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ahr)", () => {
		const samples = [
			"2 तिमु 1:1",
			"2. तिमु 1:1",
			"तीमुथियुस ले दुसरा पत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ahr)", () => {
		assert.equal(p.parse("तीत ले पत्र 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("तीत 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ahr)", () => {
		const samples = [
			"तीत ले पत्र 1:1",
			"तीत 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ahr)", () => {
		assert.equal(p.parse("फिलेमोन ले पत्र 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("फिले 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ahr)", () => {
		const samples = [
			"फिलेमोन ले पत्र 1:1",
			"फिले 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ahr)", () => {
		assert.equal(p.parse("इब्री लोकस्ले पत्र 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("इब्री 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ahr)", () => {
		const samples = [
			"इब्री लोकस्ले पत्र 1:1",
			"इब्री 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ahr)", () => {
		assert.equal(p.parse("याकोब ना पत्र 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याको 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ahr)", () => {
		const samples = [
			"याकोब ना पत्र 1:1",
			"याको 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ahr)", () => {
		assert.equal(p.parse("पेत्र ना पहिला पत्र 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1पेत्र 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ahr)", () => {
		const samples = [
			"पेत्र ना पहिला पत्र 1:1",
			"1पेत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ahr)", () => {
		assert.equal(p.parse("पेत्र ना दुसरा पत्र 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 पेत्र 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. पेत्र 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ahr)", () => {
		const samples = [
			"पेत्र ना दुसरा पत्र 1:1",
			"2 पेत्र 1:1",
			"2. पेत्र 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ahr)", () => {
		assert.equal(p.parse("यहूदा ना पत्र 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहू 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ahr)", () => {
		const samples = [
			"यहूदा ना पत्र 1:1",
			"यहू 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ahr)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ahr)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("योहान ना पहिला पत्र - योहान ना तिसरा पत्र").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("योहान ना पहिला पत्र – योहान ना तिसरा पत्र").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("योहान ना पहिला पत्र — योहान ना तिसरा पत्र").osis(), "1John.1-3John.1");
	});
});
