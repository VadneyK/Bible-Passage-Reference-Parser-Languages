import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/gvn.js";

describe("Localized book Gen (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (gvn)", () => {
		assert.equal(p.parse("Genesis 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (gvn)", () => {
		const samples = [
			"Genesis 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (gvn)", () => {
		assert.equal(p.parse("Exodus 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (gvn)", () => {
		const samples = [
			"Exodus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (gvn)", () => {
		assert.equal(p.parse("Kaban Revelation 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (gvn)", () => {
		const samples = [
			"Kaban Revelation 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (gvn)", () => {
		assert.equal(p.parse("Deuteronomy 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (gvn)", () => {
		const samples = [
			"Deuteronomy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (gvn)", () => {
		assert.equal(p.parse("Judges 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (gvn)", () => {
		const samples = [
			"Judges 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (gvn)", () => {
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (gvn)", () => {
		const samples = [
			"Ruth 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (gvn)", () => {
		assert.equal(p.parse("Isaiah 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (gvn)", () => {
		const samples = [
			"Isaiah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (gvn)", () => {
		assert.equal(p.parse("1 Samuel 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuel 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (gvn)", () => {
		const samples = [
			"1 Samuel 1:1",
			"1. Samuel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (gvn)", () => {
		assert.equal(p.parse("2 Samuel 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuel 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (gvn)", () => {
		const samples = [
			"2 Samuel 1:1",
			"2. Samuel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (gvn)", () => {
		assert.equal(p.parse("1 Kings 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Kings 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (gvn)", () => {
		const samples = [
			"1 Kings 1:1",
			"1. Kings 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (gvn)", () => {
		assert.equal(p.parse("2 Kings 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Kings 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (gvn)", () => {
		const samples = [
			"2 Kings 1:1",
			"2. Kings 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (gvn)", () => {
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (gvn)", () => {
		const samples = [
			"Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (gvn)", () => {
		assert.equal(p.parse("Nehemiah 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (gvn)", () => {
		const samples = [
			"Nehemiah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (gvn)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (gvn)", () => {
		const samples = [
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (gvn)", () => {
		assert.equal(p.parse("Jeremiah 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (gvn)", () => {
		const samples = [
			"Jeremiah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (gvn)", () => {
		assert.equal(p.parse("Daniel 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (gvn)", () => {
		const samples = [
			"Daniel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (gvn)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (gvn)", () => {
		const samples = [
			"Hosea 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (gvn)", () => {
		assert.equal(p.parse("Joel 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (gvn)", () => {
		const samples = [
			"Joel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (gvn)", () => {
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (gvn)", () => {
		const samples = [
			"Amos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (gvn)", () => {
		assert.equal(p.parse("Jonah 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (gvn)", () => {
		const samples = [
			"Jonah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (gvn)", () => {
		assert.equal(p.parse("Haggai 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (gvn)", () => {
		const samples = [
			"Haggai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (gvn)", () => {
		assert.equal(p.parse("Malachi 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (gvn)", () => {
		const samples = [
			"Malachi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (gvn)", () => {
		assert.equal(p.parse("Kaban Matthewmu 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (gvn)", () => {
		const samples = [
			"Kaban Matthewmu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (gvn)", () => {
		assert.equal(p.parse("Kaban Markamu 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (gvn)", () => {
		const samples = [
			"Kaban Markamu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (gvn)", () => {
		assert.equal(p.parse("Kaban Lukeumu 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (gvn)", () => {
		const samples = [
			"Kaban Lukeumu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (gvn)", () => {
		assert.equal(p.parse("Kaban 1 Johnumu 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (gvn)", () => {
		const samples = [
			"Kaban 1 Johnumu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (gvn)", () => {
		assert.equal(p.parse("Kaban 2 Johnumu 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (gvn)", () => {
		const samples = [
			"Kaban 2 Johnumu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (gvn)", () => {
		assert.equal(p.parse("Kaban 3 Johnumu 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (gvn)", () => {
		const samples = [
			"Kaban 3 Johnumu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (gvn)", () => {
		assert.equal(p.parse("Kaban Johnumu 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (gvn)", () => {
		const samples = [
			"Kaban Johnumu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (gvn)", () => {
		assert.equal(p.parse("Kaban Acts 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (gvn)", () => {
		const samples = [
			"Kaban Acts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (gvn)", () => {
		assert.equal(p.parse("Kaban Roman-warranda 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (gvn)", () => {
		const samples = [
			"Kaban Roman-warranda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (gvn)", () => {
		assert.equal(p.parse("Kaban 1 Corinthian-warranda 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (gvn)", () => {
		const samples = [
			"Kaban 1 Corinthian-warranda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (gvn)", () => {
		assert.equal(p.parse("Kaban 2 Corinthian-warranda 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (gvn)", () => {
		const samples = [
			"Kaban 2 Corinthian-warranda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (gvn)", () => {
		assert.equal(p.parse("Kaban Colossian-warranda 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (gvn)", () => {
		const samples = [
			"Kaban Colossian-warranda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (gvn)", () => {
		assert.equal(p.parse("Kaban Galatian-warranda 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (gvn)", () => {
		const samples = [
			"Kaban Galatian-warranda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (gvn)", () => {
		assert.equal(p.parse("Kaban Ephesian-warranda 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (gvn)", () => {
		const samples = [
			"Kaban Ephesian-warranda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (gvn)", () => {
		assert.equal(p.parse("Kaban Philippian-warranda 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (gvn)", () => {
		const samples = [
			"Kaban Philippian-warranda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (gvn)", () => {
		assert.equal(p.parse("Kaban 1 Thessalonian-warranda 1 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (gvn)", () => {
		const samples = [
			"Kaban 1 Thessalonian-warranda 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (gvn)", () => {
		assert.equal(p.parse("Kaban 2 Thessalonian-warranda 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (gvn)", () => {
		const samples = [
			"Kaban 2 Thessalonian-warranda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (gvn)", () => {
		assert.equal(p.parse("Kaban 1 Timothynda 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (gvn)", () => {
		const samples = [
			"Kaban 1 Timothynda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (gvn)", () => {
		assert.equal(p.parse("Kaban 2 Timothynda 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (gvn)", () => {
		const samples = [
			"Kaban 2 Timothynda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (gvn)", () => {
		assert.equal(p.parse("Kaban Titusanda 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (gvn)", () => {
		const samples = [
			"Kaban Titusanda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (gvn)", () => {
		assert.equal(p.parse("Kaban Philemonanda 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (gvn)", () => {
		const samples = [
			"Kaban Philemonanda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (gvn)", () => {
		assert.equal(p.parse("Kaban Hebrew-warranda 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (gvn)", () => {
		const samples = [
			"Kaban Hebrew-warranda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (gvn)", () => {
		assert.equal(p.parse("Kaban Jamesamu 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (gvn)", () => {
		const samples = [
			"Kaban Jamesamu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (gvn)", () => {
		assert.equal(p.parse("Kaban 1 Petermu 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (gvn)", () => {
		const samples = [
			"Kaban 1 Petermu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (gvn)", () => {
		assert.equal(p.parse("Kaban 2 Petermu 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (gvn)", () => {
		const samples = [
			"Kaban 2 Petermu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (gvn)", () => {
		assert.equal(p.parse("Kaban Judeumu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (gvn)", () => {
		const samples = [
			"Kaban Judeumu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (gvn)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (gvn)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Kaban 1 Johnumu - Kaban 3 Johnumu").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Kaban 1 Johnumu – Kaban 3 Johnumu").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Kaban 1 Johnumu — Kaban 3 Johnumu").osis(), "1John.1-3John.1");
	});
});
