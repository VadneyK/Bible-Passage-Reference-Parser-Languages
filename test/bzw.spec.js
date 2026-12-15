import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bzw.js";

describe("Localized book Gen (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (bzw)", () => {
		assert.equal(p.parse("Umozhigo 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Umoz 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (bzw)", () => {
		const samples = [
			"Umozhigo 1:1",
			"Umoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (bzw)", () => {
		assert.equal(p.parse("Ụbanụ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ụban 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (bzw)", () => {
		const samples = [
			"Ụbanụ 1:1",
			"Ụban 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (bzw)", () => {
		assert.equal(p.parse("Livai 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Liv 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (bzw)", () => {
		const samples = [
			"Livai 1:1",
			"Liv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (bzw)", () => {
		assert.equal(p.parse("Tɛrɛcɛ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Tɛrɛ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (bzw)", () => {
		const samples = [
			"Tɛrɛcɛ 1:1",
			"Tɛrɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (bzw)", () => {
		assert.equal(p.parse("U'wo-ụzhɛla 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("U'wo 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (bzw)", () => {
		const samples = [
			"U'wo-ụzhɛla 1:1",
			"U'wo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bzw)", () => {
		assert.equal(p.parse("N-ndumwa Tɛkapɛshɛnga 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("N-ndu 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bzw)", () => {
		const samples = [
			"N-ndumwa Tɛkapɛshɛnga 1:1",
			"N-ndu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (bzw)", () => {
		assert.equal(p.parse("Undwa Tukwabilana 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Undwa 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (bzw)", () => {
		const samples = [
			"Undwa Tukwabilana 1:1",
			"Undwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (bzw)", () => {
		assert.equal(p.parse("Joshua 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Josh 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (bzw)", () => {
		const samples = [
			"Joshua 1:1",
			"Josh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (bzw)", () => {
		assert.equal(p.parse("Ajɛmɛ-ụshɛrɛya 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Ajɛmɛ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (bzw)", () => {
		const samples = [
			"Ajɛmɛ-ụshɛrɛya 1:1",
			"Ajɛmɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (bzw)", () => {
		assert.equal(p.parse("Rutu 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (bzw)", () => {
		const samples = [
			"Rutu 1:1",
			"Rut 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (bzw)", () => {
		assert.equal(p.parse("Ayizaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ayiz 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (bzw)", () => {
		const samples = [
			"Ayizaya 1:1",
			"Ayiz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (bzw)", () => {
		assert.equal(p.parse("1 Samuɛl Uhiiŋ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samuɛl Uhiiŋ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (bzw)", () => {
		const samples = [
			"1 Samuɛl Uhiiŋ 1:1",
			"1 Sam 1:1",
			"1. Samuɛl Uhiiŋ 1:1",
			"1. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (bzw)", () => {
		assert.equal(p.parse("2 Samuɛl Uyebi 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samuɛl Uyebi 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (bzw)", () => {
		const samples = [
			"2 Samuɛl Uyebi 1:1",
			"2 Sam 1:1",
			"2. Samuɛl Uyebi 1:1",
			"2. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (bzw)", () => {
		assert.equal(p.parse("1 Shɛgwuma Shi Hiiŋ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Shɛgwu 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Shɛgwuma Shi Hiiŋ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Shɛgwu 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (bzw)", () => {
		const samples = [
			"1 Shɛgwuma Shi Hiiŋ 1:1",
			"1 Shɛgwu 1:1",
			"1. Shɛgwuma Shi Hiiŋ 1:1",
			"1. Shɛgwu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (bzw)", () => {
		assert.equal(p.parse("2 Shɛgwuma Shi Yebi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Shɛgwu 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Shɛgwuma Shi Yebi 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Shɛgwu 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (bzw)", () => {
		const samples = [
			"2 Shɛgwuma Shi Yebi 1:1",
			"2 Shɛgwu 1:1",
			"2. Shɛgwuma Shi Yebi 1:1",
			"2. Shɛgwu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (bzw)", () => {
		assert.equal(p.parse("1 Shɛrụ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Shɛrụ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Shɛrụkwụkwụ Shi Hiiŋ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (bzw)", () => {
		const samples = [
			"1 Shɛrụ 1:1",
			"1. Shɛrụ 1:1",
			"Shɛrụkwụkwụ Shi Hiiŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (bzw)", () => {
		assert.equal(p.parse("2 Shɛrụkwụkwụ Shi Yebi 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Shɛrụ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Shɛrụkwụkwụ Shi Yebi 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Shɛrụ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (bzw)", () => {
		const samples = [
			"2 Shɛrụkwụkwụ Shi Yebi 1:1",
			"2 Shɛrụ 1:1",
			"2. Shɛrụkwụkwụ Shi Yebi 1:1",
			"2. Shɛrụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (bzw)", () => {
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (bzw)", () => {
		const samples = [
			"Ezra 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (bzw)", () => {
		assert.equal(p.parse("Nehemaya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehi 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (bzw)", () => {
		const samples = [
			"Nehemaya 1:1",
			"Nehi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (bzw)", () => {
		assert.equal(p.parse("Esta 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (bzw)", () => {
		const samples = [
			"Esta 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (bzw)", () => {
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (bzw)", () => {
		const samples = [
			"Job 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (bzw)", () => {
		assert.equal(p.parse("Shɛzunga Tuzungangana Agwangwama 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Shɛzu 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (bzw)", () => {
		const samples = [
			"Shɛzunga Tuzungangana Agwangwama 1:1",
			"Shɛzu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (bzw)", () => {
		assert.equal(p.parse("Utakadawe Eshi 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Eshi 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (bzw)", () => {
		const samples = [
			"Utakadawe Eshi 1:1",
			"Eshi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (bzw)", () => {
		assert.equal(p.parse("Bi'enenji 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Bi'ene 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (bzw)", () => {
		const samples = [
			"Bi'enenji 1:1",
			"Bi'ene 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (bzw)", () => {
		assert.equal(p.parse("Azunga Shɛzunga 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Azu 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (bzw)", () => {
		const samples = [
			"Azunga Shɛzunga 1:1",
			"Azu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (bzw)", () => {
		assert.equal(p.parse("Jɛrɛmia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jɛrɛ 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (bzw)", () => {
		const samples = [
			"Jɛrɛmia 1:1",
			"Jɛrɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (bzw)", () => {
		assert.equal(p.parse("Izikɛl 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Izik 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (bzw)", () => {
		const samples = [
			"Izikɛl 1:1",
			"Izik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (bzw)", () => {
		assert.equal(p.parse("Daniɛl 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (bzw)", () => {
		const samples = [
			"Daniɛl 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (bzw)", () => {
		assert.equal(p.parse("Hosia 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (bzw)", () => {
		const samples = [
			"Hosia 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (bzw)", () => {
		assert.equal(p.parse("Joɛl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (bzw)", () => {
		const samples = [
			"Joɛl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (bzw)", () => {
		assert.equal(p.parse("Emos 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (bzw)", () => {
		const samples = [
			"Emos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (bzw)", () => {
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (bzw)", () => {
		const samples = [
			"Obadia 1:1",
			"Obad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (bzw)", () => {
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (bzw)", () => {
		const samples = [
			"Jona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (bzw)", () => {
		assert.equal(p.parse("Maika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Maik 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (bzw)", () => {
		const samples = [
			"Maika 1:1",
			"Maik 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (bzw)", () => {
		assert.equal(p.parse("Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahu 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (bzw)", () => {
		const samples = [
			"Nahum 1:1",
			"Nahu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (bzw)", () => {
		assert.equal(p.parse("Habakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Haba 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (bzw)", () => {
		const samples = [
			"Habakuk 1:1",
			"Haba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (bzw)", () => {
		assert.equal(p.parse("Zɛfania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zɛfa 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (bzw)", () => {
		const samples = [
			"Zɛfania 1:1",
			"Zɛfa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (bzw)", () => {
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haga 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (bzw)", () => {
		const samples = [
			"Hagai 1:1",
			"Haga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (bzw)", () => {
		assert.equal(p.parse("Zɛkaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zɛka 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (bzw)", () => {
		const samples = [
			"Zɛkaria 1:1",
			"Zɛka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (bzw)", () => {
		assert.equal(p.parse("Malakai 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mala 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (bzw)", () => {
		const samples = [
			"Malakai 1:1",
			"Mala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bzw)", () => {
		assert.equal(p.parse("Matiu 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bzw)", () => {
		const samples = [
			"Matiu 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bzw)", () => {
		assert.equal(p.parse("Mak 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bzw)", () => {
		const samples = [
			"Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bzw)", () => {
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bzw)", () => {
		const samples = [
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bzw)", () => {
		assert.equal(p.parse("Jon Tatụ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jon 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bzw)", () => {
		const samples = [
			"Jon Tatụ 1:1",
			"3 Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bzw)", () => {
		assert.equal(p.parse("1 Jon Hiiŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jon 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jon Hiiŋ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jon 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bzw)", () => {
		const samples = [
			"1 Jon Hiiŋ 1:1",
			"1 Jon 1:1",
			"1. Jon Hiiŋ 1:1",
			"1. Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bzw)", () => {
		assert.equal(p.parse("2 Jon Yebi 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jon 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jon Yebi 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jon 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bzw)", () => {
		const samples = [
			"2 Jon Yebi 1:1",
			"2 Jon 1:1",
			"2. Jon Yebi 1:1",
			"2. Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bzw)", () => {
		assert.equal(p.parse("Jon 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bzw)", () => {
		const samples = [
			"Jon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bzw)", () => {
		assert.equal(p.parse("Ugondu Wa Atumwa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ugo 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bzw)", () => {
		const samples = [
			"Ugondu Wa Atumwa 1:1",
			"Ugo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bzw)", () => {
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bzw)", () => {
		const samples = [
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bzw)", () => {
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Korint Hiiŋ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bzw)", () => {
		const samples = [
			"1 Kor 1:1",
			"1. Kor 1:1",
			"Korint Hiiŋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bzw)", () => {
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Korint Yebi 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bzw)", () => {
		const samples = [
			"2 Kor 1:1",
			"2. Kor 1:1",
			"Korint Yebi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bzw)", () => {
		assert.equal(p.parse("Kolosia 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolo 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bzw)", () => {
		const samples = [
			"Kolosia 1:1",
			"Kolo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bzw)", () => {
		assert.equal(p.parse("Galatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gala 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bzw)", () => {
		const samples = [
			"Galatia 1:1",
			"Gala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bzw)", () => {
		assert.equal(p.parse("Ɛfɛsɛs 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ɛfɛ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bzw)", () => {
		const samples = [
			"Ɛfɛsɛs 1:1",
			"Ɛfɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bzw)", () => {
		assert.equal(p.parse("Filipai 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fili 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bzw)", () => {
		const samples = [
			"Filipai 1:1",
			"Fili 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bzw)", () => {
		assert.equal(p.parse("1 Tɛsɛlonika Hiiŋ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tɛsɛ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsɛlonika Hiiŋ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tɛsɛ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bzw)", () => {
		const samples = [
			"1 Tɛsɛlonika Hiiŋ 1:1",
			"1 Tɛsɛ 1:1",
			"1. Tɛsɛlonika Hiiŋ 1:1",
			"1. Tɛsɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bzw)", () => {
		assert.equal(p.parse("2 Tɛsɛlonika Yebi 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tɛsɛ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsɛlonika Yebi 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tɛsɛ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bzw)", () => {
		const samples = [
			"2 Tɛsɛlonika Yebi 1:1",
			"2 Tɛsɛ 1:1",
			"2. Tɛsɛlonika Yebi 1:1",
			"2. Tɛsɛ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bzw)", () => {
		assert.equal(p.parse("1 Timoti Hiiŋ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti Hiiŋ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timo 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bzw)", () => {
		const samples = [
			"1 Timoti Hiiŋ 1:1",
			"1 Timo 1:1",
			"1. Timoti Hiiŋ 1:1",
			"1. Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bzw)", () => {
		assert.equal(p.parse("2 Timoti Yebi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti Yebi 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timo 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bzw)", () => {
		const samples = [
			"2 Timoti Yebi 1:1",
			"2 Timo 1:1",
			"2. Timoti Yebi 1:1",
			"2. Timo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bzw)", () => {
		assert.equal(p.parse("Taitos 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tait 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bzw)", () => {
		const samples = [
			"Taitos 1:1",
			"Tait 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bzw)", () => {
		assert.equal(p.parse("Filimon 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filim 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bzw)", () => {
		const samples = [
			"Filimon 1:1",
			"Filim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bzw)", () => {
		assert.equal(p.parse("Ehibru 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ehib 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bzw)", () => {
		const samples = [
			"Ehibru 1:1",
			"Ehib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bzw)", () => {
		assert.equal(p.parse("Jemis 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jem 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bzw)", () => {
		const samples = [
			"Jemis 1:1",
			"Jem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bzw)", () => {
		assert.equal(p.parse("1 Pita Hiiŋ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pita 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita Hiiŋ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pita 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bzw)", () => {
		const samples = [
			"1 Pita Hiiŋ 1:1",
			"1 Pita 1:1",
			"1. Pita Hiiŋ 1:1",
			"1. Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bzw)", () => {
		assert.equal(p.parse("2 Pita Yebi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pita 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita Yebi 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pita 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bzw)", () => {
		const samples = [
			"2 Pita Yebi 1:1",
			"2 Pita 1:1",
			"2. Pita Yebi 1:1",
			"2. Pita 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bzw)", () => {
		assert.equal(p.parse("Judu 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bzw)", () => {
		const samples = [
			"Judu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bzw)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bzw)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jon Hiiŋ - Jon Tatụ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jon Hiiŋ – Jon Tatụ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Jon Hiiŋ — Jon Tatụ").osis(), "1John.1-3John.1");
	});
});
