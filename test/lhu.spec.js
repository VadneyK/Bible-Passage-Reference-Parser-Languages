import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lhu.js";

describe("Localized book Gen (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (lhu)", () => {
		assert.equal(p.parse("Awˬ hkuiˉ puiˍ ve li‸ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ahkp 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (lhu)", () => {
		const samples = [
			"Awˬ hkuiˉ puiˍ ve li‸ 1:1",
			"Ahkp 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (lhu)", () => {
		assert.equal(p.parse("Tawˆ kʼai ve li‸ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Taw 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (lhu)", () => {
		const samples = [
			"Tawˆ kʼai ve li‸ 1:1",
			"Taw 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (lhu)", () => {
		assert.equal(p.parse("Oˉ kʼoˍ pui ve li‸ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Okʼo 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (lhu)", () => {
		const samples = [
			"Oˉ kʼoˍ pui ve li‸ 1:1",
			"Okʼo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (lhu)", () => {
		assert.equal(p.parse("Heh puiˉ hkʼaw ve li‸ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Heh 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (lhu)", () => {
		const samples = [
			"Heh puiˉ hkʼaw ve li‸ 1:1",
			"Heh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (lhu)", () => {
		assert.equal(p.parse("Dawˇ haˍ ve li‸ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (lhu)", () => {
		const samples = [
			"Dawˇ haˍ ve li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lhu)", () => {
		assert.equal(p.parse("Hpeu‸maˍ ve li‸ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lhu)", () => {
		const samples = [
			"Hpeu‸maˍ ve li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (lhu)", () => {
		assert.equal(p.parse("Bon maˍ ve li‸ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Bon 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (lhu)", () => {
		const samples = [
			"Bon maˍ ve li‸ 1:1",
			"Bon 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (lhu)", () => {
		assert.equal(p.parse("Yawˇsuˆ li‸ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (lhu)", () => {
		const samples = [
			"Yawˇsuˆ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (lhu)", () => {
		assert.equal(p.parse("Suhˉ jehˬ ve li‸ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (lhu)", () => {
		const samples = [
			"Suhˉ jehˬ ve li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (lhu)", () => {
		assert.equal(p.parse("Ruˉhtaˆ li‸ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (lhu)", () => {
		const samples = [
			"Ruˉhtaˆ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (lhu)", () => {
		assert.equal(p.parse("Iˉsaˍyaˆ li‸ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isy 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (lhu)", () => {
		const samples = [
			"Iˉsaˍyaˆ li‸ 1:1",
			"Isy 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (lhu)", () => {
		assert.equal(p.parse("1 Saˍmo-eˍlaˆ li‸ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Saˍmo-eˍlaˆ li‸ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Rsv 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (lhu)", () => {
		const samples = [
			"1 Saˍmo-eˍlaˆ li‸ 1:1",
			"1. Saˍmo-eˍlaˆ li‸ 1:1",
			"1Rsv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (lhu)", () => {
		assert.equal(p.parse("2 Saˍmo-eˍlaˆ li‸ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Saˍmo-eˍlaˆ li‸ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Rsv 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (lhu)", () => {
		const samples = [
			"2 Saˍmo-eˍlaˆ li‸ 1:1",
			"2. Saˍmo-eˍlaˆ li‸ 1:1",
			"2Rsv 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (lhu)", () => {
		assert.equal(p.parse("1 Jawˇmawˇ li‸ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Jawˇmawˇ li‸ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Jm 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (lhu)", () => {
		const samples = [
			"1 Jawˇmawˇ li‸ 1:1",
			"1. Jawˇmawˇ li‸ 1:1",
			"1Jm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (lhu)", () => {
		assert.equal(p.parse("2 Jawˇmawˇ li‸ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Jawˇmawˇ li‸ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Jm 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (lhu)", () => {
		const samples = [
			"2 Jawˇmawˇ li‸ 1:1",
			"2. Jawˇmawˇ li‸ 1:1",
			"2Jm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (lhu)", () => {
		assert.equal(p.parse("1 Raˍsaˍvanˍ li‸ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Raˍsaˍvanˍ li‸ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (lhu)", () => {
		const samples = [
			"1 Raˍsaˍvanˍ li‸ 1:1",
			"1. Raˍsaˍvanˍ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (lhu)", () => {
		assert.equal(p.parse("2 Raˍsaˍvanˍ li‸ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Raˍsaˍvanˍ li‸ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (lhu)", () => {
		const samples = [
			"2 Raˍsaˍvanˍ li‸ 1:1",
			"2. Raˍsaˍvanˍ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (lhu)", () => {
		assert.equal(p.parse("Eˇzaˍraˆ li‸ 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (lhu)", () => {
		const samples = [
			"Eˇzaˍraˆ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (lhu)", () => {
		assert.equal(p.parse("Neˍhaˍmiˆ li‸ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (lhu)", () => {
		const samples = [
			"Neˍhaˍmiˆ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (lhu)", () => {
		assert.equal(p.parse("Iˉsaˍtaˆ li‸ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (lhu)", () => {
		const samples = [
			"Iˉsaˍtaˆ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (lhu)", () => {
		assert.equal(p.parse("Yawˇbaˆ li‸ 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Yba 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (lhu)", () => {
		const samples = [
			"Yawˇbaˆ li‸ 1:1",
			"Yba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (lhu)", () => {
		assert.equal(p.parse("Chiˇ mvuh ve li‸ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Chi 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (lhu)", () => {
		const samples = [
			"Chiˇ mvuh ve li‸ 1:1",
			"Chi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (lhu)", () => {
		assert.equal(p.parse("Tawˇ naˉ ve li‸ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Tna 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (lhu)", () => {
		const samples = [
			"Tawˇ naˉ ve li‸ 1:1",
			"Tna 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (lhu)", () => {
		assert.equal(p.parse("Cuˇ yiˍ piˇ ve li‸ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (lhu)", () => {
		const samples = [
			"Cuˇ yiˍ piˇ ve li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (lhu)", () => {
		assert.equal(p.parse("Sawˉla‸monˍ ve kʼa muiˬ hkawˇ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (lhu)", () => {
		const samples = [
			"Sawˉla‸monˍ ve kʼa muiˬ hkawˇ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (lhu)", () => {
		assert.equal(p.parse("Yeˍraˍmiˆ li‸ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yrm 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (lhu)", () => {
		const samples = [
			"Yeˍraˍmiˆ li‸ 1:1",
			"Yrm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (lhu)", () => {
		assert.equal(p.parse("Yeˍsaˍkeˍlaˆ li‸ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ysk 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (lhu)", () => {
		const samples = [
			"Yeˍsaˍkeˍlaˆ li‸ 1:1",
			"Ysk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (lhu)", () => {
		assert.equal(p.parse("Daˍyeˍlaˆ li‸ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dyl 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (lhu)", () => {
		const samples = [
			"Daˍyeˍlaˆ li‸ 1:1",
			"Dyl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (lhu)", () => {
		assert.equal(p.parse("Hawˇseˍ li‸ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hse 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (lhu)", () => {
		const samples = [
			"Hawˇseˍ li‸ 1:1",
			"Hse 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (lhu)", () => {
		assert.equal(p.parse("Yawˇlaˆ li‸ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yla 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (lhu)", () => {
		const samples = [
			"Yawˇlaˆ li‸ 1:1",
			"Yla 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (lhu)", () => {
		assert.equal(p.parse("Aˍmoˆ li‸ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (lhu)", () => {
		const samples = [
			"Aˍmoˆ li‸ 1:1",
			"Amo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (lhu)", () => {
		assert.equal(p.parse("Awˇbaˍdiˆ li‸ 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (lhu)", () => {
		const samples = [
			"Awˇbaˍdiˆ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (lhu)", () => {
		assert.equal(p.parse("Yoˇnaˆ li‸ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (lhu)", () => {
		const samples = [
			"Yoˇnaˆ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (lhu)", () => {
		assert.equal(p.parse("Miˆhkaˍ li‸ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mlk 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (lhu)", () => {
		const samples = [
			"Miˆhkaˍ li‸ 1:1",
			"Mlk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (lhu)", () => {
		assert.equal(p.parse("Naˍhunˍ li‸ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (lhu)", () => {
		const samples = [
			"Naˍhunˍ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (lhu)", () => {
		assert.equal(p.parse("Haˍbaˍkuˆ li‸ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hbk 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (lhu)", () => {
		const samples = [
			"Haˍbaˍkuˆ li‸ 1:1",
			"Hbk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (lhu)", () => {
		assert.equal(p.parse("Zeˍhpaˍniˆ li‸ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (lhu)", () => {
		const samples = [
			"Zeˍhpaˍniˆ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (lhu)", () => {
		assert.equal(p.parse("Haˆgehˇ li‸ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (lhu)", () => {
		const samples = [
			"Haˆgehˇ li‸ 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (lhu)", () => {
		assert.equal(p.parse("Zaˍhkaˍriˆ li‸ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zhk 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (lhu)", () => {
		const samples = [
			"Zaˍhkaˍriˆ li‸ 1:1",
			"Zhk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (lhu)", () => {
		assert.equal(p.parse("Maˍlaˍhkiˆ li‸ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (lhu)", () => {
		const samples = [
			"Maˍlaˍhkiˆ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lhu)", () => {
		assert.equal(p.parse("Ma‸htehˍ li‸ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lhu)", () => {
		const samples = [
			"Ma‸htehˍ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lhu)", () => {
		assert.equal(p.parse("Maˍkuˆ li‸ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lhu)", () => {
		const samples = [
			"Maˍkuˆ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lhu)", () => {
		assert.equal(p.parse("Luˉka‸ li‸ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lhu)", () => {
		const samples = [
			"Luˉka‸ li‸ 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lhu)", () => {
		assert.equal(p.parse("1 Yoˇhanˬ li‸ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoˇhanˬ li‸ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lhu)", () => {
		const samples = [
			"1 Yoˇhanˬ li‸ 1:1",
			"1. Yoˇhanˬ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lhu)", () => {
		assert.equal(p.parse("2 Yoˇhanˬ li‸ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoˇhanˬ li‸ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lhu)", () => {
		const samples = [
			"2 Yoˇhanˬ li‸ 1:1",
			"2. Yoˇhanˬ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lhu)", () => {
		assert.equal(p.parse("3 Yoˇhanˬ li‸ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3. Yoˇhanˬ li‸ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lhu)", () => {
		const samples = [
			"3 Yoˇhanˬ li‸ 1:1",
			"3. Yoˇhanˬ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lhu)", () => {
		assert.equal(p.parse("Yoˇhanˬ li‸ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lhu)", () => {
		const samples = [
			"Yoˇhanˬ li‸ 1:1",
			"Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lhu)", () => {
		assert.equal(p.parse("Tcuh yaˇ li‸ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lhu)", () => {
		const samples = [
			"Tcuh yaˇ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lhu)", () => {
		assert.equal(p.parse("Roˉma‸ li‸ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lhu)", () => {
		const samples = [
			"Roˉma‸ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lhu)", () => {
		assert.equal(p.parse("1 Kawˇrenˍhtuˆ li‸ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kawˇrenˍhtuˆ li‸ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lhu)", () => {
		const samples = [
			"1 Kawˇrenˍhtuˆ li‸ 1:1",
			"1. Kawˇrenˍhtuˆ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lhu)", () => {
		assert.equal(p.parse("2 Kawˇrenˍhtuˆ li‸ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kawˇrenˍhtuˆ li‸ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lhu)", () => {
		const samples = [
			"2 Kawˇrenˍhtuˆ li‸ 1:1",
			"2. Kawˇrenˍhtuˆ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lhu)", () => {
		assert.equal(p.parse("Kawˇlawˇsehˇ li‸ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lhu)", () => {
		const samples = [
			"Kawˇlawˇsehˇ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lhu)", () => {
		assert.equal(p.parse("Gaˍlaˍtiˆ li‸ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lhu)", () => {
		const samples = [
			"Gaˍlaˍtiˆ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lhu)", () => {
		assert.equal(p.parse("Eˇfeˇsu‸ li‸ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lhu)", () => {
		const samples = [
			"Eˇfeˇsu‸ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lhu)", () => {
		assert.equal(p.parse("Hpiˇliˇpiˆ li‸ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lhu)", () => {
		const samples = [
			"Hpiˇliˇpiˆ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lhu)", () => {
		assert.equal(p.parse("1 Hteˇsaˍlawˇniˆ li‸ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Hteˇsaˍlawˇniˆ li‸ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lhu)", () => {
		const samples = [
			"1 Hteˇsaˍlawˇniˆ li‸ 1:1",
			"1. Hteˇsaˍlawˇniˆ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lhu)", () => {
		assert.equal(p.parse("2 Hteˇsaˍlawˇniˆ li‸ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Hteˇsaˍlawˇniˆ li‸ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lhu)", () => {
		const samples = [
			"2 Hteˇsaˍlawˇniˆ li‸ 1:1",
			"2. Hteˇsaˍlawˇniˆ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lhu)", () => {
		assert.equal(p.parse("1 Tiˆmoˉseˍ li‸ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tiˆmoˉseˍ li‸ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lhu)", () => {
		const samples = [
			"1 Tiˆmoˉseˍ li‸ 1:1",
			"1. Tiˆmoˉseˍ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lhu)", () => {
		assert.equal(p.parse("2 Tiˆmoˉseˍ li‸ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tiˆmoˉseˍ li‸ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lhu)", () => {
		const samples = [
			"2 Tiˆmoˉseˍ li‸ 1:1",
			"2. Tiˆmoˉseˍ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lhu)", () => {
		assert.equal(p.parse("Tiˇtuˆ li‸ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lhu)", () => {
		const samples = [
			"Tiˇtuˆ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lhu)", () => {
		assert.equal(p.parse("Hpiˇleˍmonˍ li‸ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lhu)", () => {
		const samples = [
			"Hpiˇleˍmonˍ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lhu)", () => {
		assert.equal(p.parse("Heˍbrehˇ li‸ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lhu)", () => {
		const samples = [
			"Heˍbrehˇ li‸ 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lhu)", () => {
		assert.equal(p.parse("Yaˍkoˆ li‸ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Ysu 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lhu)", () => {
		const samples = [
			"Yaˍkoˆ li‸ 1:1",
			"Ysu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lhu)", () => {
		assert.equal(p.parse("1 Peˍtruˆ li‸ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peˍtruˆ li‸ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lhu)", () => {
		const samples = [
			"1 Peˍtruˆ li‸ 1:1",
			"1. Peˍtruˆ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lhu)", () => {
		assert.equal(p.parse("2 Peˍtruˆ li‸ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peˍtruˆ li‸ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lhu)", () => {
		const samples = [
			"2 Peˍtruˆ li‸ 1:1",
			"2. Peˍtruˆ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lhu)", () => {
		assert.equal(p.parse("Yuˇda‸ li‸ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lhu)", () => {
		const samples = [
			"Yuˇda‸ li‸ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (lhu)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lhu)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yoˇhanˬ li‸ - 3 Yoˇhanˬ li‸").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yoˇhanˬ li‸ – 3 Yoˇhanˬ li‸").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1 Yoˇhanˬ li‸ — 3 Yoˇhanˬ li‸").osis(), "1John.1-3John.1");
	});
});
