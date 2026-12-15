import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/hak.js";

describe("Localized book Gen (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (hak)", () => {
		assert.equal(p.parse("Chhóng-sṳ Ki 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("創世記 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (hak)", () => {
		const samples = [
			"Chhóng-sṳ Ki 1:1",
			"創世記 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (hak)", () => {
		assert.equal(p.parse("Chhut Âi-khi̍p Ki 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("出埃及記 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (hak)", () => {
		const samples = [
			"Chhut Âi-khi̍p Ki 1:1",
			"出埃及記 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (hak)", () => {
		assert.equal(p.parse("Li-vi Ki 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("利未記 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (hak)", () => {
		const samples = [
			"Li-vi Ki 1:1",
			"利未記 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (hak)", () => {
		assert.equal(p.parse("Mìn-su Ki 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("民數記 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (hak)", () => {
		const samples = [
			"Mìn-su Ki 1:1",
			"民數記 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (hak)", () => {
		assert.equal(p.parse("Yâ-li-mí Ôi-kô 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("耶利米哀歌 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (hak)", () => {
		const samples = [
			"Yâ-li-mí Ôi-kô 1:1",
			"耶利米哀歌 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (hak)", () => {
		assert.equal(p.parse("Khí-sṳ-liu̍k 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("啟示錄 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (hak)", () => {
		const samples = [
			"Khí-sṳ-liu̍k 1:1",
			"啟示錄 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (hak)", () => {
		assert.equal(p.parse("Sṳ̂n-min Ki 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("申命記 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (hak)", () => {
		const samples = [
			"Sṳ̂n-min Ki 1:1",
			"申命記 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (hak)", () => {
		assert.equal(p.parse("Yok-sû-â Ki 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("約書亞記 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (hak)", () => {
		const samples = [
			"Yok-sû-â Ki 1:1",
			"約書亞記 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (hak)", () => {
		assert.equal(p.parse("Sṳ-sṳ̂ Ki 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("士師記 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (hak)", () => {
		const samples = [
			"Sṳ-sṳ̂ Ki 1:1",
			"士師記 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (hak)", () => {
		assert.equal(p.parse("Lu-tet Ki 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("路得記 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (hak)", () => {
		const samples = [
			"Lu-tet Ki 1:1",
			"路得記 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (hak)", () => {
		assert.equal(p.parse("Yî-soi-â Sû 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("以賽亞書 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (hak)", () => {
		const samples = [
			"Yî-soi-â Sû 1:1",
			"以賽亞書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (hak)", () => {
		assert.equal(p.parse("Sat-mû-ngí Ki-song 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("撒母耳記上 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (hak)", () => {
		const samples = [
			"Sat-mû-ngí Ki-song 1:1",
			"撒母耳記上 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (hak)", () => {
		assert.equal(p.parse("Sat-mû-ngí Ki-ha 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("撒母耳記下 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (hak)", () => {
		const samples = [
			"Sat-mû-ngí Ki-ha 1:1",
			"撒母耳記下 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (hak)", () => {
		assert.equal(p.parse("Lie̍t-vòng Ki-song 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("列王紀上 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (hak)", () => {
		const samples = [
			"Lie̍t-vòng Ki-song 1:1",
			"列王紀上 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (hak)", () => {
		assert.equal(p.parse("Lie̍t-vòng Ki-ha 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("列王紀下 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (hak)", () => {
		const samples = [
			"Lie̍t-vòng Ki-ha 1:1",
			"列王紀下 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (hak)", () => {
		assert.equal(p.parse("Li̍t-thoi-chṳ Song 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("歷代志上 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (hak)", () => {
		const samples = [
			"Li̍t-thoi-chṳ Song 1:1",
			"歷代志上 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (hak)", () => {
		assert.equal(p.parse("Li̍t-thoi-chṳ Ha 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("歷代志下 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (hak)", () => {
		const samples = [
			"Li̍t-thoi-chṳ Ha 1:1",
			"歷代志下 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (hak)", () => {
		assert.equal(p.parse("Yî-sṳ̂-lâ Ki 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("以斯拉記 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (hak)", () => {
		const samples = [
			"Yî-sṳ̂-lâ Ki 1:1",
			"以斯拉記 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (hak)", () => {
		assert.equal(p.parse("Nì-hî-mí Ki 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("尼希米記 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (hak)", () => {
		const samples = [
			"Nì-hî-mí Ki 1:1",
			"尼希米記 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (hak)", () => {
		assert.equal(p.parse("Yî-sṳ̂-thiap Ki 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("以斯帖記 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (hak)", () => {
		const samples = [
			"Yî-sṳ̂-thiap Ki 1:1",
			"以斯帖記 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (hak)", () => {
		assert.equal(p.parse("Yok-pak Ki 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("約伯記 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (hak)", () => {
		const samples = [
			"Yok-pak Ki 1:1",
			"約伯記 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (hak)", () => {
		assert.equal(p.parse("Sṳ̂-phiên 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("詩篇 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (hak)", () => {
		const samples = [
			"Sṳ̂-phiên 1:1",
			"詩篇 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (hak)", () => {
		assert.equal(p.parse("Chṳ̂m-ngièn 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("箴言 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (hak)", () => {
		const samples = [
			"Chṳ̂m-ngièn 1:1",
			"箴言 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (hak)", () => {
		assert.equal(p.parse("Chhòn-tho Sû 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("傳道書 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (hak)", () => {
		const samples = [
			"Chhòn-tho Sû 1:1",
			"傳道書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (hak)", () => {
		assert.equal(p.parse("Ngâ-kô 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("雅歌 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (hak)", () => {
		const samples = [
			"Ngâ-kô 1:1",
			"雅歌 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (hak)", () => {
		assert.equal(p.parse("Yâ-li-mí Sû 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("耶利米書 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (hak)", () => {
		const samples = [
			"Yâ-li-mí Sû 1:1",
			"耶利米書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (hak)", () => {
		assert.equal(p.parse("Yî-sî-kiet Sû 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("以西結書 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (hak)", () => {
		const samples = [
			"Yî-sî-kiet Sû 1:1",
			"以西結書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (hak)", () => {
		assert.equal(p.parse("Tan-yî-lî Sû 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("但以理書 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (hak)", () => {
		const samples = [
			"Tan-yî-lî Sû 1:1",
			"但以理書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (hak)", () => {
		assert.equal(p.parse("Hò-sî-â Sû 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("何西阿書 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (hak)", () => {
		const samples = [
			"Hò-sî-â Sû 1:1",
			"何西阿書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (hak)", () => {
		assert.equal(p.parse("Yok-ngí Sû 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("約珥書 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (hak)", () => {
		const samples = [
			"Yok-ngí Sû 1:1",
			"約珥書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (hak)", () => {
		assert.equal(p.parse("Â-mô-sṳ̂ Sû 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("阿摩司書 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (hak)", () => {
		const samples = [
			"Â-mô-sṳ̂ Sû 1:1",
			"阿摩司書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (hak)", () => {
		assert.equal(p.parse("Ngò-pâ-tí-â Sû 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("俄巴底亞書 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (hak)", () => {
		const samples = [
			"Ngò-pâ-tí-â Sû 1:1",
			"俄巴底亞書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (hak)", () => {
		assert.equal(p.parse("Yok-nâ Sû 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("約拿書 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (hak)", () => {
		const samples = [
			"Yok-nâ Sû 1:1",
			"約拿書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (hak)", () => {
		assert.equal(p.parse("Mì-kâ Sû 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("彌迦書 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (hak)", () => {
		const samples = [
			"Mì-kâ Sû 1:1",
			"彌迦書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (hak)", () => {
		assert.equal(p.parse("Nâ-fùng Sû 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("那鴻書 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (hak)", () => {
		const samples = [
			"Nâ-fùng Sû 1:1",
			"那鴻書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (hak)", () => {
		assert.equal(p.parse("Ha̍p-pâ-kuk Sû 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("哈巴谷書 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (hak)", () => {
		const samples = [
			"Ha̍p-pâ-kuk Sû 1:1",
			"哈巴谷書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (hak)", () => {
		assert.equal(p.parse("Sî-fân-ngâ Sû 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("西番雅書 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (hak)", () => {
		const samples = [
			"Sî-fân-ngâ Sû 1:1",
			"西番雅書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (hak)", () => {
		assert.equal(p.parse("Ha̍p-kâi Sû 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("哈該書 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (hak)", () => {
		const samples = [
			"Ha̍p-kâi Sû 1:1",
			"哈該書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (hak)", () => {
		assert.equal(p.parse("Sat-kâ-li-â Sû 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("撒迦利亞書 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (hak)", () => {
		const samples = [
			"Sat-kâ-li-â Sû 1:1",
			"撒迦利亞書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (hak)", () => {
		assert.equal(p.parse("Mâ-lâ-kî Sû 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("瑪拉基書 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (hak)", () => {
		const samples = [
			"Mâ-lâ-kî Sû 1:1",
			"瑪拉基書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (hak)", () => {
		assert.equal(p.parse("Mâ-thai 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("馬太 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (hak)", () => {
		const samples = [
			"Mâ-thai 1:1",
			"馬太 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (hak)", () => {
		assert.equal(p.parse("Mâ-khó 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("馬可 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (hak)", () => {
		const samples = [
			"Mâ-khó 1:1",
			"馬可 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (hak)", () => {
		assert.equal(p.parse("Lu-kâ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("路加 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (hak)", () => {
		const samples = [
			"Lu-kâ 1:1",
			"路加 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (hak)", () => {
		assert.equal(p.parse("Yok-hon Yit-sû 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("約翰一書 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (hak)", () => {
		const samples = [
			"Yok-hon Yit-sû 1:1",
			"約翰一書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (hak)", () => {
		assert.equal(p.parse("Yok-hon Ngi-sû 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("約翰二書 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (hak)", () => {
		const samples = [
			"Yok-hon Ngi-sû 1:1",
			"約翰二書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (hak)", () => {
		assert.equal(p.parse("Yok-hon Sâm-sû 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("約翰三書 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (hak)", () => {
		const samples = [
			"Yok-hon Sâm-sû 1:1",
			"約翰三書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (hak)", () => {
		assert.equal(p.parse("Yok-hon 1:1").osis(), "John.1.1");
		assert.equal(p.parse("約翰 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (hak)", () => {
		const samples = [
			"Yok-hon 1:1",
			"約翰 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (hak)", () => {
		assert.equal(p.parse("Sṳ́-thù Hàng-chhon 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("使徒 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (hak)", () => {
		const samples = [
			"Sṳ́-thù Hàng-chhon 1:1",
			"使徒 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (hak)", () => {
		assert.equal(p.parse("Lò-mâ Sû 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("羅馬書 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (hak)", () => {
		const samples = [
			"Lò-mâ Sû 1:1",
			"羅馬書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (hak)", () => {
		assert.equal(p.parse("Kô-lìm-tô Chhièn-sû 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("哥林多前書 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (hak)", () => {
		const samples = [
			"Kô-lìm-tô Chhièn-sû 1:1",
			"哥林多前書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (hak)", () => {
		assert.equal(p.parse("Kô-lìm-tô Heu-sû 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("哥林多後書 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (hak)", () => {
		const samples = [
			"Kô-lìm-tô Heu-sû 1:1",
			"哥林多後書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (hak)", () => {
		assert.equal(p.parse("Kô-lò-sî Sû 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("歌羅西書 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (hak)", () => {
		const samples = [
			"Kô-lò-sî Sû 1:1",
			"歌羅西書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (hak)", () => {
		assert.equal(p.parse("Kâ-lâ-thai Sû 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("加拉太書 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (hak)", () => {
		const samples = [
			"Kâ-lâ-thai Sû 1:1",
			"加拉太書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (hak)", () => {
		assert.equal(p.parse("Yî-fut-só Sû 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("以弗所書 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (hak)", () => {
		const samples = [
			"Yî-fut-só Sû 1:1",
			"以弗所書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (hak)", () => {
		assert.equal(p.parse("Fî-li̍p-pí Sû 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("腓立比書 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (hak)", () => {
		const samples = [
			"Fî-li̍p-pí Sû 1:1",
			"腓立比書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (hak)", () => {
		assert.equal(p.parse("Thiap-sat-lò-nì-kâ Chhièn-sû 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("帖撒羅尼迦前書 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (hak)", () => {
		const samples = [
			"Thiap-sat-lò-nì-kâ Chhièn-sû 1:1",
			"帖撒羅尼迦前書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (hak)", () => {
		assert.equal(p.parse("Thiap-sat-lò-nì-kâ Heu-sû 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("帖撒羅尼迦後書 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (hak)", () => {
		const samples = [
			"Thiap-sat-lò-nì-kâ Heu-sû 1:1",
			"帖撒羅尼迦後書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (hak)", () => {
		assert.equal(p.parse("Thì-mô-thai Chhièn-sû 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("提摩太前書 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (hak)", () => {
		const samples = [
			"Thì-mô-thai Chhièn-sû 1:1",
			"提摩太前書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (hak)", () => {
		assert.equal(p.parse("Thì-mô-thai Heu-sû 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("提摩太後書 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (hak)", () => {
		const samples = [
			"Thì-mô-thai Heu-sû 1:1",
			"提摩太後書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (hak)", () => {
		assert.equal(p.parse("Thì-tô Sû 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("提多書 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (hak)", () => {
		const samples = [
			"Thì-tô Sû 1:1",
			"提多書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (hak)", () => {
		assert.equal(p.parse("Fî-li-mùn Sû 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("腓利門書 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (hak)", () => {
		const samples = [
			"Fî-li-mùn Sû 1:1",
			"腓利門書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (hak)", () => {
		assert.equal(p.parse("Hî-pak-lòi Sû 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("希伯來書 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (hak)", () => {
		const samples = [
			"Hî-pak-lòi Sû 1:1",
			"希伯來書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (hak)", () => {
		assert.equal(p.parse("Ngâ-kok Sû 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("雅各書 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (hak)", () => {
		const samples = [
			"Ngâ-kok Sû 1:1",
			"雅各書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (hak)", () => {
		assert.equal(p.parse("Pí-tet Chhièn-sû 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("彼得前書 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (hak)", () => {
		const samples = [
			"Pí-tet Chhièn-sû 1:1",
			"彼得前書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (hak)", () => {
		assert.equal(p.parse("Pí-tet Heu-sû 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("彼得後書 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (hak)", () => {
		const samples = [
			"Pí-tet Heu-sû 1:1",
			"彼得後書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (hak)", () => {
		assert.equal(p.parse("Yù-thai Sû 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("猶大書 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (hak)", () => {
		const samples = [
			"Yù-thai Sû 1:1",
			"猶大書 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (hak)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (hak)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yok-hon Yit-sû 至 Yok-hon Sâm-sû").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yok-hon Yit-sû 到 Yok-hon Sâm-sû").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Yok-hon Yit-sû ～ Yok-hon Sâm-sû").osis(), "1John.1-3John.1");
	});
});
