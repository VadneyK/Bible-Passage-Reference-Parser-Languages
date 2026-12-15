import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/haw.js";

describe("Localized book Gen (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (haw)", () => {
		assert.equal(p.parse("Ka Buke Mua A Mose, I Kapa ʻIa Kinohi 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (haw)", () => {
		const samples = [
			"Ka Buke Mua A Mose, I Kapa ʻIa Kinohi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (haw)", () => {
		assert.equal(p.parse("Ka Buke ʻAlua A Mose, I Kapa ʻIa Puka ʻAna 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (haw)", () => {
		const samples = [
			"Ka Buke ʻAlua A Mose, I Kapa ʻIa Puka ʻAna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (haw)", () => {
		assert.equal(p.parse("Ka Buke ʻAkolu A Mose, I Kapa ʻIa ʻOihana Kahuna 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (haw)", () => {
		const samples = [
			"Ka Buke ʻAkolu A Mose, I Kapa ʻIa ʻOihana Kahuna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (haw)", () => {
		assert.equal(p.parse("Ka Buke ʻAhā A Mose, I Kapa ʻIa Nā Helu 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (haw)", () => {
		const samples = [
			"Ka Buke ʻAhā A Mose, I Kapa ʻIa Nā Helu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (haw)", () => {
		assert.equal(p.parse("Ke Kanikau A Ieremia 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (haw)", () => {
		const samples = [
			"Ke Kanikau A Ieremia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (haw)", () => {
		assert.equal(p.parse("Ka Hōʻike ʻAna A Ioane Ka Haipule 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (haw)", () => {
		const samples = [
			"Ka Hōʻike ʻAna A Ioane Ka Haipule 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (haw)", () => {
		assert.equal(p.parse("Ka Buke ʻAlima A Mose, I Kapa ʻIa Kānāwai Lua 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (haw)", () => {
		const samples = [
			"Ka Buke ʻAlima A Mose, I Kapa ʻIa Kānāwai Lua 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (haw)", () => {
		assert.equal(p.parse("Ka Buke A Iosua 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (haw)", () => {
		const samples = [
			"Ka Buke A Iosua 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (haw)", () => {
		assert.equal(p.parse("Ka Buke No Nā Luna Kānāwai 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (haw)", () => {
		const samples = [
			"Ka Buke No Nā Luna Kānāwai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (haw)", () => {
		assert.equal(p.parse("Ka Buke No Ruta 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (haw)", () => {
		const samples = [
			"Ka Buke No Ruta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (haw)", () => {
		assert.equal(p.parse("Ka Wānana A ʻIsaia 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (haw)", () => {
		const samples = [
			"Ka Wānana A ʻIsaia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (haw)", () => {
		assert.equal(p.parse("Ka Buke Mua A Samuʻela 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (haw)", () => {
		const samples = [
			"Ka Buke Mua A Samuʻela 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (haw)", () => {
		assert.equal(p.parse("Ka Buke ʻAlua A Samuʻela 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (haw)", () => {
		const samples = [
			"Ka Buke ʻAlua A Samuʻela 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (haw)", () => {
		assert.equal(p.parse("Ka Buke Mua No Nā Aliʻi 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (haw)", () => {
		const samples = [
			"Ka Buke Mua No Nā Aliʻi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (haw)", () => {
		assert.equal(p.parse("Ka Buke ʻAlua No Nā Aliʻi 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (haw)", () => {
		const samples = [
			"Ka Buke ʻAlua No Nā Aliʻi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (haw)", () => {
		assert.equal(p.parse("Ka Buke Mua O Ka ʻOihana Aliʻi 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (haw)", () => {
		const samples = [
			"Ka Buke Mua O Ka ʻOihana Aliʻi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (haw)", () => {
		assert.equal(p.parse("Ka Buke ʻAlua O Ka ʻOihana Aliʻi 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (haw)", () => {
		const samples = [
			"Ka Buke ʻAlua O Ka ʻOihana Aliʻi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (haw)", () => {
		assert.equal(p.parse("Ka Buke A ʻEzera 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (haw)", () => {
		const samples = [
			"Ka Buke A ʻEzera 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (haw)", () => {
		assert.equal(p.parse("Ka Buke A Nehemia 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (haw)", () => {
		const samples = [
			"Ka Buke A Nehemia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (haw)", () => {
		assert.equal(p.parse("Ka Buke No ʻEsetera 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (haw)", () => {
		const samples = [
			"Ka Buke No ʻEsetera 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (haw)", () => {
		assert.equal(p.parse("Ka Buke No Ioba 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (haw)", () => {
		const samples = [
			"Ka Buke No Ioba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (haw)", () => {
		assert.equal(p.parse("Ka Buke O Nā Halelū 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (haw)", () => {
		const samples = [
			"Ka Buke O Nā Halelū 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (haw)", () => {
		assert.equal(p.parse("Nā ʻŌlelo Akamai A Solomona 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (haw)", () => {
		const samples = [
			"Nā ʻŌlelo Akamai A Solomona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (haw)", () => {
		assert.equal(p.parse("Ke Kahuna 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (haw)", () => {
		const samples = [
			"Ke Kahuna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (haw)", () => {
		assert.equal(p.parse("Ke Mele A Solomona 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (haw)", () => {
		const samples = [
			"Ke Mele A Solomona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (haw)", () => {
		assert.equal(p.parse("Ka Wānana A Ieremia 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (haw)", () => {
		const samples = [
			"Ka Wānana A Ieremia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (haw)", () => {
		assert.equal(p.parse("Ka Wānana A ʻEzekiʻela 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (haw)", () => {
		const samples = [
			"Ka Wānana A ʻEzekiʻela 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (haw)", () => {
		assert.equal(p.parse("Ka Buke No Daniʻela 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (haw)", () => {
		const samples = [
			"Ka Buke No Daniʻela 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (haw)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (haw)", () => {
		const samples = [
			"Hosea 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (haw)", () => {
		assert.equal(p.parse("Ioʻela 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (haw)", () => {
		const samples = [
			"Ioʻela 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (haw)", () => {
		assert.equal(p.parse("ʻAmosa 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (haw)", () => {
		const samples = [
			"ʻAmosa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (haw)", () => {
		assert.equal(p.parse("ʻObadia 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (haw)", () => {
		const samples = [
			"ʻObadia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (haw)", () => {
		assert.equal(p.parse("Iona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (haw)", () => {
		const samples = [
			"Iona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (haw)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (haw)", () => {
		const samples = [
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (haw)", () => {
		assert.equal(p.parse("Nahuma 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (haw)", () => {
		const samples = [
			"Nahuma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (haw)", () => {
		assert.equal(p.parse("Habakuka 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (haw)", () => {
		const samples = [
			"Habakuka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (haw)", () => {
		assert.equal(p.parse("Zepania 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (haw)", () => {
		const samples = [
			"Zepania 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (haw)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (haw)", () => {
		const samples = [
			"Hagai 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (haw)", () => {
		assert.equal(p.parse("Zekaria 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (haw)", () => {
		const samples = [
			"Zekaria 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (haw)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (haw)", () => {
		const samples = [
			"Malaki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (haw)", () => {
		assert.equal(p.parse("Ka ʻEuanelio I Kākau ʻIa Ai E Mataio 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (haw)", () => {
		const samples = [
			"Ka ʻEuanelio I Kākau ʻIa Ai E Mataio 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (haw)", () => {
		assert.equal(p.parse("Ka ʻEuanelio I Kākau ʻIa Ai E Mareko 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (haw)", () => {
		const samples = [
			"Ka ʻEuanelio I Kākau ʻIa Ai E Mareko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (haw)", () => {
		assert.equal(p.parse("Ka ʻEuanelio I Kākau ʻIa Ai E Luka 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (haw)", () => {
		const samples = [
			"Ka ʻEuanelio I Kākau ʻIa Ai E Luka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole Hoʻolaha Mua A Ioane 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole Hoʻolaha Mua A Ioane 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole Lua A Ioane 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole Lua A Ioane 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole Kolu A Ioane 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole Kolu A Ioane 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (haw)", () => {
		assert.equal(p.parse("Ka ʻEuanelio I Kākau ʻIa Ai E Ioane 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (haw)", () => {
		const samples = [
			"Ka ʻEuanelio I Kākau ʻIa Ai E Ioane 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (haw)", () => {
		assert.equal(p.parse("Nā ʻOihana A Ka Poʻe Lunaʻōlelo 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (haw)", () => {
		const samples = [
			"Nā ʻOihana A Ka Poʻe Lunaʻōlelo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole A Paulo Ka Lunaʻōlelo I Ko Roma 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole A Paulo Ka Lunaʻōlelo I Ko Roma 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole Mua A Paulo Ka Lunaʻōlelo I Ko Korineto 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole Mua A Paulo Ka Lunaʻōlelo I Ko Korineto 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole Lua A Paulo Ka Lunaʻōlelo I Ko Korineto 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole Lua A Paulo Ka Lunaʻōlelo I Ko Korineto 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole A Paulo Ka Lunaʻōlelo I Ko Kolosa 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole A Paulo Ka Lunaʻōlelo I Ko Kolosa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole A Paulo Ka Lunaʻōlelo I Ko Galatia 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole A Paulo Ka Lunaʻōlelo I Ko Galatia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole A Paulo Ka Lunaʻōlelo I Ko ʻEpeso 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole A Paulo Ka Lunaʻōlelo I Ko ʻEpeso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole A Paulo Ka Lunaʻōlelo I Ko Pilipi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole A Paulo Ka Lunaʻōlelo I Ko Pilipi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole Mua A Paulo Ka Lunaʻōlelo I Ko Tesalonike 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole Mua A Paulo Ka Lunaʻōlelo I Ko Tesalonike 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole Lua A Paulo Ka Lunaʻōlelo I Ko Tesalonike 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole Lua A Paulo Ka Lunaʻōlelo I Ko Tesalonike 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole Mua A Paulo Ka Lunaʻōlelo Iā Timoteo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole Mua A Paulo Ka Lunaʻōlelo Iā Timoteo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole Lua A Paulo Ka Lunaʻōlelo Iā Timoteo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole Lua A Paulo Ka Lunaʻōlelo Iā Timoteo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole A Paulo Iā Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole A Paulo Iā Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole A Paulo Iā Pilemona 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole A Paulo Iā Pilemona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole A Paulo Ka Lunaʻōlelo I Ko Hebera 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole A Paulo Ka Lunaʻōlelo I Ko Hebera 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole Hoʻolaha A Iakobo 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole Hoʻolaha A Iakobo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole Hoʻolaha Mua A Petero 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole Hoʻolaha Mua A Petero 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole Hoʻolaha ʻAlua A Petero 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole Hoʻolaha ʻAlua A Petero 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (haw)", () => {
		assert.equal(p.parse("ʻO Ka ʻEpisetole Hoʻolaha A Iuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (haw)", () => {
		const samples = [
			"ʻO Ka ʻEpisetole Hoʻolaha A Iuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (haw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (haw)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ʻO Ka ʻEpisetole Hoʻolaha Mua A Ioane - ʻO Ka ʻEpisetole Kolu A Ioane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ʻO Ka ʻEpisetole Hoʻolaha Mua A Ioane – ʻO Ka ʻEpisetole Kolu A Ioane").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ʻO Ka ʻEpisetole Hoʻolaha Mua A Ioane — ʻO Ka ʻEpisetole Kolu A Ioane").osis(), "1John.1-3John.1");
	});
});
