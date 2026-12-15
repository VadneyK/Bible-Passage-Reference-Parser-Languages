import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mgp.js";

describe("Localized book Matt (mgp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mgp)", () => {
		assert.equal(p.parse("मत्ती 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mgp)", () => {
		const samples = [
			"मत्ती 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mgp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mgp)", () => {
		assert.equal(p.parse("मर्कूस 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("मर्‌क 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mgp)", () => {
		const samples = [
			"मर्कूस 1:1",
			"मर्‌क 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mgp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mgp)", () => {
		assert.equal(p.parse("लुका 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mgp)", () => {
		const samples = [
			"लुका 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mgp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mgp)", () => {
		assert.equal(p.parse("१ युहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१ युह 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. युहन्‍ना 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("१. युह 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mgp)", () => {
		const samples = [
			"१ युहन्‍ना 1:1",
			"१ युह 1:1",
			"१. युहन्‍ना 1:1",
			"१. युह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mgp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mgp)", () => {
		assert.equal(p.parse("२ युहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२ युह 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. युहन्‍ना 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("२. युह 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mgp)", () => {
		const samples = [
			"२ युहन्‍ना 1:1",
			"२ युह 1:1",
			"२. युहन्‍ना 1:1",
			"२. युह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mgp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mgp)", () => {
		assert.equal(p.parse("३ युहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३ युह 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. युहन्‍ना 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("३. युह 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mgp)", () => {
		const samples = [
			"३ युहन्‍ना 1:1",
			"३ युह 1:1",
			"३. युहन्‍ना 1:1",
			"३. युह 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mgp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mgp)", () => {
		assert.equal(p.parse("युहन्‍ना 1:1").osis(), "John.1.1");
		assert.equal(p.parse("युहन 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mgp)", () => {
		const samples = [
			"युहन्‍ना 1:1",
			"युहन 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mgp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mgp)", () => {
		assert.equal(p.parse("प्रेरित 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("प्रे 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mgp)", () => {
		const samples = [
			"प्रेरित 1:1",
			"प्रे 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mgp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mgp)", () => {
		assert.equal(p.parse("१ ठेसलोनीकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१ ठेस 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. ठेसलोनीकी 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("१. ठेस 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mgp)", () => {
		const samples = [
			"१ ठेसलोनीकी 1:1",
			"१ ठेस 1:1",
			"१. ठेसलोनीकी 1:1",
			"१. ठेस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mgp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mgp)", () => {
		assert.equal(p.parse("२ ठेसलोनीकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२ ठेस 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. ठेसलोनीकी 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("२. ठेस 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mgp)", () => {
		const samples = [
			"२ ठेसलोनीकी 1:1",
			"२ ठेस 1:1",
			"२. ठेसलोनीकी 1:1",
			"२. ठेस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mgp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mgp)", () => {
		assert.equal(p.parse("१ टीमोठी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१ टी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. टीमोठी 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("१. टी 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mgp)", () => {
		const samples = [
			"१ टीमोठी 1:1",
			"१ टी 1:1",
			"१. टीमोठी 1:1",
			"१. टी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mgp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mgp)", () => {
		assert.equal(p.parse("२ टीमोठी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२ टी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. टीमोठी 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("२. टी 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mgp)", () => {
		const samples = [
			"२ टीमोठी 1:1",
			"२ टी 1:1",
			"२. टीमोठी 1:1",
			"२. टी 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mgp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mgp)", () => {
		assert.equal(p.parse("टीटस 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mgp)", () => {
		const samples = [
			"टीटस 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mgp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mgp)", () => {
		assert.equal(p.parse("याकुब 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("याकु 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mgp)", () => {
		const samples = [
			"याकुब 1:1",
			"याकु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mgp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mgp)", () => {
		assert.equal(p.parse("१ पट्‍रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१ पट् 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पट्‍रुस 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("१. पट् 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mgp)", () => {
		const samples = [
			"१ पट्‍रुस 1:1",
			"१ पट् 1:1",
			"१. पट्‍रुस 1:1",
			"१. पट् 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mgp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mgp)", () => {
		assert.equal(p.parse("२ पट्‍रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२ पट् 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पट्‍रुस 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("२. पट् 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mgp)", () => {
		const samples = [
			"२ पट्‍रुस 1:1",
			"२ पट् 1:1",
			"२. पट्‍रुस 1:1",
			"२. पट् 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mgp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mgp)", () => {
		assert.equal(p.parse("यहुडा 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("यहु 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mgp)", () => {
		const samples = [
			"यहुडा 1:1",
			"यहु 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mgp)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mgp)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहन्‍ना - ३ युहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहन्‍ना – ३ युहन्‍ना").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("१ युहन्‍ना — ३ युहन्‍ना").osis(), "1John.1-3John.1");
	});
});
