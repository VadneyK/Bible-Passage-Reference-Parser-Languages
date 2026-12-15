import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/yae.js";

describe("Localized book Gen (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (yae)", () => {
		assert.equal(p.parse("Taruparea̧ Ma̧ȩ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (yae)", () => {
		const samples = [
			"Taruparea̧ Ma̧ȩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (yae)", () => {
		assert.equal(p.parse("Go̧dürea̧ Ma̧ȩ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (yae)", () => {
		const samples = [
			"Go̧dürea̧ Ma̧ȩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (yae)", () => {
		assert.equal(p.parse("Devitico Ma̧ȩ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (yae)", () => {
		const samples = [
			"Devitico Ma̧ȩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (yae)", () => {
		assert.equal(p.parse("Ütararea̧ Ma̧ȩ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (yae)", () => {
		const samples = [
			"Ütararea̧ Ma̧ȩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (yae)", () => {
		assert.equal(p.parse("Jechurë Na̧rȩrërea̧ Ma̧ȩ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (yae)", () => {
		const samples = [
			"Jechurë Na̧rȩrërea̧ Ma̧ȩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (yae)", () => {
		assert.equal(p.parse("Deuteronomio Ma̧ȩ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (yae)", () => {
		const samples = [
			"Deuteronomio Ma̧ȩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (yae)", () => {
		assert.equal(p.parse("Jochue 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (yae)", () => {
		const samples = [
			"Jochue 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (yae)", () => {
		assert.equal(p.parse("Tjamo̧ cjo̧ro̧ji̧ri̧ pio ji̧ri̧ chjiari Ma̧ȩ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (yae)", () => {
		const samples = [
			"Tjamo̧ cjo̧ro̧ji̧ri̧ pio ji̧ri̧ chjiari Ma̧ȩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (yae)", () => {
		assert.equal(p.parse("Ichaia 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (yae)", () => {
		const samples = [
			"Ichaia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (yae)", () => {
		assert.equal(p.parse("Chamue Ma̧ȩ 1 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (yae)", () => {
		const samples = [
			"Chamue Ma̧ȩ 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (yae)", () => {
		assert.equal(p.parse("Chamue Ma̧ȩ 2 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (yae)", () => {
		const samples = [
			"Chamue Ma̧ȩ 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (yae)", () => {
		assert.equal(p.parse("Chiri Ütë pio ji̧ri̧ chjiari Ma̧ȩ 2 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (yae)", () => {
		const samples = [
			"Chiri Ütë pio ji̧ri̧ chjiari Ma̧ȩ 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (yae)", () => {
		assert.equal(p.parse("Coronica Ma̧ȩ 1 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (yae)", () => {
		const samples = [
			"Coronica Ma̧ȩ 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (yae)", () => {
		assert.equal(p.parse("Coronica Ma̧ȩ 2 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (yae)", () => {
		const samples = [
			"Coronica Ma̧ȩ 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (yae)", () => {
		assert.equal(p.parse("Jobo Ma̧ȩ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (yae)", () => {
		const samples = [
			"Jobo Ma̧ȩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (yae)", () => {
		assert.equal(p.parse("Go̧a̧rea̧ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (yae)", () => {
		const samples = [
			"Go̧a̧rea̧ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (yae)", () => {
		assert.equal(p.parse("Urëdi oa jo̧rȩta tänȩrea̧ Ma̧ȩ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (yae)", () => {
		const samples = [
			"Urëdi oa jo̧rȩta tänȩrea̧ Ma̧ȩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (yae)", () => {
		assert.equal(p.parse("Jeremia 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (yae)", () => {
		const samples = [
			"Jeremia 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (yae)", () => {
		assert.equal(p.parse("Da̧de 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (yae)", () => {
		const samples = [
			"Da̧de 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (yae)", () => {
		assert.equal(p.parse("Ochea 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (yae)", () => {
		const samples = [
			"Ochea 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (yae)", () => {
		assert.equal(p.parse("Jona̧ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (yae)", () => {
		const samples = [
			"Jona̧ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (yae)", () => {
		assert.equal(p.parse("Miquea 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (yae)", () => {
		const samples = [
			"Miquea 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (yae)", () => {
		assert.equal(p.parse("Chacaria 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (yae)", () => {
		const samples = [
			"Chacaria 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (yae)", () => {
		assert.equal(p.parse("Mateo 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (yae)", () => {
		const samples = [
			"Mateo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (yae)", () => {
		assert.equal(p.parse("Marcos 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marco 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (yae)", () => {
		const samples = [
			"Marcos 1:1",
			"Marco 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (yae)", () => {
		assert.equal(p.parse("Lucas 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Uruca 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (yae)", () => {
		const samples = [
			"Lucas 1:1",
			"Uruca 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (yae)", () => {
		assert.equal(p.parse("Juan Ma̧ȩ 1 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (yae)", () => {
		const samples = [
			"Juan Ma̧ȩ 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (yae)", () => {
		assert.equal(p.parse("Juan Ma̧ȩ 2 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (yae)", () => {
		const samples = [
			"Juan Ma̧ȩ 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (yae)", () => {
		assert.equal(p.parse("Juan Ma̧ȩ 3 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (yae)", () => {
		const samples = [
			"Juan Ma̧ȩ 3 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (yae)", () => {
		assert.equal(p.parse("Juan 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (yae)", () => {
		const samples = [
			"Juan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (yae)", () => {
		assert.equal(p.parse("Japarea̧ Ma̧ȩ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Japarea̧ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (yae)", () => {
		const samples = [
			"Japarea̧ Ma̧ȩ 1:1",
			"Japarea̧ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (yae)", () => {
		assert.equal(p.parse("Domano Ma̧ȩ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (yae)", () => {
		const samples = [
			"Domano Ma̧ȩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (yae)", () => {
		assert.equal(p.parse("Cori̧tio Ma̧ȩ 1 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (yae)", () => {
		const samples = [
			"Cori̧tio Ma̧ȩ 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (yae)", () => {
		assert.equal(p.parse("Cori̧tio Ma̧ȩ 2 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (yae)", () => {
		const samples = [
			"Cori̧tio Ma̧ȩ 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (yae)", () => {
		assert.equal(p.parse("Corochȩche Ma̧ȩ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (yae)", () => {
		const samples = [
			"Corochȩche Ma̧ȩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (yae)", () => {
		assert.equal(p.parse("Garata Ma̧ȩ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (yae)", () => {
		const samples = [
			"Garata Ma̧ȩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (yae)", () => {
		assert.equal(p.parse("Epjecho Ma̧ȩ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (yae)", () => {
		const samples = [
			"Epjecho Ma̧ȩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (yae)", () => {
		assert.equal(p.parse("Pjiripo Ma̧ȩ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (yae)", () => {
		const samples = [
			"Pjiripo Ma̧ȩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (yae)", () => {
		assert.equal(p.parse("Techaronichȩche Ma̧ȩ 2 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (yae)", () => {
		const samples = [
			"Techaronichȩche Ma̧ȩ 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (yae)", () => {
		assert.equal(p.parse("Techaronichȩche Ma̧ȩ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (yae)", () => {
		const samples = [
			"Techaronichȩche Ma̧ȩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (yae)", () => {
		assert.equal(p.parse("Timoteo Ma̧ȩ 1 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (yae)", () => {
		const samples = [
			"Timoteo Ma̧ȩ 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (yae)", () => {
		assert.equal(p.parse("Timoteo Ma̧ȩ 2 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (yae)", () => {
		const samples = [
			"Timoteo Ma̧ȩ 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (yae)", () => {
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (yae)", () => {
		const samples = [
			"Tito 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (yae)", () => {
		assert.equal(p.parse("Pjiremo̧ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (yae)", () => {
		const samples = [
			"Pjiremo̧ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (yae)", () => {
		assert.equal(p.parse("Ebereo Ma̧ȩ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (yae)", () => {
		const samples = [
			"Ebereo Ma̧ȩ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (yae)", () => {
		assert.equal(p.parse("Santiago Ma̧ȩ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Santiago 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (yae)", () => {
		const samples = [
			"Santiago Ma̧ȩ 1:1",
			"Santiago 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (yae)", () => {
		assert.equal(p.parse("Pedro Ma̧ȩ 1 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (yae)", () => {
		const samples = [
			"Pedro Ma̧ȩ 1 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (yae)", () => {
		assert.equal(p.parse("Pedro Ma̧ȩ 2 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (yae)", () => {
		const samples = [
			"Pedro Ma̧ȩ 2 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (yae)", () => {
		assert.equal(p.parse("Juda 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (yae)", () => {
		const samples = [
			"Juda 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (yae)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (yae)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Juan Ma̧ȩ 1 - Juan Ma̧ȩ 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Juan Ma̧ȩ 1 – Juan Ma̧ȩ 3").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("Juan Ma̧ȩ 1 — Juan Ma̧ȩ 3").osis(), "1John.1-3John.1");
	});
});
