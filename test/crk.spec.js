import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/crk.js";

describe("Localized book Gen (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (crk)", () => {
		assert.equal(p.parse("cēnisis 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ᒉᓂᓯᐢ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (crk)", () => {
		const samples = [
			"cēnisis 1:1",
			"ᒉᓂᓯᐢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (crk)", () => {
		assert.equal(p.parse("ēksatas 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ᐁᐠᓴᑕᐢ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (crk)", () => {
		const samples = [
			"ēksatas 1:1",
			"ᐁᐠᓴᑕᐢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (crk)", () => {
		assert.equal(p.parse("lipitikas 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ᓬᐃᐱᑎᑲᐢ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (crk)", () => {
		const samples = [
			"lipitikas 1:1",
			"ᓬᐃᐱᑎᑲᐢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (crk)", () => {
		assert.equal(p.parse("nampars 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ᓇᒼᐸᕒᐢ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (crk)", () => {
		const samples = [
			"nampars 1:1",
			"ᓇᒼᐸᕒᐢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (crk)", () => {
		assert.equal(p.parse("mihtātwēwina 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ᒥᐦᑖᑌᐧᐃᐧᓇ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (crk)", () => {
		const samples = [
			"mihtātwēwina 1:1",
			"ᒥᐦᑖᑌᐧᐃᐧᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (crk)", () => {
		assert.equal(p.parse("kiskēyihtākohkēwin 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ᑭᐢᑫᔨᐦᑖᑯᐦᑫᐃᐧᐣ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (crk)", () => {
		const samples = [
			"kiskēyihtākohkēwin 1:1",
			"ᑭᐢᑫᔨᐦᑖᑯᐦᑫᐃᐧᐣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (crk)", () => {
		assert.equal(p.parse("tiyotaranami 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ᑎᔪᑕᕒᐊᓇᒥ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (crk)", () => {
		const samples = [
			"tiyotaranami 1:1",
			"ᑎᔪᑕᕒᐊᓇᒥ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (crk)", () => {
		assert.equal(p.parse("cāsyoa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ᒑᐢᔪᐊ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (crk)", () => {
		const samples = [
			"cāsyoa 1:1",
			"ᒑᐢᔪᐊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (crk)", () => {
		assert.equal(p.parse("oyasowēwak 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ᐅᔭᓱᐁᐧᐊᐧᐠ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (crk)", () => {
		const samples = [
			"oyasowēwak 1:1",
			"ᐅᔭᓱᐁᐧᐊᐧᐠ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (crk)", () => {
		assert.equal(p.parse("roht 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruth 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ᕒᐅᐦᐟ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (crk)", () => {
		const samples = [
			"roht 1:1",
			"Ruth 1:1",
			"ᕒᐅᐦᐟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (crk)", () => {
		assert.equal(p.parse("aysāya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ᐊᐩᓵᔭ 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (crk)", () => {
		const samples = [
			"aysāya 1:1",
			"ᐊᐩᓵᔭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (crk)", () => {
		assert.equal(p.parse("1 sāmyoil 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ᓵᒼᔪᐃᓬ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. sāmyoil 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ᓵᒼᔪᐃᓬ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("nistam sāmyoil 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("nistam ᓵᒼᔪᐃᓬ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("nistam. sāmyoil 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("nistam. ᓵᒼᔪᐃᓬ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ sāmyoil 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ ᓵᒼᔪᐃᓬ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ. sāmyoil 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ. ᓵᒼᔪᐃᓬ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ sāmyoil 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ ᓵᒼᔪᐃᓬ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ. sāmyoil 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ. ᓵᒼᔪᐃᓬ 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (crk)", () => {
		const samples = [
			"1 sāmyoil 1:1",
			"1 ᓵᒼᔪᐃᓬ 1:1",
			"1. sāmyoil 1:1",
			"1. ᓵᒼᔪᐃᓬ 1:1",
			"nistam sāmyoil 1:1",
			"nistam ᓵᒼᔪᐃᓬ 1:1",
			"nistam. sāmyoil 1:1",
			"nistam. ᓵᒼᔪᐃᓬ 1:1",
			"ᓂᐢᑕᑦ sāmyoil 1:1",
			"ᓂᐢᑕᑦ ᓵᒼᔪᐃᓬ 1:1",
			"ᓂᐢᑕᑦ. sāmyoil 1:1",
			"ᓂᐢᑕᑦ. ᓵᒼᔪᐃᓬ 1:1",
			"ᓂᐢᑕᒼ sāmyoil 1:1",
			"ᓂᐢᑕᒼ ᓵᒼᔪᐃᓬ 1:1",
			"ᓂᐢᑕᒼ. sāmyoil 1:1",
			"ᓂᐢᑕᒼ. ᓵᒼᔪᐃᓬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (crk)", () => {
		assert.equal(p.parse("2 sāmyoil 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ᓵᒼᔪᐃᓬ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. sāmyoil 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ᓵᒼᔪᐃᓬ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("nīswāw sāmyoil 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("nīswāw ᓵᒼᔪᐃᓬ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("nīswāw. sāmyoil 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("nīswāw. ᓵᒼᔪᐃᓬ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ sāmyoil 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ ᓵᒼᔪᐃᓬ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ. sāmyoil 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ. ᓵᒼᔪᐃᓬ 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (crk)", () => {
		const samples = [
			"2 sāmyoil 1:1",
			"2 ᓵᒼᔪᐃᓬ 1:1",
			"2. sāmyoil 1:1",
			"2. ᓵᒼᔪᐃᓬ 1:1",
			"nīswāw sāmyoil 1:1",
			"nīswāw ᓵᒼᔪᐃᓬ 1:1",
			"nīswāw. sāmyoil 1:1",
			"nīswāw. ᓵᒼᔪᐃᓬ 1:1",
			"ᓃᓵᐧᐤ sāmyoil 1:1",
			"ᓃᓵᐧᐤ ᓵᒼᔪᐃᓬ 1:1",
			"ᓃᓵᐧᐤ. sāmyoil 1:1",
			"ᓃᓵᐧᐤ. ᓵᒼᔪᐃᓬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (crk)", () => {
		assert.equal(p.parse("1 kihci okimāwak 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. kihci okimāwak 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("nistam kihci okimāwak 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("nistam ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("nistam. kihci okimāwak 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("nistam. ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ kihci okimāwak 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ. kihci okimāwak 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ. ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ kihci okimāwak 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ. kihci okimāwak 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ. ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (crk)", () => {
		const samples = [
			"1 kihci okimāwak 1:1",
			"1 ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1",
			"1. kihci okimāwak 1:1",
			"1. ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1",
			"nistam kihci okimāwak 1:1",
			"nistam ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1",
			"nistam. kihci okimāwak 1:1",
			"nistam. ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1",
			"ᓂᐢᑕᑦ kihci okimāwak 1:1",
			"ᓂᐢᑕᑦ ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1",
			"ᓂᐢᑕᑦ. kihci okimāwak 1:1",
			"ᓂᐢᑕᑦ. ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1",
			"ᓂᐢᑕᒼ kihci okimāwak 1:1",
			"ᓂᐢᑕᒼ ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1",
			"ᓂᐢᑕᒼ. kihci okimāwak 1:1",
			"ᓂᐢᑕᒼ. ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (crk)", () => {
		assert.equal(p.parse("2 kihci okimāwak 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. kihci okimāwak 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("nīswāw kihci okimāwak 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("nīswāw ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("nīswāw. kihci okimāwak 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("nīswāw. ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ kihci okimāwak 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ. kihci okimāwak 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ. ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (crk)", () => {
		const samples = [
			"2 kihci okimāwak 1:1",
			"2 ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1",
			"2. kihci okimāwak 1:1",
			"2. ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1",
			"nīswāw kihci okimāwak 1:1",
			"nīswāw ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1",
			"nīswāw. kihci okimāwak 1:1",
			"nīswāw. ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1",
			"ᓃᓵᐧᐤ kihci okimāwak 1:1",
			"ᓃᓵᐧᐤ ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1",
			"ᓃᓵᐧᐤ. kihci okimāwak 1:1",
			"ᓃᓵᐧᐤ. ᑭᐦᒋ ᐅᑭᒫᐊᐧᐠ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (crk)", () => {
		assert.equal(p.parse("1 akinē ācimowina 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. akinē ācimowina 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("nistam akinē ācimowina 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("nistam ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("nistam. akinē ācimowina 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("nistam. ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ akinē ācimowina 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ. akinē ācimowina 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ. ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ akinē ācimowina 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ. akinē ācimowina 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ. ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (crk)", () => {
		const samples = [
			"1 akinē ācimowina 1:1",
			"1 ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1",
			"1. akinē ācimowina 1:1",
			"1. ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1",
			"nistam akinē ācimowina 1:1",
			"nistam ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1",
			"nistam. akinē ācimowina 1:1",
			"nistam. ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1",
			"ᓂᐢᑕᑦ akinē ācimowina 1:1",
			"ᓂᐢᑕᑦ ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1",
			"ᓂᐢᑕᑦ. akinē ācimowina 1:1",
			"ᓂᐢᑕᑦ. ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1",
			"ᓂᐢᑕᒼ akinē ācimowina 1:1",
			"ᓂᐢᑕᒼ ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1",
			"ᓂᐢᑕᒼ. akinē ācimowina 1:1",
			"ᓂᐢᑕᒼ. ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (crk)", () => {
		assert.equal(p.parse("2 akinē ācimowina 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. akinē ācimowina 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("nīswāw akinē ācimowina 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("nīswāw ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("nīswāw. akinē ācimowina 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("nīswāw. ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ akinē ācimowina 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ. akinē ācimowina 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ. ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (crk)", () => {
		const samples = [
			"2 akinē ācimowina 1:1",
			"2 ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1",
			"2. akinē ācimowina 1:1",
			"2. ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1",
			"nīswāw akinē ācimowina 1:1",
			"nīswāw ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1",
			"nīswāw. akinē ācimowina 1:1",
			"nīswāw. ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1",
			"ᓃᓵᐧᐤ akinē ācimowina 1:1",
			"ᓃᓵᐧᐤ ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1",
			"ᓃᓵᐧᐤ. akinē ācimowina 1:1",
			"ᓃᓵᐧᐤ. ᐊᑭᓀ ᐋᒋᒧᐃᐧᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (crk)", () => {
		assert.equal(p.parse("ēsra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ᐁᐢᕒᐊ 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (crk)", () => {
		const samples = [
			"ēsra 1:1",
			"ᐁᐢᕒᐊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (crk)", () => {
		assert.equal(p.parse("nihimāya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ᓂᐦᐃᒫᔭ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (crk)", () => {
		const samples = [
			"nihimāya 1:1",
			"ᓂᐦᐃᒫᔭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (crk)", () => {
		assert.equal(p.parse("ēstar 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ᐁᐢᑕᕒ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (crk)", () => {
		const samples = [
			"ēstar 1:1",
			"ᐁᐢᑕᕒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (crk)", () => {
		assert.equal(p.parse("cop 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ᒍᑊ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (crk)", () => {
		const samples = [
			"cop 1:1",
			"ᒍᑊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (crk)", () => {
		assert.equal(p.parse("kakēhtāwēwina 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ᑲᑫᐦᑖᐁᐧᐃᐧᓇ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (crk)", () => {
		const samples = [
			"kakēhtāwēwina 1:1",
			"ᑲᑫᐦᑖᐁᐧᐃᐧᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (crk)", () => {
		assert.equal(p.parse("ikilisiyāstis 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ᐃᑭᓬᐃᓯᔮᐢᑎᐢ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (crk)", () => {
		const samples = [
			"ikilisiyāstis 1:1",
			"ᐃᑭᓬᐃᓯᔮᐢᑎᐢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (crk)", () => {
		assert.equal(p.parse("nikamona o nikamon 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ᓂᑲᒧᓇ ᐅ ᓂᑲᒧᐣ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (crk)", () => {
		const samples = [
			"nikamona o nikamon 1:1",
			"ᓂᑲᒧᓇ ᐅ ᓂᑲᒧᐣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (crk)", () => {
		assert.equal(p.parse("Nikamowina 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Nikumoona 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("nikamona 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ᓂᑲᒧᓇ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Psa 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (crk)", () => {
		const samples = [
			"Nikamowina 1:1",
			"Nikumoona 1:1",
			"nikamona 1:1",
			"ᓂᑲᒧᓇ 1:1",
			"Psa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (crk)", () => {
		assert.equal(p.parse("cērimāya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ᒉᕒᐃᒫᔭ 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (crk)", () => {
		const samples = [
			"cērimāya 1:1",
			"ᒉᕒᐃᒫᔭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (crk)", () => {
		assert.equal(p.parse("isikiēl 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ᐃᓯᑭᐁᓬ 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (crk)", () => {
		const samples = [
			"isikiēl 1:1",
			"ᐃᓯᑭᐁᓬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (crk)", () => {
		assert.equal(p.parse("tāniēl 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ᑖᓂᐁᓬ 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (crk)", () => {
		const samples = [
			"tāniēl 1:1",
			"ᑖᓂᐁᓬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (crk)", () => {
		assert.equal(p.parse("hāsiya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ᐦᐋᓯᔭ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (crk)", () => {
		const samples = [
			"hāsiya 1:1",
			"ᐦᐋᓯᔭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (crk)", () => {
		assert.equal(p.parse("coil 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ᒍᐃᓬ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (crk)", () => {
		const samples = [
			"coil 1:1",
			"ᒍᐃᓬ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (crk)", () => {
		assert.equal(p.parse("ēmās 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ᐁᒫᐢ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (crk)", () => {
		const samples = [
			"ēmās 1:1",
			"ᐁᒫᐢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (crk)", () => {
		assert.equal(p.parse("opatāya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ᐅᐸᑖᔭ 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (crk)", () => {
		const samples = [
			"opatāya 1:1",
			"ᐅᐸᑖᔭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (crk)", () => {
		assert.equal(p.parse("cōna 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ᒎᓇ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (crk)", () => {
		const samples = [
			"cōna 1:1",
			"ᒎᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (crk)", () => {
		assert.equal(p.parse("Maika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ᒪᐃᑲ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (crk)", () => {
		const samples = [
			"Maika 1:1",
			"ᒪᐃᑲ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (crk)", () => {
		assert.equal(p.parse("nēham 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ᓀᐦᐊᒼ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (crk)", () => {
		const samples = [
			"nēham 1:1",
			"ᓀᐦᐊᒼ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (crk)", () => {
		assert.equal(p.parse("hāpākak 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ᐦᐋᐹᑲᐠ 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (crk)", () => {
		const samples = [
			"hāpākak 1:1",
			"ᐦᐋᐹᑲᐠ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (crk)", () => {
		assert.equal(p.parse("sēpanāya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ᓭᐸᓈᔭ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (crk)", () => {
		const samples = [
			"sēpanāya 1:1",
			"ᓭᐸᓈᔭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (crk)", () => {
		assert.equal(p.parse("hakēay 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ᐦᐊᑫᐊᐩ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (crk)", () => {
		const samples = [
			"hakēay 1:1",
			"ᐦᐊᑫᐊᐩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (crk)", () => {
		assert.equal(p.parse("sēkarāya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ᓭᑲᕒᐋᔭ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (crk)", () => {
		const samples = [
			"sēkarāya 1:1",
			"ᓭᑲᕒᐋᔭ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (crk)", () => {
		assert.equal(p.parse("mālakay 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ᒫᓬᐊᑲᐩ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (crk)", () => {
		const samples = [
			"mālakay 1:1",
			"ᒫᓬᐊᑲᐩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (crk)", () => {
		assert.equal(p.parse("Oo Meyo Achimoowin St Matthew 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("sēnt mātyo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matthew 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ᓭᐣᐟ ᒫᐟᔪ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("mātyo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ᒫᐟᔪ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (crk)", () => {
		const samples = [
			"Oo Meyo Achimoowin St Matthew 1:1",
			"sēnt mātyo 1:1",
			"Matthew 1:1",
			"ᓭᐣᐟ ᒫᐟᔪ 1:1",
			"mātyo 1:1",
			"Mat 1:1",
			"ᒫᐟᔪ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (crk)", () => {
		assert.equal(p.parse("Oo Meyo Achimoowin St Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("sēnt mārk 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ᓭᐣᐟ ᒫᕒᐠ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("mārk 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ᒫᕒᐠ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (crk)", () => {
		const samples = [
			"Oo Meyo Achimoowin St Mark 1:1",
			"sēnt mārk 1:1",
			"ᓭᐣᐟ ᒫᕒᐠ 1:1",
			"Mark 1:1",
			"mārk 1:1",
			"Mrk 1:1",
			"ᒫᕒᐠ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (crk)", () => {
		assert.equal(p.parse("sēnt lok 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ᓭᐣᐟ ᓬᐅᐠ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luke 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lok 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ᓬᐅᐠ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (crk)", () => {
		const samples = [
			"sēnt lok 1:1",
			"ᓭᐣᐟ ᓬᐅᐠ 1:1",
			"Luke 1:1",
			"Lok 1:1",
			"ᓬᐅᐠ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (crk)", () => {
		assert.equal(p.parse("Nistum Oo Mamowe Mussina̔humakāwin John 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 cān 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ᒑᐣ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. cān 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ᒑᐣ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("nistam cān 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("nistam ᒑᐣ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("nistam. cān 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("nistam. ᒑᐣ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ cān 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ ᒑᐣ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ. cān 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ. ᒑᐣ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ cān 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ ᒑᐣ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ. cān 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ. ᒑᐣ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (crk)", () => {
		const samples = [
			"Nistum Oo Mamowe Mussina̔humakāwin John 1:1",
			"1Jn 1:1",
			"1 cān 1:1",
			"1 ᒑᐣ 1:1",
			"1. cān 1:1",
			"1. ᒑᐣ 1:1",
			"nistam cān 1:1",
			"nistam ᒑᐣ 1:1",
			"nistam. cān 1:1",
			"nistam. ᒑᐣ 1:1",
			"ᓂᐢᑕᑦ cān 1:1",
			"ᓂᐢᑕᑦ ᒑᐣ 1:1",
			"ᓂᐢᑕᑦ. cān 1:1",
			"ᓂᐢᑕᑦ. ᒑᐣ 1:1",
			"ᓂᐢᑕᒼ cān 1:1",
			"ᓂᐢᑕᒼ ᒑᐣ 1:1",
			"ᓂᐢᑕᒼ. cān 1:1",
			"ᓂᐢᑕᒼ. ᒑᐣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (crk)", () => {
		assert.equal(p.parse("nistwāw cān 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("ᓂᐢᑖᐧᐤ ᒑᐣ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 cān 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ᒑᐣ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (crk)", () => {
		const samples = [
			"nistwāw cān 1:1",
			"ᓂᐢᑖᐧᐤ ᒑᐣ 1:1",
			"3 cān 1:1",
			"3 ᒑᐣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (crk)", () => {
		assert.equal(p.parse("Oo Meyo Achimoowin St John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("sēnt cān 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ᓭᐣᐟ ᒑᐣ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("John 1:1").osis(), "John.1.1");
		assert.equal(p.parse("cān 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jhn 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ᒑᐣ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (crk)", () => {
		const samples = [
			"Oo Meyo Achimoowin St John 1:1",
			"sēnt cān 1:1",
			"ᓭᐣᐟ ᒑᐣ 1:1",
			"John 1:1",
			"cān 1:1",
			"Jhn 1:1",
			"ᒑᐣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (crk)", () => {
		assert.equal(p.parse("2 cān 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ᒑᐣ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. cān 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ᒑᐣ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("nīswāw cān 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("nīswāw ᒑᐣ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("nīswāw. cān 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("nīswāw. ᒑᐣ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ cān 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ ᒑᐣ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ. cān 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ. ᒑᐣ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (crk)", () => {
		const samples = [
			"2 cān 1:1",
			"2 ᒑᐣ 1:1",
			"2. cān 1:1",
			"2. ᒑᐣ 1:1",
			"nīswāw cān 1:1",
			"nīswāw ᒑᐣ 1:1",
			"nīswāw. cān 1:1",
			"nīswāw. ᒑᐣ 1:1",
			"ᓃᓵᐧᐤ cān 1:1",
			"ᓃᓵᐧᐤ ᒑᐣ 1:1",
			"ᓃᓵᐧᐤ. cān 1:1",
			"ᓃᓵᐧᐤ. ᒑᐣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (crk)", () => {
		assert.equal(p.parse("isihcikēwiniwāwa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ᐃᓯᐦᒋᑫᐃᐧᓂᐋᐧᐊᐧ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Acts 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (crk)", () => {
		const samples = [
			"isihcikēwiniwāwa 1:1",
			"ᐃᓯᐦᒋᑫᐃᐧᓂᐋᐧᐊᐧ 1:1",
			"Acts 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (crk)", () => {
		assert.equal(p.parse("Romana 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ᕒᐅᒪᓇ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (crk)", () => {
		const samples = [
			"Romana 1:1",
			"ᕒᐅᒪᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (crk)", () => {
		assert.equal(p.parse("1 karintiyana 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ᑲᕒᐃᐣᑎᔭᓇ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. karintiyana 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ᑲᕒᐃᐣᑎᔭᓇ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("nistam karintiyana 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("nistam ᑲᕒᐃᐣᑎᔭᓇ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("nistam. karintiyana 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("nistam. ᑲᕒᐃᐣᑎᔭᓇ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ karintiyana 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ ᑲᕒᐃᐣᑎᔭᓇ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ. karintiyana 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ. ᑲᕒᐃᐣᑎᔭᓇ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ karintiyana 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ ᑲᕒᐃᐣᑎᔭᓇ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ. karintiyana 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ. ᑲᕒᐃᐣᑎᔭᓇ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (crk)", () => {
		const samples = [
			"1 karintiyana 1:1",
			"1 ᑲᕒᐃᐣᑎᔭᓇ 1:1",
			"1. karintiyana 1:1",
			"1. ᑲᕒᐃᐣᑎᔭᓇ 1:1",
			"nistam karintiyana 1:1",
			"nistam ᑲᕒᐃᐣᑎᔭᓇ 1:1",
			"nistam. karintiyana 1:1",
			"nistam. ᑲᕒᐃᐣᑎᔭᓇ 1:1",
			"ᓂᐢᑕᑦ karintiyana 1:1",
			"ᓂᐢᑕᑦ ᑲᕒᐃᐣᑎᔭᓇ 1:1",
			"ᓂᐢᑕᑦ. karintiyana 1:1",
			"ᓂᐢᑕᑦ. ᑲᕒᐃᐣᑎᔭᓇ 1:1",
			"ᓂᐢᑕᒼ karintiyana 1:1",
			"ᓂᐢᑕᒼ ᑲᕒᐃᐣᑎᔭᓇ 1:1",
			"ᓂᐢᑕᒼ. karintiyana 1:1",
			"ᓂᐢᑕᒼ. ᑲᕒᐃᐣᑎᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (crk)", () => {
		assert.equal(p.parse("2 karintiyana 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ᑲᕒᐃᐣᑎᔭᓇ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. karintiyana 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ᑲᕒᐃᐣᑎᔭᓇ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("nīswāw karintiyana 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("nīswāw ᑲᕒᐃᐣᑎᔭᓇ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("nīswāw. karintiyana 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("nīswāw. ᑲᕒᐃᐣᑎᔭᓇ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ karintiyana 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ ᑲᕒᐃᐣᑎᔭᓇ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ. karintiyana 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ. ᑲᕒᐃᐣᑎᔭᓇ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (crk)", () => {
		const samples = [
			"2 karintiyana 1:1",
			"2 ᑲᕒᐃᐣᑎᔭᓇ 1:1",
			"2. karintiyana 1:1",
			"2. ᑲᕒᐃᐣᑎᔭᓇ 1:1",
			"nīswāw karintiyana 1:1",
			"nīswāw ᑲᕒᐃᐣᑎᔭᓇ 1:1",
			"nīswāw. karintiyana 1:1",
			"nīswāw. ᑲᕒᐃᐣᑎᔭᓇ 1:1",
			"ᓃᓵᐧᐤ karintiyana 1:1",
			"ᓃᓵᐧᐤ ᑲᕒᐃᐣᑎᔭᓇ 1:1",
			"ᓃᓵᐧᐤ. karintiyana 1:1",
			"ᓃᓵᐧᐤ. ᑲᕒᐃᐣᑎᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (crk)", () => {
		assert.equal(p.parse("kalāsiyana 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ᑲᓬᐋᓯᔭᓇ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (crk)", () => {
		const samples = [
			"kalāsiyana 1:1",
			"ᑲᓬᐋᓯᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (crk)", () => {
		assert.equal(p.parse("kalēsiyana 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ᑲᓬᐁᓯᔭᓇ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (crk)", () => {
		const samples = [
			"kalēsiyana 1:1",
			"ᑲᓬᐁᓯᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (crk)", () => {
		assert.equal(p.parse("ipisiyana 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ᐃᐱᓯᔭᓇ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (crk)", () => {
		const samples = [
			"ipisiyana 1:1",
			"ᐃᐱᓯᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (crk)", () => {
		assert.equal(p.parse("pilipiyana 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ᐱᓬᐃᐱᔭᓇ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (crk)", () => {
		const samples = [
			"pilipiyana 1:1",
			"ᐱᓬᐃᐱᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (crk)", () => {
		assert.equal(p.parse("1 tēsalāniyana 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ᑌᓴᓬᐋᓂᔭᓇ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. tēsalāniyana 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ᑌᓴᓬᐋᓂᔭᓇ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("nistam tēsalāniyana 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("nistam ᑌᓴᓬᐋᓂᔭᓇ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("nistam. tēsalāniyana 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("nistam. ᑌᓴᓬᐋᓂᔭᓇ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ tēsalāniyana 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ ᑌᓴᓬᐋᓂᔭᓇ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ. tēsalāniyana 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ. ᑌᓴᓬᐋᓂᔭᓇ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ tēsalāniyana 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ ᑌᓴᓬᐋᓂᔭᓇ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ. tēsalāniyana 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ. ᑌᓴᓬᐋᓂᔭᓇ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (crk)", () => {
		const samples = [
			"1 tēsalāniyana 1:1",
			"1 ᑌᓴᓬᐋᓂᔭᓇ 1:1",
			"1. tēsalāniyana 1:1",
			"1. ᑌᓴᓬᐋᓂᔭᓇ 1:1",
			"nistam tēsalāniyana 1:1",
			"nistam ᑌᓴᓬᐋᓂᔭᓇ 1:1",
			"nistam. tēsalāniyana 1:1",
			"nistam. ᑌᓴᓬᐋᓂᔭᓇ 1:1",
			"ᓂᐢᑕᑦ tēsalāniyana 1:1",
			"ᓂᐢᑕᑦ ᑌᓴᓬᐋᓂᔭᓇ 1:1",
			"ᓂᐢᑕᑦ. tēsalāniyana 1:1",
			"ᓂᐢᑕᑦ. ᑌᓴᓬᐋᓂᔭᓇ 1:1",
			"ᓂᐢᑕᒼ tēsalāniyana 1:1",
			"ᓂᐢᑕᒼ ᑌᓴᓬᐋᓂᔭᓇ 1:1",
			"ᓂᐢᑕᒼ. tēsalāniyana 1:1",
			"ᓂᐢᑕᒼ. ᑌᓴᓬᐋᓂᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (crk)", () => {
		assert.equal(p.parse("2 tēsalāniyana 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ᑌᓴᓬᐋᓂᔭᓇ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. tēsalāniyana 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ᑌᓴᓬᐋᓂᔭᓇ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("nīswāw tēsalāniyana 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("nīswāw ᑌᓴᓬᐋᓂᔭᓇ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("nīswāw. tēsalāniyana 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("nīswāw. ᑌᓴᓬᐋᓂᔭᓇ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ tēsalāniyana 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ ᑌᓴᓬᐋᓂᔭᓇ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ. tēsalāniyana 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ. ᑌᓴᓬᐋᓂᔭᓇ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (crk)", () => {
		const samples = [
			"2 tēsalāniyana 1:1",
			"2 ᑌᓴᓬᐋᓂᔭᓇ 1:1",
			"2. tēsalāniyana 1:1",
			"2. ᑌᓴᓬᐋᓂᔭᓇ 1:1",
			"nīswāw tēsalāniyana 1:1",
			"nīswāw ᑌᓴᓬᐋᓂᔭᓇ 1:1",
			"nīswāw. tēsalāniyana 1:1",
			"nīswāw. ᑌᓴᓬᐋᓂᔭᓇ 1:1",
			"ᓃᓵᐧᐤ tēsalāniyana 1:1",
			"ᓃᓵᐧᐤ ᑌᓴᓬᐋᓂᔭᓇ 1:1",
			"ᓃᓵᐧᐤ. tēsalāniyana 1:1",
			"ᓃᓵᐧᐤ. ᑌᓴᓬᐋᓂᔭᓇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (crk)", () => {
		assert.equal(p.parse("1 timatī 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ᑎᒪᑏ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. timatī 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ᑎᒪᑏ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("nistam timatī 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("nistam ᑎᒪᑏ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("nistam. timatī 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("nistam. ᑎᒪᑏ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ timatī 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ ᑎᒪᑏ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ. timatī 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ. ᑎᒪᑏ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ timatī 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ ᑎᒪᑏ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ. timatī 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ. ᑎᒪᑏ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (crk)", () => {
		const samples = [
			"1 timatī 1:1",
			"1 ᑎᒪᑏ 1:1",
			"1. timatī 1:1",
			"1. ᑎᒪᑏ 1:1",
			"nistam timatī 1:1",
			"nistam ᑎᒪᑏ 1:1",
			"nistam. timatī 1:1",
			"nistam. ᑎᒪᑏ 1:1",
			"ᓂᐢᑕᑦ timatī 1:1",
			"ᓂᐢᑕᑦ ᑎᒪᑏ 1:1",
			"ᓂᐢᑕᑦ. timatī 1:1",
			"ᓂᐢᑕᑦ. ᑎᒪᑏ 1:1",
			"ᓂᐢᑕᒼ timatī 1:1",
			"ᓂᐢᑕᒼ ᑎᒪᑏ 1:1",
			"ᓂᐢᑕᒼ. timatī 1:1",
			"ᓂᐢᑕᒼ. ᑎᒪᑏ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (crk)", () => {
		assert.equal(p.parse("2 timatī 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ᑎᒪᑏ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. timatī 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ᑎᒪᑏ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("nīswāw timatī 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("nīswāw ᑎᒪᑏ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("nīswāw. timatī 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("nīswāw. ᑎᒪᑏ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ timatī 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ ᑎᒪᑏ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ. timatī 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ. ᑎᒪᑏ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (crk)", () => {
		const samples = [
			"2 timatī 1:1",
			"2 ᑎᒪᑏ 1:1",
			"2. timatī 1:1",
			"2. ᑎᒪᑏ 1:1",
			"nīswāw timatī 1:1",
			"nīswāw ᑎᒪᑏ 1:1",
			"nīswāw. timatī 1:1",
			"nīswāw. ᑎᒪᑏ 1:1",
			"ᓃᓵᐧᐤ timatī 1:1",
			"ᓃᓵᐧᐤ ᑎᒪᑏ 1:1",
			"ᓃᓵᐧᐤ. timatī 1:1",
			"ᓃᓵᐧᐤ. ᑎᒪᑏ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (crk)", () => {
		assert.equal(p.parse("tāitas 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ᑖᐃᑕᐢ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (crk)", () => {
		const samples = [
			"tāitas 1:1",
			"ᑖᐃᑕᐢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (crk)", () => {
		assert.equal(p.parse("pāiliman 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ᐹᐃᓬᐃᒪᐣ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (crk)", () => {
		const samples = [
			"pāiliman 1:1",
			"ᐹᐃᓬᐃᒪᐣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (crk)", () => {
		assert.equal(p.parse("hiparowa 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ᐦᐃᐸᕒᐅᐊᐧ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (crk)", () => {
		const samples = [
			"hiparowa 1:1",
			"ᐦᐃᐸᕒᐅᐊᐧ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (crk)", () => {
		assert.equal(p.parse("cēmis 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("James 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ᒉᒥᐢ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (crk)", () => {
		const samples = [
			"cēmis 1:1",
			"James 1:1",
			"ᒉᒥᐢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (crk)", () => {
		assert.equal(p.parse("1 pitar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pitar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ᐱᑕᕒ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. pitar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pitar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ᐱᑕᕒ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("nistam pitar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("nistam Pitar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("nistam ᐱᑕᕒ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("nistam. pitar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("nistam. Pitar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("nistam. ᐱᑕᕒ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ pitar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ Pitar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ ᐱᑕᕒ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ. pitar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ. Pitar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓂᐢᑕᑦ. ᐱᑕᕒ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ pitar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ Pitar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ ᐱᑕᕒ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ. pitar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ. Pitar 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("ᓂᐢᑕᒼ. ᐱᑕᕒ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (crk)", () => {
		const samples = [
			"1 pitar 1:1",
			"1 Pitar 1:1",
			"1 ᐱᑕᕒ 1:1",
			"1. pitar 1:1",
			"1. Pitar 1:1",
			"1. ᐱᑕᕒ 1:1",
			"nistam pitar 1:1",
			"nistam Pitar 1:1",
			"nistam ᐱᑕᕒ 1:1",
			"nistam. pitar 1:1",
			"nistam. Pitar 1:1",
			"nistam. ᐱᑕᕒ 1:1",
			"ᓂᐢᑕᑦ pitar 1:1",
			"ᓂᐢᑕᑦ Pitar 1:1",
			"ᓂᐢᑕᑦ ᐱᑕᕒ 1:1",
			"ᓂᐢᑕᑦ. pitar 1:1",
			"ᓂᐢᑕᑦ. Pitar 1:1",
			"ᓂᐢᑕᑦ. ᐱᑕᕒ 1:1",
			"ᓂᐢᑕᒼ pitar 1:1",
			"ᓂᐢᑕᒼ Pitar 1:1",
			"ᓂᐢᑕᒼ ᐱᑕᕒ 1:1",
			"ᓂᐢᑕᒼ. pitar 1:1",
			"ᓂᐢᑕᒼ. Pitar 1:1",
			"ᓂᐢᑕᒼ. ᐱᑕᕒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (crk)", () => {
		assert.equal(p.parse("2 pitar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pitar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ᐱᑕᕒ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. pitar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pitar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ᐱᑕᕒ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("nīswāw pitar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("nīswāw Pitar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("nīswāw ᐱᑕᕒ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("nīswāw. pitar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("nīswāw. Pitar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("nīswāw. ᐱᑕᕒ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ pitar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ Pitar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ ᐱᑕᕒ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ. pitar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ. Pitar 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("ᓃᓵᐧᐤ. ᐱᑕᕒ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (crk)", () => {
		const samples = [
			"2 pitar 1:1",
			"2 Pitar 1:1",
			"2 ᐱᑕᕒ 1:1",
			"2. pitar 1:1",
			"2. Pitar 1:1",
			"2. ᐱᑕᕒ 1:1",
			"nīswāw pitar 1:1",
			"nīswāw Pitar 1:1",
			"nīswāw ᐱᑕᕒ 1:1",
			"nīswāw. pitar 1:1",
			"nīswāw. Pitar 1:1",
			"nīswāw. ᐱᑕᕒ 1:1",
			"ᓃᓵᐧᐤ pitar 1:1",
			"ᓃᓵᐧᐤ Pitar 1:1",
			"ᓃᓵᐧᐤ ᐱᑕᕒ 1:1",
			"ᓃᓵᐧᐤ. pitar 1:1",
			"ᓃᓵᐧᐤ. Pitar 1:1",
			"ᓃᓵᐧᐤ. ᐱᑕᕒ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (crk)", () => {
		assert.equal(p.parse("cot 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ᒍᐟ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (crk)", () => {
		const samples = [
			"cot 1:1",
			"ᒍᐟ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (crk)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (crk)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Nistum Oo Mamowe Mussina̔humakāwin John - nistwāw cān").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Nistum Oo Mamowe Mussina̔humakāwin John – nistwāw cān").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Nistum Oo Mamowe Mussina̔humakāwin John — nistwāw cān").osis(), "1John.1-3John.1");
	});
});
