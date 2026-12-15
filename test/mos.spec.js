import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/mos.js";

describe("Localized book Gen (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (mos)", () => {
		assert.equal(p.parse("Sɩngre 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Sɩngrẽ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Sɩng 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Bs 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (mos)", () => {
		const samples = [
			"Sɩngre 1:1",
			"Sɩngrẽ 1:1",
			"Sɩng 1:1",
			"Bs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (mos)", () => {
		assert.equal(p.parse("Ezipt yiib kibare 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Yikri 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Yik 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ey 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (mos)", () => {
		const samples = [
			"Ezipt yiib kibare 1:1",
			"Yikri 1:1",
			"Yik 1:1",
			"Ey 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (mos)", () => {
		assert.equal(p.parse("Maan-kʋʋr sebre 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Maan‑kʋʋre 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Man 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (mos)", () => {
		const samples = [
			"Maan-kʋʋr sebre 1:1",
			"Maan‑kʋʋre 1:1",
			"Man 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (mos)", () => {
		assert.equal(p.parse("Sõadga 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Sõdbo 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Sõd 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Ss 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (mos)", () => {
		const samples = [
			"Sõadga 1:1",
			"Sõdbo 1:1",
			"Sõd 1:1",
			"Ss 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (mos)", () => {
		assert.equal(p.parse("Sira biiga 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Si 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (mos)", () => {
		const samples = [
			"Sira biiga 1:1",
			"Si 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (mos)", () => {
		assert.equal(p.parse("Yam vẽenem 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Yv 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (mos)", () => {
		const samples = [
			"Yam vẽenem 1:1",
			"Yv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (mos)", () => {
		assert.equal(p.parse("A Zeremi wiisgu 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Kʋʋr yɩɩla 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Wiis 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Ky 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (mos)", () => {
		const samples = [
			"A Zeremi wiisgu 1:1",
			"Kʋʋr yɩɩla 1:1",
			"Wiis 1:1",
			"Ky 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (mos)", () => {
		assert.equal(p.parse("A zeremi seb bila 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Zrsb 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (mos)", () => {
		const samples = [
			"A zeremi seb bila 1:1",
			"Zrsb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (mos)", () => {
		assert.equal(p.parse("Yɛl pukr sebre 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Vẽnegre 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Vẽn 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Yp 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (mos)", () => {
		const samples = [
			"Yɛl pukr sebre 1:1",
			"Vẽnegre 1:1",
			"Vẽn 1:1",
			"Yp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (mos)", () => {
		assert.equal(p.parse("Yaoolem 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Tõodo 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Yao 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Tõ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (mos)", () => {
		const samples = [
			"Yaoolem 1:1",
			"Tõodo 1:1",
			"Yao 1:1",
			"Tõ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (mos)", () => {
		assert.equal(p.parse("A Zozoe 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Zozuwe 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Zoz 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (mos)", () => {
		const samples = [
			"A Zozoe 1:1",
			"Zozuwe 1:1",
			"Zoz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (mos)", () => {
		assert.equal(p.parse("Bʋ-kaoodba 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Bʋ‑kaoodba 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Bk 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Bʋ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (mos)", () => {
		const samples = [
			"Bʋ-kaoodba 1:1",
			"Bʋ‑kaoodba 1:1",
			"Bk 1:1",
			"Bʋ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (mos)", () => {
		assert.equal(p.parse("A Ruti 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rut 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rt 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (mos)", () => {
		const samples = [
			"A Ruti 1:1",
			"Rut 1:1",
			"Rt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (mos)", () => {
		assert.equal(p.parse("A izayi sebre 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("A Ezayi 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Eza 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Iz 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (mos)", () => {
		const samples = [
			"A izayi sebre 1:1",
			"A Ezayi 1:1",
			"Eza 1:1",
			"Iz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (mos)", () => {
		assert.equal(p.parse("1 Sãmwɛlle 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sãmwɛlle 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Samwɛl 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sãm 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1S 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (mos)", () => {
		const samples = [
			"1 Sãmwɛlle 1:1",
			"1. Sãmwɛlle 1:1",
			"1Samwɛl 1:1",
			"1Sãm 1:1",
			"1S 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (mos)", () => {
		assert.equal(p.parse("2 Sãmwɛlle 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sãmwɛlle 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Samwɛl 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sãm 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2S 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (mos)", () => {
		const samples = [
			"2 Sãmwɛlle 1:1",
			"2. Sãmwɛlle 1:1",
			"2Samwɛl 1:1",
			"2Sãm 1:1",
			"2S 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (mos)", () => {
		assert.equal(p.parse("1 Rĩm-dãmbã 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Rĩm-dãmbã 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Dĩm Dãmba 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Dĩm 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Rĩm 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (mos)", () => {
		const samples = [
			"1 Rĩm-dãmbã 1:1",
			"1. Rĩm-dãmbã 1:1",
			"1Dĩm Dãmba 1:1",
			"1Dĩm 1:1",
			"1Rĩm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (mos)", () => {
		assert.equal(p.parse("2 Rĩm-dãmba 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Rĩm-dãmba 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Dĩm Dãmba 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Dĩm 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Rĩm 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (mos)", () => {
		const samples = [
			"2 Rĩm-dãmba 1:1",
			"2. Rĩm-dãmba 1:1",
			"2Dĩm Dãmba 1:1",
			"2Dĩm 1:1",
			"2Rĩm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (mos)", () => {
		assert.equal(p.parse("1 Kibayã 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Kibayã 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Na-rot 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Kib 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Nar 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (mos)", () => {
		const samples = [
			"1 Kibayã 1:1",
			"1. Kibayã 1:1",
			"1Na-rot 1:1",
			"1Kib 1:1",
			"1Nar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (mos)", () => {
		assert.equal(p.parse("2 Kibayã 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Kibayã 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Na-rot 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Kib 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Nar 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (mos)", () => {
		const samples = [
			"2 Kibayã 1:1",
			"2. Kibayã 1:1",
			"2Na-rot 1:1",
			"2Kib 1:1",
			"2Nar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (mos)", () => {
		assert.equal(p.parse("A Ɛsdraase 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esdras 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esd 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ɛsd 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (mos)", () => {
		const samples = [
			"A Ɛsdraase 1:1",
			"Esdras 1:1",
			"Esd 1:1",
			"Ɛsd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (mos)", () => {
		assert.equal(p.parse("A Neemi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neemi 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neem 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Ne 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (mos)", () => {
		const samples = [
			"A Neemi 1:1",
			"Neemi 1:1",
			"Neem 1:1",
			"Ne 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (mos)", () => {
		assert.equal(p.parse("A Ɛstɛɛre 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Ɛst 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (mos)", () => {
		const samples = [
			"A Ɛstɛɛre 1:1",
			"Ɛst 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (mos)", () => {
		assert.equal(p.parse("A. Zoobe 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Zoob 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Zob 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (mos)", () => {
		const samples = [
			"A. Zoobe 1:1",
			"Zoob 1:1",
			"Zob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (mos)", () => {
		assert.equal(p.parse("Yel‑bũna 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Yelbũna 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Yel 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (mos)", () => {
		const samples = [
			"Yel‑bũna 1:1",
			"Yelbũna 1:1",
			"Yel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (mos)", () => {
		assert.equal(p.parse("Koɛɛg Soaba 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kowelɛt 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Koɛɛ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ko 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (mos)", () => {
		const samples = [
			"Koɛɛg Soaba 1:1",
			"Kowelɛt 1:1",
			"Koɛɛ 1:1",
			"Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (mos)", () => {
		assert.equal(p.parse("Yɩɩn-noog menga 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("A Salmo yɩɩla 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Salm 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Yɩn 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (mos)", () => {
		const samples = [
			"Yɩɩn-noog menga 1:1",
			"A Salmo yɩɩla 1:1",
			"Salm 1:1",
			"Yɩn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (mos)", () => {
		assert.equal(p.parse("Yɩɩn‑sõamyã 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Yɩɩla 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Yɩɩn 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Yɩ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (mos)", () => {
		const samples = [
			"Yɩɩn‑sõamyã 1:1",
			"Yɩɩla 1:1",
			"Yɩɩn 1:1",
			"Yɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (mos)", () => {
		assert.equal(p.parse("A Zeremi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Zeremi 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Zer 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Zr 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (mos)", () => {
		const samples = [
			"A Zeremi 1:1",
			"Zeremi 1:1",
			"Zer 1:1",
			"Zr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (mos)", () => {
		assert.equal(p.parse("A Ezekɩyɛlle 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezekiyɛl 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eze 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ez 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (mos)", () => {
		const samples = [
			"A Ezekɩyɛlle 1:1",
			"Ezekiyɛl 1:1",
			"Eze 1:1",
			"Ez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (mos)", () => {
		assert.equal(p.parse("A Dãniyɛlle 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dãn 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (mos)", () => {
		const samples = [
			"A Dãniyɛlle 1:1",
			"Dãn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (mos)", () => {
		assert.equal(p.parse("A Ooze 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Ooz 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Oze 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Oz 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (mos)", () => {
		const samples = [
			"A Ooze 1:1",
			"Ooz 1:1",
			"Oze 1:1",
			"Oz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (mos)", () => {
		assert.equal(p.parse("A Zowɛlle 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Zowɛl 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Zow 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Zl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (mos)", () => {
		const samples = [
			"A Zowɛlle 1:1",
			"Zowɛl 1:1",
			"Zow 1:1",
			"Zl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (mos)", () => {
		assert.equal(p.parse("A Amoose 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amos 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (mos)", () => {
		const samples = [
			"A Amoose 1:1",
			"Amos 1:1",
			"Amo 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (mos)", () => {
		assert.equal(p.parse("A Abdyaase 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("A abdiyas 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (mos)", () => {
		const samples = [
			"A Abdyaase 1:1",
			"A abdiyas 1:1",
			"Abd 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (mos)", () => {
		assert.equal(p.parse("A Zonaase 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Zonas 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Zon 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Zo 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (mos)", () => {
		const samples = [
			"A Zonaase 1:1",
			"Zonas 1:1",
			"Zon 1:1",
			"Zo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (mos)", () => {
		assert.equal(p.parse("A Miise 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Miis 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mise 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mi 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (mos)", () => {
		const samples = [
			"A Miise 1:1",
			"Miis 1:1",
			"Mise 1:1",
			"Mi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (mos)", () => {
		assert.equal(p.parse("A Nahum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nawum 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Na 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (mos)", () => {
		const samples = [
			"A Nahum 1:1",
			"Nawum 1:1",
			"Nah 1:1",
			"Na 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (mos)", () => {
		assert.equal(p.parse("A Habakuki 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Abakuk 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Ab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (mos)", () => {
		const samples = [
			"A Habakuki 1:1",
			"Abakuk 1:1",
			"Hab 1:1",
			"Ab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (mos)", () => {
		assert.equal(p.parse("A Sofoni 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sofoni 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sof 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("So 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (mos)", () => {
		const samples = [
			"A Sofoni 1:1",
			"Sofoni 1:1",
			"Sof 1:1",
			"So 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (mos)", () => {
		assert.equal(p.parse("A Aaze 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Aaz 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Aze 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Az 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (mos)", () => {
		const samples = [
			"A Aaze 1:1",
			"Aaz 1:1",
			"Aze 1:1",
			"Az 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (mos)", () => {
		assert.equal(p.parse("A Zakari 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zakari 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zaka 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zki 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (mos)", () => {
		const samples = [
			"A Zakari 1:1",
			"Zakari 1:1",
			"Zaka 1:1",
			"Zki 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (mos)", () => {
		assert.equal(p.parse("A Malasɩ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malasi 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Ml 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (mos)", () => {
		const samples = [
			"A Malasɩ 1:1",
			"Malasi 1:1",
			"Mal 1:1",
			"Ml 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (mos)", () => {
		assert.equal(p.parse("A Matye koe‑noogo 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("A Matiye Sõng 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Matye 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (mos)", () => {
		const samples = [
			"A Matye koe‑noogo 1:1",
			"A Matiye Sõng 1:1",
			"Matye 1:1",
			"Mat 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (mos)", () => {
		assert.equal(p.parse("A Mark koe‑noogo 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("A Mark Sõng 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mark 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (mos)", () => {
		const samples = [
			"A Mark koe‑noogo 1:1",
			"A Mark Sõng 1:1",
			"Mark 1:1",
			"Mrk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (mos)", () => {
		assert.equal(p.parse("A Luk koe‑noogo 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("A Luk Sõng 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (mos)", () => {
		const samples = [
			"A Luk koe‑noogo 1:1",
			"A Luk Sõng 1:1",
			"Luk 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (mos)", () => {
		assert.equal(p.parse("1Zã 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Zã 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Zã 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (mos)", () => {
		const samples = [
			"1Zã 1:1",
			"1 Zã 1:1",
			"1. Zã 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (mos)", () => {
		assert.equal(p.parse("2Zã 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Zã 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Zã 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (mos)", () => {
		const samples = [
			"2Zã 1:1",
			"2 Zã 1:1",
			"2. Zã 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (mos)", () => {
		assert.equal(p.parse("3 Zã 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Zã 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (mos)", () => {
		const samples = [
			"3 Zã 1:1",
			"3Zã 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (mos)", () => {
		assert.equal(p.parse("A Zã koe‑noogo 1:1").osis(), "John.1.1");
		assert.equal(p.parse("A Zã Sõng 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Zã 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (mos)", () => {
		const samples = [
			"A Zã koe‑noogo 1:1",
			"A Zã Sõng 1:1",
			"Zã 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (mos)", () => {
		assert.equal(p.parse("Tẽn‑tʋmdbã tʋʋmã 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tʋʋm-tʋmdba vɩɩm 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tʋʋma 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tʋʋm 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tma 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Tv 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (mos)", () => {
		const samples = [
			"Tẽn‑tʋmdbã tʋʋmã 1:1",
			"Tʋʋm-tʋmdba vɩɩm 1:1",
			"Tʋʋma 1:1",
			"Tʋʋm 1:1",
			"Tma 1:1",
			"Tv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (mos)", () => {
		assert.equal(p.parse("Rom Dãmba 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom rãmba 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom‑dãmbã 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (mos)", () => {
		const samples = [
			"Rom Dãmba 1:1",
			"Rom rãmba 1:1",
			"Rom‑dãmbã 1:1",
			"Rom 1:1",
			"Rm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (mos)", () => {
		assert.equal(p.parse("1Korẽnt Rãmba 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Ko 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korẽnt rãmba 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korẽnt‑rãmbã 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korẽnt rãmba 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korẽnt‑rãmbã 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (mos)", () => {
		const samples = [
			"1Korẽnt Rãmba 1:1",
			"1Kor 1:1",
			"1Ko 1:1",
			"1 Korẽnt rãmba 1:1",
			"1 Korẽnt‑rãmbã 1:1",
			"1. Korẽnt rãmba 1:1",
			"1. Korẽnt‑rãmbã 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (mos)", () => {
		assert.equal(p.parse("2 Korẽnt‑rãmbã sebre 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korẽnt rãmba 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korẽnt‑rãmbã sebre 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korẽnt rãmba 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Korẽnt Rãmba 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Ko 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (mos)", () => {
		const samples = [
			"2 Korẽnt‑rãmbã sebre 1:1",
			"2 Korẽnt rãmba 1:1",
			"2. Korẽnt‑rãmbã sebre 1:1",
			"2. Korẽnt rãmba 1:1",
			"2Korẽnt Rãmba 1:1",
			"2Kor 1:1",
			"2Ko 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (mos)", () => {
		assert.equal(p.parse("Koloos‑rãmba 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosẽ rãmbã 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolos Rãmba 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (mos)", () => {
		const samples = [
			"Koloos‑rãmba 1:1",
			"Kolosẽ rãmbã 1:1",
			"Kolos Rãmba 1:1",
			"Kol 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (mos)", () => {
		assert.equal(p.parse("Galat Rãmba 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galat‑rãmba 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Ga 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (mos)", () => {
		const samples = [
			"Galat Rãmba 1:1",
			"Galat‑rãmba 1:1",
			"Gal 1:1",
			"Ga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (mos)", () => {
		assert.equal(p.parse("Efɛɛs rãmba 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛɛs‑rãmba 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛɛz Rãmba 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efɛ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (mos)", () => {
		const samples = [
			"Efɛɛs rãmba 1:1",
			"Efɛɛs‑rãmba 1:1",
			"Efɛɛz Rãmba 1:1",
			"Efɛ 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (mos)", () => {
		assert.equal(p.parse("Filip Tẽng Rãmba 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip rãmba 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip‑rãmba 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fili 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fi 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (mos)", () => {
		const samples = [
			"Filip Tẽng Rãmba 1:1",
			"Filip rãmba 1:1",
			"Filip‑rãmba 1:1",
			"Fili 1:1",
			"Fil 1:1",
			"Fi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (mos)", () => {
		assert.equal(p.parse("1 Tesalonik rãmba 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesalonik‑rãmba 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonik rãmba 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalonik‑rãmba 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tesalonik Rãmba 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Te 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (mos)", () => {
		const samples = [
			"1 Tesalonik rãmba 1:1",
			"1 Tesalonik‑rãmba 1:1",
			"1. Tesalonik rãmba 1:1",
			"1. Tesalonik‑rãmba 1:1",
			"1Tesalonik Rãmba 1:1",
			"1Tes 1:1",
			"1Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (mos)", () => {
		assert.equal(p.parse("2 Tesalonik rãmba 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesalonik‑rãmba 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonik rãmba 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalonik‑rãmba 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tesalonik Rãmba 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Te 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (mos)", () => {
		const samples = [
			"2 Tesalonik rãmba 1:1",
			"2 Tesalonik‑rãmba 1:1",
			"2. Tesalonik rãmba 1:1",
			"2. Tesalonik‑rãmba 1:1",
			"2Tesalonik Rãmba 1:1",
			"2Tes 1:1",
			"2Te 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (mos)", () => {
		assert.equal(p.parse("1 Tɩmote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tɩmote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tɩm 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tɩ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tm 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (mos)", () => {
		const samples = [
			"1 Tɩmote 1:1",
			"1. Tɩmote 1:1",
			"1Timote 1:1",
			"1Tɩm 1:1",
			"1Tɩ 1:1",
			"1Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (mos)", () => {
		assert.equal(p.parse("2 Tɩmote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tɩmote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tɩm 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tɩ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tm 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (mos)", () => {
		const samples = [
			"2 Tɩmote 1:1",
			"2. Tɩmote 1:1",
			"2Timote 1:1",
			"2Tɩm 1:1",
			"2Tɩ 1:1",
			"2Tm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (mos)", () => {
		assert.equal(p.parse("A Titi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("A Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tt 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (mos)", () => {
		const samples = [
			"A Titi 1:1",
			"A Tit 1:1",
			"Tit 1:1",
			"Tt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (mos)", () => {
		assert.equal(p.parse("A Filemo 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("A Fɩlmo 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fɩlmo 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fɩl 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flm 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (mos)", () => {
		const samples = [
			"A Filemo 1:1",
			"A Fɩlmo 1:1",
			"Fɩlmo 1:1",
			"Fɩl 1:1",
			"Flm 1:1",
			"Fm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (mos)", () => {
		assert.equal(p.parse("Ebre rãmba 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebre‑rãmba 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebre 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Ebr 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Eb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (mos)", () => {
		const samples = [
			"Ebre rãmba 1:1",
			"Ebre‑rãmba 1:1",
			"Hebre 1:1",
			"Ebr 1:1",
			"Heb 1:1",
			"Eb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (mos)", () => {
		assert.equal(p.parse("Zake 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (mos)", () => {
		const samples = [
			"Zake 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (mos)", () => {
		assert.equal(p.parse("1 Pɩyɛɛre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pɩyɛɛr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pɩyɛɛre 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pɩyɛɛr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Piyɛr 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pɩy 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pɩ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1P 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (mos)", () => {
		const samples = [
			"1 Pɩyɛɛre 1:1",
			"1 Pɩyɛɛr 1:1",
			"1. Pɩyɛɛre 1:1",
			"1. Pɩyɛɛr 1:1",
			"1Piyɛr 1:1",
			"1Pɩy 1:1",
			"1Pɩ 1:1",
			"1P 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (mos)", () => {
		assert.equal(p.parse("2 Pɩyɛɛre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pɩyɛɛr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pɩyɛɛre 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pɩyɛɛr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Piyɛr 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pɩy 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pɩ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2P 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (mos)", () => {
		const samples = [
			"2 Pɩyɛɛre 1:1",
			"2 Pɩyɛɛr 1:1",
			"2. Pɩyɛɛre 1:1",
			"2. Pɩyɛɛr 1:1",
			"2Piyɛr 1:1",
			"2Pɩy 1:1",
			"2Pɩ 1:1",
			"2P 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (mos)", () => {
		assert.equal(p.parse("A Zʋʋde 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Zɩɩd 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Zuud 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Zud 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Zʋʋ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Zɩ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (mos)", () => {
		const samples = [
			"A Zʋʋde 1:1",
			"Zɩɩd 1:1",
			"Zuud 1:1",
			"Zud 1:1",
			"Zʋʋ 1:1",
			"Zɩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (mos)", () => {
		assert.equal(p.parse("Tobi 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tb 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (mos)", () => {
		const samples = [
			"Tobi 1:1",
			"Tb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (mos)", () => {
		assert.equal(p.parse("Zudit 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Zt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (mos)", () => {
		const samples = [
			"Zudit 1:1",
			"Zt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (mos)", () => {
		assert.equal(p.parse("A Barʋk 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Ba 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (mos)", () => {
		const samples = [
			"A Barʋk 1:1",
			"Ba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (mos)", () => {
		assert.equal(p.parse("1Makabe 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1M 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (mos)", () => {
		const samples = [
			"1Makabe 1:1",
			"1M 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (mos)", () => {
		assert.equal(p.parse("2Makabe 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2M 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (mos)", () => {
		const samples = [
			"2Makabe 1:1",
			"2M 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (mos)", () => {
		assert.equal(p.parse("Estɛr 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (mos)", () => {
		const samples = [
			"Estɛr 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev,Mark (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev,Mark (mos)", () => {
		assert.equal(p.parse("Mk 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev,Mark (mos)", () => {
		const samples = [
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (mos)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (mos)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Zã - 3 Zã").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Zã – 3 Zã").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Zã — 3 Zã").osis(), "1John.1-3John.1");
	});
});
