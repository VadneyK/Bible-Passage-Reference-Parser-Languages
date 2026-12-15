import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/shi.js";

describe("Localized book Gen (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (shi)", () => {
		assert.equal(p.parse("isizwur 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (shi)", () => {
		const samples = [
			"isizwur 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (shi)", () => {
		assert.equal(p.parse("ufuġ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (shi)", () => {
		const samples = [
			"ufuġ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (shi)", () => {
		assert.equal(p.parse("ayt‑lawi 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (shi)", () => {
		const samples = [
			"ayt‑lawi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (shi)", () => {
		assert.equal(p.parse("tasutin 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (shi)", () => {
		const samples = [
			"tasutin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (shi)", () => {
		assert.equal(p.parse("ismummʷin 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (shi)", () => {
		const samples = [
			"ismummʷin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (shi)", () => {
		assert.equal(p.parse("anurẓm 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("انورژم 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (shi)", () => {
		const samples = [
			"anurẓm 1:1",
			"انورژم 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (shi)", () => {
		assert.equal(p.parse("tinbaḍin 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (shi)", () => {
		const samples = [
			"tinbaḍin 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (shi)", () => {
		assert.equal(p.parse("yahušuɛ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (shi)", () => {
		const samples = [
			"yahušuɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (shi)", () => {
		assert.equal(p.parse("iriyasn 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (shi)", () => {
		const samples = [
			"iriyasn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (shi)", () => {
		assert.equal(p.parse("raɛut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (shi)", () => {
		const samples = [
			"raɛut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (shi)", () => {
		assert.equal(p.parse("išaɛyah 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (shi)", () => {
		const samples = [
			"išaɛyah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (shi)", () => {
		assert.equal(p.parse("1 ṣamwil 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ṣamwil 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (shi)", () => {
		const samples = [
			"1 ṣamwil 1:1",
			"1. ṣamwil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (shi)", () => {
		assert.equal(p.parse("2 ṣamwil 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ṣamwil 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (shi)", () => {
		const samples = [
			"2 ṣamwil 1:1",
			"2. ṣamwil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (shi)", () => {
		assert.equal(p.parse("1 igldan 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. igldan 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (shi)", () => {
		const samples = [
			"1 igldan 1:1",
			"1. igldan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (shi)", () => {
		assert.equal(p.parse("2 igldan 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. igldan 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (shi)", () => {
		const samples = [
			"2 igldan 1:1",
			"2. igldan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (shi)", () => {
		assert.equal(p.parse("1 uwssan 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. uwssan 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (shi)", () => {
		const samples = [
			"1 uwssan 1:1",
			"1. uwssan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (shi)", () => {
		assert.equal(p.parse("2 uwssan 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. uwssan 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (shi)", () => {
		const samples = [
			"2 uwssan 1:1",
			"2. uwssan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (shi)", () => {
		assert.equal(p.parse("ɛazra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (shi)", () => {
		const samples = [
			"ɛazra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (shi)", () => {
		assert.equal(p.parse("naḥamyah 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (shi)", () => {
		const samples = [
			"naḥamyah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (shi)", () => {
		assert.equal(p.parse("astir 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (shi)", () => {
		const samples = [
			"astir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (shi)", () => {
		assert.equal(p.parse("Ayyub 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (shi)", () => {
		const samples = [
			"Ayyub 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (shi)", () => {
		assert.equal(p.parse("imurign 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (shi)", () => {
		const samples = [
			"imurign 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (shi)", () => {
		assert.equal(p.parse("imrwasn 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (shi)", () => {
		const samples = [
			"imrwasn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (shi)", () => {
		assert.equal(p.parse("amslmd 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (shi)", () => {
		const samples = [
			"amslmd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (shi)", () => {
		assert.equal(p.parse("tallġat n‑suliman 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (shi)", () => {
		const samples = [
			"tallġat n‑suliman 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (shi)", () => {
		assert.equal(p.parse("irmiyah 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (shi)", () => {
		const samples = [
			"irmiyah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (shi)", () => {
		assert.equal(p.parse("iḥazqyal 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (shi)", () => {
		const samples = [
			"iḥazqyal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (shi)", () => {
		assert.equal(p.parse("danyal 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (shi)", () => {
		const samples = [
			"danyal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (shi)", () => {
		assert.equal(p.parse("hušaɛ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (shi)", () => {
		const samples = [
			"hušaɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (shi)", () => {
		assert.equal(p.parse("yuwil 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (shi)", () => {
		const samples = [
			"yuwil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (shi)", () => {
		assert.equal(p.parse("ɛamus 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (shi)", () => {
		const samples = [
			"ɛamus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (shi)", () => {
		assert.equal(p.parse("ɛubadyah 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (shi)", () => {
		const samples = [
			"ɛubadyah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (shi)", () => {
		assert.equal(p.parse("yunah 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (shi)", () => {
		const samples = [
			"yunah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (shi)", () => {
		assert.equal(p.parse("mih̬ah 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (shi)", () => {
		const samples = [
			"mih̬ah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (shi)", () => {
		assert.equal(p.parse("Naḥum 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (shi)", () => {
		const samples = [
			"Naḥum 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (shi)", () => {
		assert.equal(p.parse("ḥabaqquq 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (shi)", () => {
		const samples = [
			"ḥabaqquq 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (shi)", () => {
		assert.equal(p.parse("ṣafanyah 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (shi)", () => {
		const samples = [
			"ṣafanyah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (shi)", () => {
		assert.equal(p.parse("ḥaggay 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (shi)", () => {
		const samples = [
			"ḥaggay 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (shi)", () => {
		assert.equal(p.parse("zakaryah 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (shi)", () => {
		const samples = [
			"zakaryah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (shi)", () => {
		assert.equal(p.parse("malah̬i 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (shi)", () => {
		const samples = [
			"malah̬i 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (shi)", () => {
		assert.equal(p.parse("Matta 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ماتّا 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (shi)", () => {
		const samples = [
			"Matta 1:1",
			"ماتّا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (shi)", () => {
		assert.equal(p.parse("Marqus 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("مارقُس 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (shi)", () => {
		const samples = [
			"Marqus 1:1",
			"مارقُس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (shi)", () => {
		assert.equal(p.parse("Luqa 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("لوقا 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (shi)", () => {
		const samples = [
			"Luqa 1:1",
			"لوقا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (shi)", () => {
		assert.equal(p.parse("1 Yuḥanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 يوحانّا 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yuḥanna 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. يوحانّا 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (shi)", () => {
		const samples = [
			"1 Yuḥanna 1:1",
			"1 يوحانّا 1:1",
			"1. Yuḥanna 1:1",
			"1. يوحانّا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (shi)", () => {
		assert.equal(p.parse("2 Yuḥanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 يوحانّا 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yuḥanna 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. يوحانّا 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (shi)", () => {
		const samples = [
			"2 Yuḥanna 1:1",
			"2 يوحانّا 1:1",
			"2. Yuḥanna 1:1",
			"2. يوحانّا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (shi)", () => {
		assert.equal(p.parse("3 Yuḥanna 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 يوحانّا 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yuḥanna 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. يوحانّا 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (shi)", () => {
		const samples = [
			"3 Yuḥanna 1:1",
			"3 يوحانّا 1:1",
			"3. Yuḥanna 1:1",
			"3. يوحانّا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (shi)", () => {
		assert.equal(p.parse("Yuḥanna 1:1").osis(), "John.1.1");
		assert.equal(p.parse("يوحانّا 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (shi)", () => {
		const samples = [
			"Yuḥanna 1:1",
			"يوحانّا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (shi)", () => {
		assert.equal(p.parse("irqqasn 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("يرقّاسن 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (shi)", () => {
		const samples = [
			"irqqasn 1:1",
			"يرقّاسن 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (shi)", () => {
		assert.equal(p.parse("Ruma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("روما 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (shi)", () => {
		const samples = [
			"Ruma 1:1",
			"روما 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (shi)", () => {
		assert.equal(p.parse("1 Kurintus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 كورينتوس 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kurintus 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. كورينتوس 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (shi)", () => {
		const samples = [
			"1 Kurintus 1:1",
			"1 كورينتوس 1:1",
			"1. Kurintus 1:1",
			"1. كورينتوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (shi)", () => {
		assert.equal(p.parse("2 Kurintus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 كورينتوس 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kurintus 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. كورينتوس 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (shi)", () => {
		const samples = [
			"2 Kurintus 1:1",
			"2 كورينتوس 1:1",
			"2. Kurintus 1:1",
			"2. كورينتوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (shi)", () => {
		assert.equal(p.parse("Kulussi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("كولوسّي 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (shi)", () => {
		const samples = [
			"Kulussi 1:1",
			"كولوسّي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (shi)", () => {
		assert.equal(p.parse("galaṭiyya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("گالاطيّا 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (shi)", () => {
		const samples = [
			"galaṭiyya 1:1",
			"گالاطيّا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (shi)", () => {
		assert.equal(p.parse("afsus 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("افسوس 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (shi)", () => {
		const samples = [
			"afsus 1:1",
			"افسوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (shi)", () => {
		assert.equal(p.parse("Filibbi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("فيليبّي 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (shi)", () => {
		const samples = [
			"Filibbi 1:1",
			"فيليبّي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (shi)", () => {
		assert.equal(p.parse("1 tasaluniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 تاسالونيكي 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. tasaluniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. تاسالونيكي 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (shi)", () => {
		const samples = [
			"1 tasaluniki 1:1",
			"1 تاسالونيكي 1:1",
			"1. tasaluniki 1:1",
			"1. تاسالونيكي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (shi)", () => {
		assert.equal(p.parse("2 tasaluniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 تاسالونيكي 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. tasaluniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. تاسالونيكي 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (shi)", () => {
		const samples = [
			"2 tasaluniki 1:1",
			"2 تاسالونيكي 1:1",
			"2. tasaluniki 1:1",
			"2. تاسالونيكي 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (shi)", () => {
		assert.equal(p.parse("1 timutaws 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 تيموتاوس 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. timutaws 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. تيموتاوس 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (shi)", () => {
		const samples = [
			"1 timutaws 1:1",
			"1 تيموتاوس 1:1",
			"1. timutaws 1:1",
			"1. تيموتاوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (shi)", () => {
		assert.equal(p.parse("2 timutaws 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 تيموتاوس 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. timutaws 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. تيموتاوس 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (shi)", () => {
		const samples = [
			"2 timutaws 1:1",
			"2 تيموتاوس 1:1",
			"2. timutaws 1:1",
			"2. تيموتاوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (shi)", () => {
		assert.equal(p.parse("tiṭus 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("تيطوس 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (shi)", () => {
		const samples = [
			"tiṭus 1:1",
			"تيطوس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (shi)", () => {
		assert.equal(p.parse("Filimun 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("فيليمون 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (shi)", () => {
		const samples = [
			"Filimun 1:1",
			"فيليمون 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (shi)", () => {
		assert.equal(p.parse("iɛbrin 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("يعبرين 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (shi)", () => {
		const samples = [
			"iɛbrin 1:1",
			"يعبرين 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (shi)", () => {
		assert.equal(p.parse("yaɛqub 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ياعقوب 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (shi)", () => {
		const samples = [
			"yaɛqub 1:1",
			"ياعقوب 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (shi)", () => {
		assert.equal(p.parse("1 bṭrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 بطرُس 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. bṭrus 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. بطرُس 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (shi)", () => {
		const samples = [
			"1 bṭrus 1:1",
			"1 بطرُس 1:1",
			"1. bṭrus 1:1",
			"1. بطرُس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (shi)", () => {
		assert.equal(p.parse("2 bṭrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 بطرُس 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. bṭrus 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. بطرُس 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (shi)", () => {
		const samples = [
			"2 bṭrus 1:1",
			"2 بطرُس 1:1",
			"2. bṭrus 1:1",
			"2. بطرُس 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (shi)", () => {
		assert.equal(p.parse("Yahuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ياهودا 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (shi)", () => {
		const samples = [
			"Yahuda 1:1",
			"ياهودا 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle ranges (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle ranges (shi)", () => {
		assert.equal(p.parse("Titus 1:1 - 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 – 2").osis(), "Titus.1.1-Titus.1.2");
		assert.equal(p.parse("Titus 1:1 — 2").osis(), "Titus.1.1-Titus.1.2");
	});
});
describe("Parser helper should handle chapters (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle chapters (shi)", () => {
		assert.equal(p.parse("Titus 1:1, chapter 2").osis(), "Titus.1.1,Titus.2");
	});
});
describe("Parser helper should handle book ranges (shi)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (shi)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuḥanna - 3 Yuḥanna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuḥanna – 3 Yuḥanna").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yuḥanna — 3 Yuḥanna").osis(), "1John.1-3John.1");
	});
});
