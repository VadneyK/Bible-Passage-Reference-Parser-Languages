import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/kin.js";

describe("Localized book Gen (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (kin)", () => {
		assert.equal(p.parse("Intangiriro 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Itangiriro 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Intang 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Itang 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Intg 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (kin)", () => {
		const samples = [
			"Intangiriro 1:1",
			"Itangiriro 1:1",
			"Intang 1:1",
			"Itang 1:1",
			"Intg 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (kin)", () => {
		assert.equal(p.parse("Ukuvanwa mu Misri 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Iyimukamisiri 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Iyim 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kuva 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kuv 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (kin)", () => {
		const samples = [
			"Ukuvanwa mu Misri 1:1",
			"Iyimukamisiri 1:1",
			"Iyim 1:1",
			"Kuva 1:1",
			"Kuv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (kin)", () => {
		assert.equal(p.parse("IbDan 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Beli 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (kin)", () => {
		const samples = [
			"IbDan 1:1",
			"Beli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (kin)", () => {
		assert.equal(p.parse("Abalevi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Abalewi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lewi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (kin)", () => {
		const samples = [
			"Abalevi 1:1",
			"Abalewi 1:1",
			"Lewi 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (kin)", () => {
		assert.equal(p.parse("Ibarura 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kubara 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Ibar 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kub 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (kin)", () => {
		const samples = [
			"Ibarura 1:1",
			"Kubara 1:1",
			"Ibar 1:1",
			"Kub 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (kin)", () => {
		assert.equal(p.parse("Mwene Siraki 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Sir 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (kin)", () => {
		const samples = [
			"Mwene Siraki 1:1",
			"Sir 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (kin)", () => {
		assert.equal(p.parse("Ubuhanga 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Ubuh 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Buh 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (kin)", () => {
		const samples = [
			"Ubuhanga 1:1",
			"Ubuh 1:1",
			"Buh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (kin)", () => {
		assert.equal(p.parse("Amaganya ya Yeremiya 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Amaganya 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Amag 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Mag 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (kin)", () => {
		const samples = [
			"Amaganya ya Yeremiya 1:1",
			"Amaganya 1:1",
			"Amag 1:1",
			"Mag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (kin)", () => {
		assert.equal(p.parse("Ibaruwa ya Yeremiya 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("IbarYer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (kin)", () => {
		const samples = [
			"Ibaruwa ya Yeremiya 1:1",
			"IbarYer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (kin)", () => {
		assert.equal(p.parse("Ibyahishuwe 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ibyahisuwe 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ibyah 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Hish 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (kin)", () => {
		const samples = [
			"Ibyahishuwe 1:1",
			"Ibyahisuwe 1:1",
			"Ibyah 1:1",
			"Hish 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (kin)", () => {
		assert.equal(p.parse("Gutegeka kwa kabiri 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ivugururamategeko 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Guteg 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ivug 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (kin)", () => {
		const samples = [
			"Gutegeka kwa kabiri 1:1",
			"Ivugururamategeko 1:1",
			"Guteg 1:1",
			"Ivug 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (kin)", () => {
		assert.equal(p.parse("Yosuwa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yozuwe 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yos 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yoz 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (kin)", () => {
		const samples = [
			"Yosuwa 1:1",
			"Yozuwe 1:1",
			"Yos 1:1",
			"Yoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (kin)", () => {
		assert.equal(p.parse("Abacamanza 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Abac 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (kin)", () => {
		const samples = [
			"Abacamanza 1:1",
			"Abac 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (kin)", () => {
		assert.equal(p.parse("Rusi 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruta 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruti 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (kin)", () => {
		const samples = [
			"Rusi 1:1",
			"Ruta 1:1",
			"Ruti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (kin)", () => {
		assert.equal(p.parse("Yesaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Ezayi 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Izayi 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yes 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Iz 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (kin)", () => {
		const samples = [
			"Yesaya 1:1",
			"Ezayi 1:1",
			"Izayi 1:1",
			"Yes 1:1",
			"Iz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (kin)", () => {
		assert.equal(p.parse("Icya mbere cya Samweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samweli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (kin)", () => {
		const samples = [
			"Icya mbere cya Samweli 1:1",
			"1 Samweli 1:1",
			"1 Sam 1:1",
			"1. Samweli 1:1",
			"1. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (kin)", () => {
		assert.equal(p.parse("Icya kabiri cya Samweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samweli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (kin)", () => {
		const samples = [
			"Icya kabiri cya Samweli 1:1",
			"2 Samweli 1:1",
			"2 Sam 1:1",
			"2. Samweli 1:1",
			"2. Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (kin)", () => {
		assert.equal(p.parse("1 Abami 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Bami 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Abami 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Bami 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("Icya mbere cy'Abami 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (kin)", () => {
		const samples = [
			"1 Abami 1:1",
			"1 Bami 1:1",
			"1. Abami 1:1",
			"1. Bami 1:1",
			"Icya mbere cy'Abami 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (kin)", () => {
		assert.equal(p.parse("2 Abami 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Bami 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Abami 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Bami 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("Icya kabiri cy'Abami 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (kin)", () => {
		const samples = [
			"2 Abami 1:1",
			"2 Bami 1:1",
			"2. Abami 1:1",
			"2. Bami 1:1",
			"Icya kabiri cy'Abami 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (kin)", () => {
		assert.equal(p.parse("1 Amateka 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Matek 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Ngoma 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Amateka 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Matek 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Ngoma 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("Icya mbere cy'Amateka 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (kin)", () => {
		const samples = [
			"1 Amateka 1:1",
			"1 Matek 1:1",
			"1 Ngoma 1:1",
			"1. Amateka 1:1",
			"1. Matek 1:1",
			"1. Ngoma 1:1",
			"Icya mbere cy'Amateka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (kin)", () => {
		assert.equal(p.parse("2 Amateka 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Matek 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Ngoma 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Amateka 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Matek 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Ngoma 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("Icya kabiri cy'Amateka 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (kin)", () => {
		const samples = [
			"2 Amateka 1:1",
			"2 Matek 1:1",
			"2 Ngoma 1:1",
			"2. Amateka 1:1",
			"2. Matek 1:1",
			"2. Ngoma 1:1",
			"Icya kabiri cy'Amateka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (kin)", () => {
		assert.equal(p.parse("Ezira 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (kin)", () => {
		const samples = [
			"Ezira 1:1",
			"Ezr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (kin)", () => {
		assert.equal(p.parse("Nehemiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (kin)", () => {
		const samples = [
			"Nehemiya 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (kin)", () => {
		assert.equal(p.parse("Yobu 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (kin)", () => {
		const samples = [
			"Yobu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (kin)", () => {
		assert.equal(p.parse("Zaburi 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Zab 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (kin)", () => {
		const samples = [
			"Zaburi 1:1",
			"Zab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (kin)", () => {
		assert.equal(p.parse("Imigani 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Imig 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (kin)", () => {
		const samples = [
			"Imigani 1:1",
			"Imig 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (kin)", () => {
		assert.equal(p.parse("Umubwiriza 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Umubw 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mubw 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (kin)", () => {
		const samples = [
			"Umubwiriza 1:1",
			"Umubw 1:1",
			"Mubw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (kin)", () => {
		assert.equal(p.parse("Indirimbo ya Salomo 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Indirimbo ihebuje 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ind 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (kin)", () => {
		const samples = [
			"Indirimbo ya Salomo 1:1",
			"Indirimbo ihebuje 1:1",
			"Ind 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (kin)", () => {
		assert.equal(p.parse("Yeremiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (kin)", () => {
		const samples = [
			"Yeremiya 1:1",
			"Yer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (kin)", () => {
		assert.equal(p.parse("Ezekeiyeli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezekiyeli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezk 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (kin)", () => {
		const samples = [
			"Ezekeiyeli 1:1",
			"Ezekiyeli 1:1",
			"Ezek 1:1",
			"Ezk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (kin)", () => {
		assert.equal(p.parse("Hoseya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hozeya 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hoz 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (kin)", () => {
		const samples = [
			"Hoseya 1:1",
			"Hozeya 1:1",
			"Hos 1:1",
			"Hoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (kin)", () => {
		assert.equal(p.parse("Yoweli 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yow 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (kin)", () => {
		const samples = [
			"Yoweli 1:1",
			"Yow 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (kin)", () => {
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (kin)", () => {
		const samples = [
			"Amosi 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (kin)", () => {
		assert.equal(p.parse("Obadiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obd 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (kin)", () => {
		const samples = [
			"Obadiya 1:1",
			"Obad 1:1",
			"Obd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (kin)", () => {
		assert.equal(p.parse("Yonasi 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yon 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (kin)", () => {
		const samples = [
			"Yonasi 1:1",
			"Yona 1:1",
			"Yon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (kin)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (kin)", () => {
		const samples = [
			"Mika 1:1",
			"MiK 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (kin)", () => {
		assert.equal(p.parse("Nahumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (kin)", () => {
		const samples = [
			"Nahumu 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (kin)", () => {
		assert.equal(p.parse("Habakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (kin)", () => {
		const samples = [
			"Habakuki 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (kin)", () => {
		assert.equal(p.parse("Sofoniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefaniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (kin)", () => {
		const samples = [
			"Sofoniya 1:1",
			"Zefaniya 1:1",
			"Sof 1:1",
			"Zef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (kin)", () => {
		assert.equal(p.parse("Hagayi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (kin)", () => {
		const samples = [
			"Hagayi 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (kin)", () => {
		assert.equal(p.parse("Zakariya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zekariya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zek 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (kin)", () => {
		const samples = [
			"Zakariya 1:1",
			"Zekariya 1:1",
			"Zak 1:1",
			"Zek 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (kin)", () => {
		assert.equal(p.parse("Malakiya 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (kin)", () => {
		const samples = [
			"Malakiya 1:1",
			"Malaki 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (kin)", () => {
		assert.equal(p.parse("Matayo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (kin)", () => {
		const samples = [
			"Matayo 1:1",
			"Mat 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (kin)", () => {
		assert.equal(p.parse("Mariko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (kin)", () => {
		const samples = [
			"Mariko 1:1",
			"Mar 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (kin)", () => {
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (kin)", () => {
		const samples = [
			"Luka 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (kin)", () => {
		assert.equal(p.parse("Yohani, iya 1 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohana 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (kin)", () => {
		const samples = [
			"Yohani, iya 1 1:1",
			"1 Yohana 1:1",
			"1 Yohani 1:1",
			"1 Yoh 1:1",
			"1 Yh 1:1",
			"1. Yohana 1:1",
			"1. Yohani 1:1",
			"1. Yoh 1:1",
			"1. Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (kin)", () => {
		assert.equal(p.parse("Yohani, iya 2 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohana 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (kin)", () => {
		const samples = [
			"Yohani, iya 2 1:1",
			"2 Yohana 1:1",
			"2 Yohani 1:1",
			"2 Yoh 1:1",
			"2 Yh 1:1",
			"2. Yohana 1:1",
			"2. Yohani 1:1",
			"2. Yoh 1:1",
			"2. Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (kin)", () => {
		assert.equal(p.parse("Yohani, iya 3 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yohana 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yohani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yh 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (kin)", () => {
		const samples = [
			"Yohani, iya 3 1:1",
			"3 Yohana 1:1",
			"3 Yohani 1:1",
			"3 Yoh 1:1",
			"3 Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (kin)", () => {
		assert.equal(p.parse("Yohana 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yohani 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (kin)", () => {
		const samples = [
			"Yohana 1:1",
			"Yohani 1:1",
			"Yoh 1:1",
			"Yh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (kin)", () => {
		assert.equal(p.parse("Ibyakozwe n'Intumwa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ibyakozwe 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ibyak 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Intu 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (kin)", () => {
		const samples = [
			"Ibyakozwe n'Intumwa 1:1",
			"Ibyakozwe 1:1",
			"Ibyak 1:1",
			"Intu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (kin)", () => {
		assert.equal(p.parse("AbanyaRoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Abaroma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (kin)", () => {
		const samples = [
			"AbanyaRoma 1:1",
			"Abaroma 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (kin)", () => {
		assert.equal(p.parse("1 Abanyakorinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Abakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Abanyakorinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Abakorinto 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("Abanyakorinti, iya 1 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (kin)", () => {
		const samples = [
			"1 Abanyakorinti 1:1",
			"1 Abakorinto 1:1",
			"1 Kor 1:1",
			"1. Abanyakorinti 1:1",
			"1. Abakorinto 1:1",
			"1. Kor 1:1",
			"Abanyakorinti, iya 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (kin)", () => {
		assert.equal(p.parse("2 Abanyakorinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Abakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Abanyakorinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Abakorinto 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("Abanyakorinti, iya 2 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (kin)", () => {
		const samples = [
			"2 Abanyakorinti 1:1",
			"2 Abakorinto 1:1",
			"2 Kor 1:1",
			"2. Abanyakorinti 1:1",
			"2. Abakorinto 1:1",
			"2. Kor 1:1",
			"Abanyakorinti, iya 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (kin)", () => {
		assert.equal(p.parse("Abanyakolosi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Abakolosayi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolo 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (kin)", () => {
		const samples = [
			"Abanyakolosi 1:1",
			"Abakolosayi 1:1",
			"Kolo 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (kin)", () => {
		assert.equal(p.parse("Abanyagalati 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Abagalatiya 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (kin)", () => {
		const samples = [
			"Abanyagalati 1:1",
			"Abagalatiya 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (kin)", () => {
		assert.equal(p.parse("Abanyefezi 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Abefeso 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (kin)", () => {
		const samples = [
			"Abanyefezi 1:1",
			"Abefeso 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (kin)", () => {
		assert.equal(p.parse("AbanyaFilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Abafilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fili 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (kin)", () => {
		const samples = [
			"AbanyaFilipi 1:1",
			"Abafilipi 1:1",
			"Fili 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (kin)", () => {
		assert.equal(p.parse("1 Abanyatesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Abatesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Abanyatesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Abatesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("Abanyatesaloniki, iya 1 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (kin)", () => {
		const samples = [
			"1 Abanyatesaloniki 1:1",
			"1 Abatesalonike 1:1",
			"1 Tes 1:1",
			"1. Abanyatesaloniki 1:1",
			"1. Abatesalonike 1:1",
			"1. Tes 1:1",
			"Abanyatesaloniki, iya 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (kin)", () => {
		assert.equal(p.parse("2 Abanyatesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Abatesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Abanyatesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Abatesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("Abanyatesaloniki, iya 2 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (kin)", () => {
		const samples = [
			"2 Abanyatesaloniki 1:1",
			"2 Abatesalonike 1:1",
			"2 Tes 1:1",
			"2. Abanyatesaloniki 1:1",
			"2. Abatesalonike 1:1",
			"2. Tes 1:1",
			"Abanyatesaloniki, iya 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (kin)", () => {
		assert.equal(p.parse("1 Timoteyo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoteyo 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("Timote, iya 1 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (kin)", () => {
		const samples = [
			"1 Timoteyo 1:1",
			"1 Tim 1:1",
			"1. Timoteyo 1:1",
			"1. Tim 1:1",
			"Timote, iya 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (kin)", () => {
		assert.equal(p.parse("2 Timoteyo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoteyo 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("Timote, iya 2 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (kin)", () => {
		const samples = [
			"2 Timoteyo 1:1",
			"2 Tim 1:1",
			"2. Timoteyo 1:1",
			"2. Tim 1:1",
			"Timote, iya 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (kin)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (kin)", () => {
		const samples = [
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (kin)", () => {
		assert.equal(p.parse("Filemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (kin)", () => {
		const samples = [
			"Filemoni 1:1",
			"Filem 1:1",
			"File 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (kin)", () => {
		assert.equal(p.parse("Abeheburayi 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Abeheburayo 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Abehebureyi 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (kin)", () => {
		const samples = [
			"Abeheburayi 1:1",
			"Abeheburayo 1:1",
			"Abehebureyi 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (kin)", () => {
		assert.equal(p.parse("Yakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (kin)", () => {
		const samples = [
			"Yakobo 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (kin)", () => {
		assert.equal(p.parse("1 Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petero 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("Petero, iya 1 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (kin)", () => {
		const samples = [
			"1 Petero 1:1",
			"1 Pet 1:1",
			"1. Petero 1:1",
			"1. Pet 1:1",
			"Petero, iya 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (kin)", () => {
		assert.equal(p.parse("2 Petero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petero 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("Petero, iya 2 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (kin)", () => {
		const samples = [
			"2 Petero 1:1",
			"2 Pet 1:1",
			"2. Petero 1:1",
			"2. Pet 1:1",
			"Petero, iya 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (kin)", () => {
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (kin)", () => {
		const samples = [
			"Yuda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (kin)", () => {
		assert.equal(p.parse("Tobiti 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobi 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (kin)", () => {
		const samples = [
			"Tobiti 1:1",
			"Tobi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (kin)", () => {
		assert.equal(p.parse("Yudita 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Ydt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (kin)", () => {
		const samples = [
			"Yudita 1:1",
			"Ydt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (kin)", () => {
		assert.equal(p.parse("Baruki 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (kin)", () => {
		const samples = [
			"Baruki 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (kin)", () => {
		assert.equal(p.parse("Suzana 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("lbSus 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (kin)", () => {
		const samples = [
			"Suzana 1:1",
			"lbSus 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (kin)", () => {
		assert.equal(p.parse("1 Abamakabe 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Abamakabe 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("Icya mbere cy'Abamakabe 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (kin)", () => {
		const samples = [
			"1 Abamakabe 1:1",
			"1 Mak 1:1",
			"1. Abamakabe 1:1",
			"1. Mak 1:1",
			"Icya mbere cy'Abamakabe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (kin)", () => {
		assert.equal(p.parse("2 Abamakabe 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Abamakabe 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("Icya kabiri cy'Abamakabe 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (kin)", () => {
		const samples = [
			"2 Abamakabe 1:1",
			"2 Mak 1:1",
			"2. Abamakabe 1:1",
			"2. Mak 1:1",
			"Icya kabiri cy'Abamakabe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (kin)", () => {
		assert.equal(p.parse("Daniyeli 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (kin)", () => {
		const samples = [
			"Daniyeli 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (kin)", () => {
		assert.equal(p.parse("Esiteri mu Kigereki 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Esitera 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("EsG 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (kin)", () => {
		const samples = [
			"Esiteri mu Kigereki 1:1",
			"Esitera 1:1",
			"EsG 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (kin)", () => {
		assert.equal(p.parse("Esiteri 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esit 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (kin)", () => {
		const samples = [
			"Esiteri 1:1",
			"Esit 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (kin)", () => {
		assert.equal(p.parse("Ibyongewe ku gitabo cya Daniyeli (PrAzar) 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (kin)", () => {
		const samples = [
			"Ibyongewe ku gitabo cya Daniyeli (PrAzar) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (kin)", () => {
		assert.equal(p.parse("Ibyongewe ku gitabo cya Daniyeli (SgThree) 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (kin)", () => {
		const samples = [
			"Ibyongewe ku gitabo cya Daniyeli (SgThree) 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle translations (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (kin)", () => {
		assert.deepEqual(p.parse("Lev 1 (BIR)").osis_and_translations(), [["Lev.1","BIR"]]);
		assert.deepEqual(p.parse("Lev 1 (BIRD)").osis_and_translations(), [["Lev.1","BIRD"]]);
		assert.deepEqual(p.parse("Lev 1 (BYSB)").osis_and_translations(), [["Lev.1","BYSB"]]);
		assert.deepEqual(p.parse("Lev 1 (KBNT)").osis_and_translations(), [["Lev.1","KBNT"]]);
	});
});
describe("Parser helper should handle book ranges (kin)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (kin)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yohani, iya 1 - Yohani, iya 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yohani, iya 1 – Yohani, iya 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yohani, iya 1 — Yohani, iya 3").osis(), "1John.1-3John.1");
	});
});
