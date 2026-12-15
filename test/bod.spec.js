import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/bod.js";

describe("Localized book Gen (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (bod)", () => {
		assert.equal(p.parse("བཀོད་པ་ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("བཀོད་པ། 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("བཀོད་པ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (bod)", () => {
		const samples = [
			"བཀོད་པ་ 1:1",
			"བཀོད་པ། 1:1",
			"བཀོད་པ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (bod)", () => {
		assert.equal(p.parse("ཨེ་ཅིབ་ནས་ཐོན་པ། 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("སྡེབ་ཐོན་ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("སྡེབ་ཐོན 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (bod)", () => {
		const samples = [
			"ཨེ་ཅིབ་ནས་ཐོན་པ། 1:1",
			"སྡེབ་ཐོན་ 1:1",
			"སྡེབ་ཐོན 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (bod)", () => {
		assert.equal(p.parse("ལེ་ཝིའི་ཚུལ་ཁྲིམས། 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ལེ་ཝི་ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ལེ་ཝི 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (bod)", () => {
		const samples = [
			"ལེ་ཝིའི་ཚུལ་ཁྲིམས། 1:1",
			"ལེ་ཝི་ 1:1",
			"ལེ་ཝི 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (bod)", () => {
		assert.equal(p.parse("གྲངས་ཀ་ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("གྲངས་ཀ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (bod)", () => {
		const samples = [
			"གྲངས་ཀ་ 1:1",
			"གྲངས་ཀ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (bod)", () => {
		assert.equal(p.parse("སྐྱོ་གླུ། 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("སྐྱོ་གླུ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (bod)", () => {
		const samples = [
			"སྐྱོ་གླུ། 1:1",
			"སྐྱོ་གླུ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (bod)", () => {
		assert.equal(p.parse("མངོན་པ། 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (bod)", () => {
		const samples = [
			"མངོན་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (bod)", () => {
		assert.equal(p.parse("བཀའ་ཁྲིམས་སྐྱར་བཤད་ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("བཀའ་ལུང་། 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (bod)", () => {
		const samples = [
			"བཀའ་ཁྲིམས་སྐྱར་བཤད་ 1:1",
			"བཀའ་ལུང་། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (bod)", () => {
		assert.equal(p.parse("ཡོ་ཤུ་ཨ་ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ཡོ་ཤུ་ཨ། 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ཡོ་ཤུ་ཨ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (bod)", () => {
		const samples = [
			"ཡོ་ཤུ་ཨ་ 1:1",
			"ཡོ་ཤུ་ཨ། 1:1",
			"ཡོ་ཤུ་ཨ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (bod)", () => {
		assert.equal(p.parse("ཁྲིམས་དཔོན་ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ཁྲིམས་དཔོན། 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ཁྲིམས་དཔོན 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (bod)", () => {
		const samples = [
			"ཁྲིམས་དཔོན་ 1:1",
			"ཁྲིམས་དཔོན། 1:1",
			"ཁྲིམས་དཔོན 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (bod)", () => {
		assert.equal(p.parse("རུ་ཐི། 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("རུད 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (bod)", () => {
		const samples = [
			"རུ་ཐི། 1:1",
			"རུད 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (bod)", () => {
		assert.equal(p.parse("ཡེ་ཤ་ཡཱ་ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ཡེ་ཤ་ཡཱ། 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ཡེ་ཤ་ཡཱ 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (bod)", () => {
		const samples = [
			"ཡེ་ཤ་ཡཱ་ 1:1",
			"ཡེ་ཤ་ཡཱ། 1:1",
			"ཡེ་ཤ་ཡཱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (bod)", () => {
		assert.equal(p.parse("༡ ཤ་མུ་ཨེལ། 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("༡. ཤ་མུ་ཨེལ། 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("སཱ་མུ་ཨེལ་དང་པོ། 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("ཤ་མུ་ཨེལ་དང་པོ། 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (bod)", () => {
		const samples = [
			"༡ ཤ་མུ་ཨེལ། 1:1",
			"༡. ཤ་མུ་ཨེལ། 1:1",
			"སཱ་མུ་ཨེལ་དང་པོ། 1:1",
			"ཤ་མུ་ཨེལ་དང་པོ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (bod)", () => {
		assert.equal(p.parse("༢ ཤ་མུ་ཨེལ་ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("༢. ཤ་མུ་ཨེལ་ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("སཱ་མུ་ཨེལ་གཉིས་པ། 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("ཤ་མུ་ཨེལ་གཉིས་པ། 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (bod)", () => {
		const samples = [
			"༢ ཤ་མུ་ཨེལ་ 1:1",
			"༢. ཤ་མུ་ཨེལ་ 1:1",
			"སཱ་མུ་ཨེལ་གཉིས་པ། 1:1",
			"ཤ་མུ་ཨེལ་གཉིས་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (bod)", () => {
		assert.equal(p.parse("༡ རྒྱལ་རབས་ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("༡. རྒྱལ་རབས་ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("རྒྱལ་རབས་དང་པོ། 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (bod)", () => {
		const samples = [
			"༡ རྒྱལ་རབས་ 1:1",
			"༡. རྒྱལ་རབས་ 1:1",
			"རྒྱལ་རབས་དང་པོ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (bod)", () => {
		assert.equal(p.parse("༢ རྒྱལ་རབས་ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("༢. རྒྱལ་རབས་ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("རྒྱལ་རབས་གཉིས་པ། 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (bod)", () => {
		const samples = [
			"༢ རྒྱལ་རབས་ 1:1",
			"༢. རྒྱལ་རབས་ 1:1",
			"རྒྱལ་རབས་གཉིས་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (bod)", () => {
		assert.equal(p.parse("༡ སྔོན་རབ་ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("༡. སྔོན་རབ་ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("སྔོན་རབས་དང་པོ། 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (bod)", () => {
		const samples = [
			"༡ སྔོན་རབ་ 1:1",
			"༡. སྔོན་རབ་ 1:1",
			"སྔོན་རབས་དང་པོ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (bod)", () => {
		assert.equal(p.parse("༢ སྔོན་རབས་ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("༢. སྔོན་རབས་ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("སྔོན་རབས་གཉིས་པ། 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (bod)", () => {
		const samples = [
			"༢ སྔོན་རབས་ 1:1",
			"༢. སྔོན་རབས་ 1:1",
			"སྔོན་རབས་གཉིས་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (bod)", () => {
		assert.equal(p.parse("ཨེས་སི་རཱ། 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ཨེཛ་ར 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (bod)", () => {
		const samples = [
			"ཨེས་སི་རཱ། 1:1",
			"ཨེཛ་ར 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (bod)", () => {
		assert.equal(p.parse("ནེ་ཧེམ་ཡཱ། 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ནེ་ཧེམ་ཡཱ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (bod)", () => {
		const samples = [
			"ནེ་ཧེམ་ཡཱ། 1:1",
			"ནེ་ཧེམ་ཡཱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (bod)", () => {
		assert.equal(p.parse("ཨེས་སི་ཐེར། 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ཨེསེ་ཐར 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (bod)", () => {
		const samples = [
			"ཨེས་སི་ཐེར། 1:1",
			"ཨེསེ་ཐར 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (bod)", () => {
		assert.equal(p.parse("ཨེས་ཡོབ། 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("ཡོབ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (bod)", () => {
		const samples = [
			"ཨེས་ཡོབ། 1:1",
			"ཡོབ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (bod)", () => {
		assert.equal(p.parse("གསུང་མགུར་ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("གསུང་མགུར། 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("གསུང་མགུར 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (bod)", () => {
		const samples = [
			"གསུང་མགུར་ 1:1",
			"གསུང་མགུར། 1:1",
			"གསུང་མགུར 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (bod)", () => {
		assert.equal(p.parse("ལེགས་བཤད། 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ལེགས་བཤད 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (bod)", () => {
		const samples = [
			"ལེགས་བཤད། 1:1",
			"ལེགས་བཤད 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (bod)", () => {
		assert.equal(p.parse("འཆད་པ་པོ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("སྟོན་པ། 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (bod)", () => {
		const samples = [
			"འཆད་པ་པོ 1:1",
			"སྟོན་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (bod)", () => {
		assert.equal(p.parse("སྙན་མགུར། 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("གསུང་གླུ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (bod)", () => {
		const samples = [
			"སྙན་མགུར། 1:1",
			"གསུང་གླུ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (bod)", () => {
		assert.equal(p.parse("ཡེ་རེམ་ཡཱ། 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ཡེར་མི་ཡཱ་ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ཡེར་མི་ཡཱ 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (bod)", () => {
		const samples = [
			"ཡེ་རེམ་ཡཱ། 1:1",
			"ཡེར་མི་ཡཱ་ 1:1",
			"ཡེར་མི་ཡཱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (bod)", () => {
		assert.equal(p.parse("ཨི་ཛི་ཀི་ཨེལ་ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ཨེ་ཟེ་ཀི་ཨེལ། 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ཨི་ཛི་ཀི་ཨེལ 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (bod)", () => {
		const samples = [
			"ཨི་ཛི་ཀི་ཨེལ་ 1:1",
			"ཨེ་ཟེ་ཀི་ཨེལ། 1:1",
			"ཨི་ཛི་ཀི་ཨེལ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (bod)", () => {
		assert.equal(p.parse("དཱ་ནེ་ཨེལ། 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("དྷ་ནི་ཨེལ 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (bod)", () => {
		const samples = [
			"དཱ་ནེ་ཨེལ། 1:1",
			"དྷ་ནི་ཨེལ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (bod)", () => {
		assert.equal(p.parse("ཧོ་ཤེ་ཨ། 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ཧོ་ཟེ། 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ཧོ་ཟེ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (bod)", () => {
		const samples = [
			"ཧོ་ཤེ་ཨ། 1:1",
			"ཧོ་ཟེ། 1:1",
			"ཧོ་ཟེ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (bod)", () => {
		assert.equal(p.parse("ཡོ་ཨེལ། 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ཡོ་ཨེལ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (bod)", () => {
		const samples = [
			"ཡོ་ཨེལ། 1:1",
			"ཡོ་ཨེལ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (bod)", () => {
		assert.equal(p.parse("ཨ་མའོ་སི། 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ཨ་མོསེ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (bod)", () => {
		const samples = [
			"ཨ་མའོ་སི། 1:1",
			"ཨ་མོསེ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (bod)", () => {
		assert.equal(p.parse("ཨོ་བ་དི་ཡཱ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ཨོ་བད་ཡཱ། 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (bod)", () => {
		const samples = [
			"ཨོ་བ་དི་ཡཱ 1:1",
			"ཨོ་བད་ཡཱ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (bod)", () => {
		assert.equal(p.parse("ཡོ་ནཱ། 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ཡོ་ནཱ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (bod)", () => {
		const samples = [
			"ཡོ་ནཱ། 1:1",
			"ཡོ་ནཱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (bod)", () => {
		assert.equal(p.parse("མི་ཀཱ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (bod)", () => {
		const samples = [
			"མི་ཀཱ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (bod)", () => {
		assert.equal(p.parse("ནཱ་ཧུམ། 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ན་ཧུམ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (bod)", () => {
		const samples = [
			"ནཱ་ཧུམ། 1:1",
			"ན་ཧུམ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (bod)", () => {
		assert.equal(p.parse("ཧ་བྷ་ཀུག 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ཧ་བཱ་ཁུག 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (bod)", () => {
		const samples = [
			"ཧ་བྷ་ཀུག 1:1",
			"ཧ་བཱ་ཁུག 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (bod)", () => {
		assert.equal(p.parse("ཛེ་ཕ་ནི་ཡཱ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ཟེ་ཕན་ཡཱ། 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (bod)", () => {
		const samples = [
			"ཛེ་ཕ་ནི་ཡཱ 1:1",
			"ཟེ་ཕན་ཡཱ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (bod)", () => {
		assert.equal(p.parse("ཧག་གཱ་ཨི། 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ཧག་གྷཨེ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (bod)", () => {
		const samples = [
			"ཧག་གཱ་ཨི། 1:1",
			"ཧག་གྷཨེ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (bod)", () => {
		assert.equal(p.parse("ཟཱ་ཀར་ཡཱ། 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ཛ་ཀར་ཡ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (bod)", () => {
		const samples = [
			"ཟཱ་ཀར་ཡཱ། 1:1",
			"ཛ་ཀར་ཡ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (bod)", () => {
		assert.equal(p.parse("མཱལ་ཨ་ཀེ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("མ་ལ་ཀི 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (bod)", () => {
		const samples = [
			"མཱལ་ཨ་ཀེ 1:1",
			"མ་ལ་ཀི 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (bod)", () => {
		assert.equal(p.parse("མད་ཐཱ། 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (bod)", () => {
		const samples = [
			"མད་ཐཱ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (bod)", () => {
		assert.equal(p.parse("མཱཪ་ཀུ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("མར་ཀུ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (bod)", () => {
		const samples = [
			"མཱཪ་ཀུ 1:1",
			"མར་ཀུ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (bod)", () => {
		assert.equal(p.parse("ལུ་ཀཱ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ལོ་ཀུ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (bod)", () => {
		const samples = [
			"ལུ་ཀཱ 1:1",
			"ལོ་ཀུ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (bod)", () => {
		assert.equal(p.parse("ཡོ་ཧ་ནན་དང་པོ། 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("ཡོ་ཧ་ནན། ༡ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (bod)", () => {
		const samples = [
			"ཡོ་ཧ་ནན་དང་པོ། 1:1",
			"ཡོ་ཧ་ནན། ༡ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (bod)", () => {
		assert.equal(p.parse("ཡོ་ཧ་ནན་གཉིས་པ། 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("ཡོ་ཧ་ནན། ༢ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (bod)", () => {
		const samples = [
			"ཡོ་ཧ་ནན་གཉིས་པ། 1:1",
			"ཡོ་ཧ་ནན། ༢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (bod)", () => {
		assert.equal(p.parse("ཡོ་ཧ་ནན་གསུམ་པ། 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("ཡོ་ཧ་ནན། ༣ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (bod)", () => {
		const samples = [
			"ཡོ་ཧ་ནན་གསུམ་པ། 1:1",
			"ཡོ་ཧ་ནན། ༣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (bod)", () => {
		assert.equal(p.parse("ཡོ་ཧ་ནན། 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (bod)", () => {
		const samples = [
			"ཡོ་ཧ་ནན། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (bod)", () => {
		assert.equal(p.parse("མཛད་འཕྲིན། 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("མཛད་པ། 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (bod)", () => {
		const samples = [
			"མཛད་འཕྲིན། 1:1",
			"མཛད་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (bod)", () => {
		assert.equal(p.parse("རོ་མཱ་པ། 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (bod)", () => {
		const samples = [
			"རོ་མཱ་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (bod)", () => {
		assert.equal(p.parse("ཀོ་རིན་ཐུ་པ་དང་པོ། 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("ཀོ་རིན་ཐུ་པ། ༡ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (bod)", () => {
		const samples = [
			"ཀོ་རིན་ཐུ་པ་དང་པོ། 1:1",
			"ཀོ་རིན་ཐུ་པ། ༡ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (bod)", () => {
		assert.equal(p.parse("ཀོ་རིན་ཐུ་པ་གཉིས་པ། 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("ཀོ་རིན་ཐུ་པ། ༢ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (bod)", () => {
		const samples = [
			"ཀོ་རིན་ཐུ་པ་གཉིས་པ། 1:1",
			"ཀོ་རིན་ཐུ་པ། ༢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (bod)", () => {
		assert.equal(p.parse("ཀོ་ལོ་སཱ་པ། 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (bod)", () => {
		const samples = [
			"ཀོ་ལོ་སཱ་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (bod)", () => {
		assert.equal(p.parse("ག་ལད་ཡཱ་པ། 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (bod)", () => {
		const samples = [
			"ག་ལད་ཡཱ་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (bod)", () => {
		assert.equal(p.parse("ཨེ་ཕེ་སི་པ། 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ཨེ་ཕེ་སུ་པ། 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (bod)", () => {
		const samples = [
			"ཨེ་ཕེ་སི་པ། 1:1",
			"ཨེ་ཕེ་སུ་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (bod)", () => {
		assert.equal(p.parse("ཕི་ལིབ་པཱི་པ། 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ཕི་ལིབ་པི་པ། 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (bod)", () => {
		const samples = [
			"ཕི་ལིབ་པཱི་པ། 1:1",
			"ཕི་ལིབ་པི་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (bod)", () => {
		assert.equal(p.parse("ཐེ་སཱ་ལོ་ནེ་ཀེ་པ་དང་པོ། 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("ཐེ་ས་ལོ་ནི་ཀེ་པ། ༡ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (bod)", () => {
		const samples = [
			"ཐེ་སཱ་ལོ་ནེ་ཀེ་པ་དང་པོ། 1:1",
			"ཐེ་ས་ལོ་ནི་ཀེ་པ། ༡ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (bod)", () => {
		assert.equal(p.parse("ཐེ་སཱ་ལོ་ནེ་ཀེ་པ་གཉིས་པ། 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("ཐེ་ས་ལོ་ནི་ཀེ་པ། ༢ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (bod)", () => {
		const samples = [
			"ཐེ་སཱ་ལོ་ནེ་ཀེ་པ་གཉིས་པ། 1:1",
			"ཐེ་ས་ལོ་ནི་ཀེ་པ། ༢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (bod)", () => {
		assert.equal(p.parse("ཐི་མོ་ཐེ་དང་པོ། 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("ཐི་མོ་ཐེ། ༡ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (bod)", () => {
		const samples = [
			"ཐི་མོ་ཐེ་དང་པོ། 1:1",
			"ཐི་མོ་ཐེ། ༡ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (bod)", () => {
		assert.equal(p.parse("ཐི་མོ་ཐེ་གཉིས་པ། 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("ཐི་མོ་ཐེ། ༢ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (bod)", () => {
		const samples = [
			"ཐི་མོ་ཐེ་གཉིས་པ། 1:1",
			"ཐི་མོ་ཐེ། ༢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (bod)", () => {
		assert.equal(p.parse("ཐེ་ཏུ། 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (bod)", () => {
		const samples = [
			"ཐེ་ཏུ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (bod)", () => {
		assert.equal(p.parse("ཕི་ལེ་མོན། 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (bod)", () => {
		const samples = [
			"ཕི་ལེ་མོན། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (bod)", () => {
		assert.equal(p.parse("ཡ་ཧུ་དཱ་པ། 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ཨིབ་རི་པ། 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (bod)", () => {
		const samples = [
			"ཡ་ཧུ་དཱ་པ། 1:1",
			"ཨིབ་རི་པ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (bod)", () => {
		assert.equal(p.parse("ཡ་ཀོབ། 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (bod)", () => {
		const samples = [
			"ཡ་ཀོབ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (bod)", () => {
		assert.equal(p.parse("པེ་ཏྲོ་དང་པོ། 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("པེ་ཏྲོ། ༡ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (bod)", () => {
		const samples = [
			"པེ་ཏྲོ་དང་པོ། 1:1",
			"པེ་ཏྲོ། ༡ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (bod)", () => {
		assert.equal(p.parse("པེ་ཏྲོ་གཉིས་པ། 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("པེ་ཏྲོ། ༢ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (bod)", () => {
		const samples = [
			"པེ་ཏྲོ་གཉིས་པ། 1:1",
			"པེ་ཏྲོ། ༢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (bod)", () => {
		assert.equal(p.parse("ཡ་ཧུ་དཱ། 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (bod)", () => {
		const samples = [
			"ཡ་ཧུ་དཱ། 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (bod)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (bod)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ཡོ་ཧ་ནན་དང་པོ། - ཡོ་ཧ་ནན་གསུམ་པ།").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ཡོ་ཧ་ནན་དང་པོ། – ཡོ་ཧ་ནན་གསུམ་པ།").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ཡོ་ཧ་ནན་དང་པོ། — ཡོ་ཧ་ནན་གསུམ་པ།").osis(), "1John.1-3John.1");
	});
});
