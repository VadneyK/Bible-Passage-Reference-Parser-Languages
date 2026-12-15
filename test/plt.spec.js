import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/plt.js";

describe("Localized book Gen (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (plt)", () => {
		assert.equal(p.parse("Genesisy 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Genesỳ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Jenezy 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Gen 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Jen 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (plt)", () => {
		const samples = [
			"Genesisy 1:1",
			"Genesỳ 1:1",
			"Jenezy 1:1",
			"Gen. 1:1",
			"Gen 1:1",
			"Jen 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (plt)", () => {
		assert.equal(p.parse("Eksodosy 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Eksaody 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Eksôdy 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Eks. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Eks 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (plt)", () => {
		const samples = [
			"Eksodosy 1:1",
			"Eksaody 1:1",
			"Eksôdy 1:1",
			"Eks. 1:1",
			"Eks 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bel (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bel (plt)", () => {
		assert.equal(p.parse("I Bela sy ilay dragona 1:1").osis(), "Bel.1.1");
		assert.equal(p.parse("Bel 1:1").osis(), "Bel.1.1");
	});
	it("should report the position of the whole reference: Bel (plt)", () => {
		const samples = [
			"I Bela sy ilay dragona 1:1",
			"Bel 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (plt)", () => {
		assert.equal(p.parse("Levitikosy 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levitika 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levitîka 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lev 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (plt)", () => {
		const samples = [
			"Levitikosy 1:1",
			"Levitika 1:1",
			"Levitîka 1:1",
			"Lev. 1:1",
			"Lev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (plt)", () => {
		assert.equal(p.parse("Fanisana 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nomery 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nomerỳ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Fanis 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nom. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Nom 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (plt)", () => {
		const samples = [
			"Fanisana 1:1",
			"Nomery 1:1",
			"Nomerỳ 1:1",
			"Fanis 1:1",
			"Nom. 1:1",
			"Nom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sir (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sir (plt)", () => {
		assert.equal(p.parse("Ekleziastika 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Bena-Siràka 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Ben-Sir 1:1").osis(), "Sir.1.1");
		assert.equal(p.parse("Ekl 1:1").osis(), "Sir.1.1");
	});
	it("should report the position of the whole reference: Sir (plt)", () => {
		const samples = [
			"Ekleziastika 1:1",
			"Bena-Siràka 1:1",
			"Ben-Sir 1:1",
			"Ekl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Wis (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Wis (plt)", () => {
		assert.equal(p.parse("Fahendrena 1:1").osis(), "Wis.1.1");
		assert.equal(p.parse("Fah 1:1").osis(), "Wis.1.1");
	});
	it("should report the position of the whole reference: Wis (plt)", () => {
		const samples = [
			"Fahendrena 1:1",
			"Fah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (plt)", () => {
		assert.equal(p.parse("Fitomanian’i Jeremia 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Fitomaniana 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Fit. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Fit 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (plt)", () => {
		const samples = [
			"Fitomanian’i Jeremia 1:1",
			"Fitomaniana 1:1",
			"Fit. 1:1",
			"Fit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book EpJer (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: EpJer (plt)", () => {
		assert.equal(p.parse("Taratasin'i Jeremià 1:1").osis(), "EpJer.1.1");
		assert.equal(p.parse("Tar Jer 1:1").osis(), "EpJer.1.1");
	});
	it("should report the position of the whole reference: EpJer (plt)", () => {
		const samples = [
			"Taratasin'i Jeremià 1:1",
			"Tar Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (plt)", () => {
		assert.equal(p.parse("Apôkalipsa nosoratan’i Md Joany 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apokalipsy 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apôkalipsỳ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apokalypsy 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apo. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apôk 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Apo 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (plt)", () => {
		const samples = [
			"Apôkalipsa nosoratan’i Md Joany 1:1",
			"Apokalipsy 1:1",
			"Apôkalipsỳ 1:1",
			"Apokalypsy 1:1",
			"Apo. 1:1",
			"Apôk 1:1",
			"Apo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (plt)", () => {
		assert.equal(p.parse("Deoteronomia 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deotoronomia 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deoterônômy 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deterônômy 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deter 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deo. 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deot 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Deo 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (plt)", () => {
		const samples = [
			"Deoteronomia 1:1",
			"Deotoronomia 1:1",
			"Deoterônômy 1:1",
			"Deterônômy 1:1",
			"Deter 1:1",
			"Deo. 1:1",
			"Deot 1:1",
			"Deo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (plt)", () => {
		assert.equal(p.parse("Josoa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jôsoe 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jos 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Jôs 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (plt)", () => {
		const samples = [
			"Josoa 1:1",
			"Jôsoe 1:1",
			"Jos. 1:1",
			"Jos 1:1",
			"Jôs 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (plt)", () => {
		assert.equal(p.parse("Mpitsara 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Mpits. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Mpits 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (plt)", () => {
		const samples = [
			"Mpitsara 1:1",
			"Mpits. 1:1",
			"Mpits 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (plt)", () => {
		assert.equal(p.parse("Rot. 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rota 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Rot 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (plt)", () => {
		const samples = [
			"Rot. 1:1",
			"Rota 1:1",
			"Rot 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (plt)", () => {
		assert.equal(p.parse("Isaia 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isaià 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Izaia 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa. 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Isa 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Is 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Iz 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (plt)", () => {
		const samples = [
			"Isaia 1:1",
			"Isaià 1:1",
			"Izaia 1:1",
			"Isa. 1:1",
			"Isa 1:1",
			"Is 1:1",
			"Iz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (plt)", () => {
		assert.equal(p.parse("1 Samoela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samoela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Sam 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Samoela 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam. 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (plt)", () => {
		const samples = [
			"1 Samoela 1:1",
			"1 Sam 1:1",
			"1. Samoela 1:1",
			"1. Sam 1:1",
			"1Samoela 1:1",
			"1Sam. 1:1",
			"1Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (plt)", () => {
		assert.equal(p.parse("2 Samoela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samoela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Sam 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Samoela 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam. 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (plt)", () => {
		const samples = [
			"2 Samoela 1:1",
			"2 Sam 1:1",
			"2. Samoela 1:1",
			"2. Sam 1:1",
			"2Samoela 1:1",
			"2Sam. 1:1",
			"2Sam 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (plt)", () => {
		assert.equal(p.parse("1 Mpanjaka 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Mp 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Mpanjaka 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Mp 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Mpanjaka 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Mpan. 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Mpa 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (plt)", () => {
		const samples = [
			"1 Mpanjaka 1:1",
			"1 Mp 1:1",
			"1. Mpanjaka 1:1",
			"1. Mp 1:1",
			"1Mpanjaka 1:1",
			"1Mpan. 1:1",
			"1Mpa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (plt)", () => {
		assert.equal(p.parse("2 Mpanjaka 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Mp 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Mpanjaka 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Mp 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Mpanjaka 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Mpan. 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Mpa 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (plt)", () => {
		const samples = [
			"2 Mpanjaka 1:1",
			"2 Mp 1:1",
			"2. Mpanjaka 1:1",
			"2. Mp 1:1",
			"2Mpanjaka 1:1",
			"2Mpan. 1:1",
			"2Mpa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (plt)", () => {
		assert.equal(p.parse("1 Tantara 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Tan 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Tantara 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Tan 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Tantara 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Tan. 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Tan 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (plt)", () => {
		const samples = [
			"1 Tantara 1:1",
			"1 Tan 1:1",
			"1. Tantara 1:1",
			"1. Tan 1:1",
			"1Tantara 1:1",
			"1Tan. 1:1",
			"1Tan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (plt)", () => {
		assert.equal(p.parse("2 Tantara 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Tan 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Tantara 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Tan 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Tantara 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Tan. 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Tan 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (plt)", () => {
		const samples = [
			"2 Tantara 1:1",
			"2 Tan 1:1",
			"2. Tantara 1:1",
			"2. Tan 1:1",
			"2Tantara 1:1",
			"2Tan. 1:1",
			"2Tan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (plt)", () => {
		assert.equal(p.parse("Esdrasa 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Hezrà 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esd 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezr 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Hez 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (plt)", () => {
		const samples = [
			"Esdrasa 1:1",
			"Hezrà 1:1",
			"Ezr. 1:1",
			"Ezra 1:1",
			"Esd 1:1",
			"Ezr 1:1",
			"Hez 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (plt)", () => {
		assert.equal(p.parse("Nehemia 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemià 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh. 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Neh 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (plt)", () => {
		const samples = [
			"Nehemia 1:1",
			"Nehemià 1:1",
			"Neh. 1:1",
			"Neh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (plt)", () => {
		assert.equal(p.parse("Job. 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Joba 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jôba 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Job 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jôb 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (plt)", () => {
		const samples = [
			"Job. 1:1",
			"Joba 1:1",
			"Jôba 1:1",
			"Job 1:1",
			"Jôb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (plt)", () => {
		assert.equal(p.parse("Salamo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sal. 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Sal 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (plt)", () => {
		const samples = [
			"Salamo 1:1",
			"Sal. 1:1",
			"Sal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (plt)", () => {
		assert.equal(p.parse("Ohabolana 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Oha. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Ohab 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Oha 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (plt)", () => {
		const samples = [
			"Ohabolana 1:1",
			"Oha. 1:1",
			"Ohab 1:1",
			"Oha 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (plt)", () => {
		assert.equal(p.parse("Mpitoriteny 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kôheleta 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mpit T. 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Mpit 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Kôh 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (plt)", () => {
		const samples = [
			"Mpitoriteny 1:1",
			"Kôheleta 1:1",
			"Mpit T. 1:1",
			"Mpit 1:1",
			"Kôh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book SgThree (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: SgThree (plt)", () => {
		assert.equal(p.parse("Hiran'ireo Zatovo Telo Lahy 1:1").osis(), "SgThree.1.1");
		assert.equal(p.parse("Hzt 1:1").osis(), "SgThree.1.1");
	});
	it("should report the position of the whole reference: SgThree (plt)", () => {
		const samples = [
			"Hiran'ireo Zatovo Telo Lahy 1:1",
			"Hzt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (plt)", () => {
		assert.equal(p.parse("Tononkira dia Tononkira 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Tonon-kiran'i Solomona 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Tonon-kiran’i Solomona 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Tononkiran'i Salômôna 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Tononkiran’i Solomona 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ton. 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Ton 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (plt)", () => {
		const samples = [
			"Tononkira dia Tononkira 1:1",
			"Tonon-kiran'i Solomona 1:1",
			"Tonon-kiran’i Solomona 1:1",
			"Tononkiran'i Salômôna 1:1",
			"Tononkiran’i Solomona 1:1",
			"Ton. 1:1",
			"Ton 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (plt)", () => {
		assert.equal(p.parse("Jeremia 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jeremià 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jer 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (plt)", () => {
		const samples = [
			"Jeremia 1:1",
			"Jeremià 1:1",
			"Jer. 1:1",
			"Jer 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (plt)", () => {
		assert.equal(p.parse("Ezekiela 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eze. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezek 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eze 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (plt)", () => {
		const samples = [
			"Ezekiela 1:1",
			"Eze. 1:1",
			"Ezek 1:1",
			"Eze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (plt)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hôsea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos. 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Osea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hôs 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Os 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (plt)", () => {
		const samples = [
			"Hosea 1:1",
			"Hôsea 1:1",
			"Hos. 1:1",
			"Osea 1:1",
			"Hos 1:1",
			"Hôs 1:1",
			"Os 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (plt)", () => {
		assert.equal(p.parse("Joela 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jôela 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joely 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joe. 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joe 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Jl 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (plt)", () => {
		const samples = [
			"Joela 1:1",
			"Jôela 1:1",
			"Joely 1:1",
			"Joe. 1:1",
			"Joe 1:1",
			"Jl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (plt)", () => {
		assert.equal(p.parse("Hamôsa 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amosa 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amôsy 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo. 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amo 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Ham 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Am 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (plt)", () => {
		const samples = [
			"Hamôsa 1:1",
			"Amosa 1:1",
			"Amôsy 1:1",
			"Amo. 1:1",
			"Amo 1:1",
			"Ham 1:1",
			"Am 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (plt)", () => {
		assert.equal(p.parse("Abdiasa 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Hôbadià 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obadia 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Abd 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Hôb 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Oba 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (plt)", () => {
		const samples = [
			"Abdiasa 1:1",
			"Hôbadià 1:1",
			"Obadia 1:1",
			"Abd 1:1",
			"Hôb 1:1",
			"Oba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (plt)", () => {
		assert.equal(p.parse("Jônasy 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon. 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jônà 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jon 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Jôn 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (plt)", () => {
		const samples = [
			"Jônasy 1:1",
			"Jon. 1:1",
			"Jona 1:1",
			"Jônà 1:1",
			"Jon 1:1",
			"Jôn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (plt)", () => {
		assert.equal(p.parse("Mikea 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mik. 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("Mikà 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("MiK 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (plt)", () => {
		const samples = [
			"Mikea 1:1",
			"Mik. 1:1",
			"Mika 1:1",
			"Mikà 1:1",
			"MiK 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (plt)", () => {
		assert.equal(p.parse("Nahoma 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nah 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (plt)", () => {
		const samples = [
			"Nahoma 1:1",
			"Nah. 1:1",
			"Nah 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (plt)", () => {
		assert.equal(p.parse("Habakoka 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakòka 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Hab 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (plt)", () => {
		const samples = [
			"Habakoka 1:1",
			"Habakòka 1:1",
			"Hab. 1:1",
			"Hab 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (plt)", () => {
		assert.equal(p.parse("Tsefanià 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sôfônia 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefania 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Tsef 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef. 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sôf 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zef 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (plt)", () => {
		const samples = [
			"Tsefanià 1:1",
			"Sôfônia 1:1",
			"Zefania 1:1",
			"Tsef 1:1",
			"Zef. 1:1",
			"Sôf 1:1",
			"Zef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (plt)", () => {
		assert.equal(p.parse("Akjea 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hagay 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag. 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Akj 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hag 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (plt)", () => {
		const samples = [
			"Akjea 1:1",
			"Hagay 1:1",
			"Hag. 1:1",
			"Akj 1:1",
			"Hag 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (plt)", () => {
		assert.equal(p.parse("Zakaria 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zakarià 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak. 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zak 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (plt)", () => {
		const samples = [
			"Zakaria 1:1",
			"Zakarià 1:1",
			"Zak. 1:1",
			"Zak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (plt)", () => {
		assert.equal(p.parse("Malakia 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malakỳ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mal 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (plt)", () => {
		const samples = [
			"Malakia 1:1",
			"Malakỳ 1:1",
			"Mal. 1:1",
			"Mal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (plt)", () => {
		assert.equal(p.parse("Matio 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mt 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (plt)", () => {
		const samples = [
			"Matio 1:1",
			"Mat. 1:1",
			"Mat 1:1",
			"Mt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (plt)", () => {
		assert.equal(p.parse("Marka 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (plt)", () => {
		const samples = [
			"Marka 1:1",
			"Mar. 1:1",
			"Mar 1:1",
			"Mk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (plt)", () => {
		assert.equal(p.parse("Lioka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lio. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lio 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Lk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (plt)", () => {
		const samples = [
			"Lioka 1:1",
			"Lio. 1:1",
			"Lio 1:1",
			"Lk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (plt)", () => {
		assert.equal(p.parse("1Jaona 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Joany 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Jao. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Jao 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jôhany 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jaona 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Jôh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jôhany 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jaona 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Jôh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (plt)", () => {
		const samples = [
			"1Jaona 1:1",
			"1Joany 1:1",
			"1Jao. 1:1",
			"1Jao 1:1",
			"1Jn 1:1",
			"1 Jôhany 1:1",
			"1 Jaona 1:1",
			"1 Jôh 1:1",
			"1. Jôhany 1:1",
			"1. Jaona 1:1",
			"1. Jôh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (plt)", () => {
		assert.equal(p.parse("2Jaona 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Joany 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Jao. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Jao 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jôhany 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jaona 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Jôh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jôhany 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jaona 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Jôh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (plt)", () => {
		const samples = [
			"2Jaona 1:1",
			"2Joany 1:1",
			"2Jao. 1:1",
			"2Jao 1:1",
			"2Jn 1:1",
			"2 Jôhany 1:1",
			"2 Jaona 1:1",
			"2 Jôh 1:1",
			"2. Jôhany 1:1",
			"2. Jaona 1:1",
			"2. Jôh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (plt)", () => {
		assert.equal(p.parse("3 Jôhany 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jaona 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jaona 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Joany 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Jôh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jao. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jao 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (plt)", () => {
		const samples = [
			"3 Jôhany 1:1",
			"3 Jaona 1:1",
			"3Jaona 1:1",
			"3Joany 1:1",
			"3 Jôh 1:1",
			"3Jao. 1:1",
			"3Jao 1:1",
			"3Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (plt)", () => {
		assert.equal(p.parse("Jôhany 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jaona 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joany 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jao. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jao 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jôh 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jn 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (plt)", () => {
		const samples = [
			"Jôhany 1:1",
			"Jaona 1:1",
			"Joany 1:1",
			"Jao. 1:1",
			"Jao 1:1",
			"Jôh 1:1",
			"Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (plt)", () => {
		assert.equal(p.parse("Asan'ny Apostoly 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Asan’ny Apostoly 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Asan’i Apôstôly 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Asa. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Asa 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (plt)", () => {
		const samples = [
			"Asan'ny Apostoly 1:1",
			"Asan’ny Apostoly 1:1",
			"Asan’i Apôstôly 1:1",
			"Asa. 1:1",
			"Asa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (plt)", () => {
		assert.equal(p.parse("Rômanina 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Romana 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rm 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (plt)", () => {
		const samples = [
			"Rômanina 1:1",
			"Romana 1:1",
			"Rom. 1:1",
			"Rom 1:1",
			"Rm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (plt)", () => {
		assert.equal(p.parse("1 Kôrintianina 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Korintiana 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kôr 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kôrintianina 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Korintiana 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kôr 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kôrintianina 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Korintiana 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kôr 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (plt)", () => {
		const samples = [
			"1 Kôrintianina 1:1",
			"1 Korintiana 1:1",
			"1 Kôr 1:1",
			"1. Kôrintianina 1:1",
			"1. Korintiana 1:1",
			"1. Kôr 1:1",
			"1Kôrintianina 1:1",
			"1Korintiana 1:1",
			"1Kor. 1:1",
			"1Kor 1:1",
			"1Kôr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (plt)", () => {
		assert.equal(p.parse("2 Kôrintianina 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Korintiana 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kôr 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kôrintianina 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Korintiana 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kôr 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kôrintianina 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Korintiana 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kôr 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (plt)", () => {
		const samples = [
			"2 Kôrintianina 1:1",
			"2 Korintiana 1:1",
			"2 Kôr 1:1",
			"2. Kôrintianina 1:1",
			"2. Korintiana 1:1",
			"2. Kôr 1:1",
			"2Kôrintianina 1:1",
			"2Korintiana 1:1",
			"2Kor. 1:1",
			"2Kor 1:1",
			"2Kôr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (plt)", () => {
		assert.equal(p.parse("Kôlôsianina 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolosiana 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kôl 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (plt)", () => {
		const samples = [
			"Kôlôsianina 1:1",
			"Kolosiana 1:1",
			"Kol. 1:1",
			"Kol 1:1",
			"Kôl 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (plt)", () => {
		assert.equal(p.parse("Galatianina 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galatiana 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Galata 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (plt)", () => {
		const samples = [
			"Galatianina 1:1",
			"Galatiana 1:1",
			"Galata 1:1",
			"Gal. 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (plt)", () => {
		assert.equal(p.parse("Efesianina 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efezianina 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efesiana 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efe 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (plt)", () => {
		const samples = [
			"Efesianina 1:1",
			"Efezianina 1:1",
			"Efesiana 1:1",
			"Efe. 1:1",
			"Efe 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (plt)", () => {
		assert.equal(p.parse("Filipianina 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filipiana 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Fil 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (plt)", () => {
		const samples = [
			"Filipianina 1:1",
			"Filipiana 1:1",
			"Fil. 1:1",
			"Fil 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (plt)", () => {
		assert.equal(p.parse("1 Tesalônisianina 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tesaloniana 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesalônisianina 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tesaloniana 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tesalônisianina 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tesaloniana 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (plt)", () => {
		const samples = [
			"1 Tesalônisianina 1:1",
			"1 Tesaloniana 1:1",
			"1 Tes 1:1",
			"1. Tesalônisianina 1:1",
			"1. Tesaloniana 1:1",
			"1. Tes 1:1",
			"1Tesalônisianina 1:1",
			"1Tesaloniana 1:1",
			"1Tes. 1:1",
			"1Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (plt)", () => {
		assert.equal(p.parse("2 Tesalônisianina 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tesaloniana 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesalônisianina 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tesaloniana 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tesalônisianina 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tesaloniana 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tes 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (plt)", () => {
		const samples = [
			"2 Tesalônisianina 1:1",
			"2 Tesaloniana 1:1",
			"2 Tes 1:1",
			"2. Tesalônisianina 1:1",
			"2. Tesaloniana 1:1",
			"2. Tes 1:1",
			"2Tesalônisianina 1:1",
			"2Tesaloniana 1:1",
			"2Tes. 1:1",
			"2Tes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (plt)", () => {
		assert.equal(p.parse("1 Timoty 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Timôty 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoty 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timôty 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Timote 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Timoty 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tim 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (plt)", () => {
		const samples = [
			"1 Timoty 1:1",
			"1 Timôty 1:1",
			"1 Tim 1:1",
			"1. Timoty 1:1",
			"1. Timôty 1:1",
			"1. Tim 1:1",
			"1Timote 1:1",
			"1Timoty 1:1",
			"1Tim. 1:1",
			"1Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (plt)", () => {
		assert.equal(p.parse("2 Timoty 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Timôty 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoty 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timôty 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Timote 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Timoty 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tim 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (plt)", () => {
		const samples = [
			"2 Timoty 1:1",
			"2 Timôty 1:1",
			"2 Tim 1:1",
			"2. Timoty 1:1",
			"2. Timôty 1:1",
			"2. Tim 1:1",
			"2Timote 1:1",
			"2Timoty 1:1",
			"2Tim. 1:1",
			"2Tim 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (plt)", () => {
		assert.equal(p.parse("Titosy 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit. 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tito 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (plt)", () => {
		const samples = [
			"Titosy 1:1",
			"Tit. 1:1",
			"Tito 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (plt)", () => {
		assert.equal(p.parse("Filemona 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filemôna 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filem 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flem. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Flem 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (plt)", () => {
		const samples = [
			"Filemona 1:1",
			"Filemôna 1:1",
			"Filem 1:1",
			"Flem. 1:1",
			"Flem 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (plt)", () => {
		assert.equal(p.parse("Hebreo 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hebrio 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (plt)", () => {
		const samples = [
			"Hebreo 1:1",
			"Hebrio 1:1",
			"Heb. 1:1",
			"Heb 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (plt)", () => {
		assert.equal(p.parse("Jakoba 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakôba 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (plt)", () => {
		const samples = [
			"Jakoba 1:1",
			"Jakôba 1:1",
			"Jak. 1:1",
			"Jak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (plt)", () => {
		assert.equal(p.parse("1 Petera 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petera 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pt 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Petera 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Piera 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pier 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (plt)", () => {
		const samples = [
			"1 Petera 1:1",
			"1 Pt 1:1",
			"1. Petera 1:1",
			"1. Pt 1:1",
			"1Petera 1:1",
			"1Piera 1:1",
			"1Pet. 1:1",
			"1Pier 1:1",
			"1Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (plt)", () => {
		assert.equal(p.parse("2 Petera 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petera 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pt 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Petera 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Piera 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pier 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (plt)", () => {
		const samples = [
			"2 Petera 1:1",
			"2 Pt 1:1",
			"2. Petera 1:1",
			"2. Pt 1:1",
			"2Petera 1:1",
			"2Piera 1:1",
			"2Pet. 1:1",
			"2Pier 1:1",
			"2Pet 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (plt)", () => {
		assert.equal(p.parse("Jod. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Joda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jodà 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jod 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (plt)", () => {
		const samples = [
			"Jod. 1:1",
			"Joda 1:1",
			"Jodà 1:1",
			"Jod 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Tob (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Tob (plt)", () => {
		assert.equal(p.parse("Tôbita 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tobia 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tbt 1:1").osis(), "Tob.1.1");
		assert.equal(p.parse("Tob 1:1").osis(), "Tob.1.1");
	});
	it("should report the position of the whole reference: Tob (plt)", () => {
		const samples = [
			"Tôbita 1:1",
			"Tobia 1:1",
			"Tbt 1:1",
			"Tob 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jdt (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jdt (plt)", () => {
		assert.equal(p.parse("Jodita 1:1").osis(), "Jdt.1.1");
		assert.equal(p.parse("Jdt 1:1").osis(), "Jdt.1.1");
	});
	it("should report the position of the whole reference: Jdt (plt)", () => {
		const samples = [
			"Jodita 1:1",
			"Jdt 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Bar (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Bar (plt)", () => {
		assert.equal(p.parse("Baròka 1:1").osis(), "Bar.1.1");
		assert.equal(p.parse("Bar 1:1").osis(), "Bar.1.1");
	});
	it("should report the position of the whole reference: Bar (plt)", () => {
		const samples = [
			"Baròka 1:1",
			"Bar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Sus (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Sus (plt)", () => {
		assert.equal(p.parse("Sozanina 1:1").osis(), "Sus.1.1");
		assert.equal(p.parse("Soz 1:1").osis(), "Sus.1.1");
	});
	it("should report the position of the whole reference: Sus (plt)", () => {
		const samples = [
			"Sozanina 1:1",
			"Soz 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Macc (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Macc (plt)", () => {
		assert.equal(p.parse("1 Makabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1 Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Makabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1. Mak 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Makabeo 1:1").osis(), "1Macc.1.1");
		assert.equal(p.parse("1Mak 1:1").osis(), "1Macc.1.1");
	});
	it("should report the position of the whole reference: 1Macc (plt)", () => {
		const samples = [
			"1 Makabeo 1:1",
			"1 Mak 1:1",
			"1. Makabeo 1:1",
			"1. Mak 1:1",
			"1Makabeo 1:1",
			"1Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Macc (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Macc (plt)", () => {
		assert.equal(p.parse("2 Makabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2 Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Makabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2. Mak 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Makabeo 1:1").osis(), "2Macc.1.1");
		assert.equal(p.parse("2Mak 1:1").osis(), "2Macc.1.1");
	});
	it("should report the position of the whole reference: 2Macc (plt)", () => {
		const samples = [
			"2 Makabeo 1:1",
			"2 Mak 1:1",
			"2. Makabeo 1:1",
			"2. Mak 1:1",
			"2Makabeo 1:1",
			"2Mak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (plt)", () => {
		assert.equal(p.parse("Daniela 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan. 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (plt)", () => {
		const samples = [
			"Daniela 1:1",
			"Dan. 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book GkEsth (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: GkEsth (plt)", () => {
		assert.equal(p.parse("Estera Grika 1:1").osis(), "GkEsth.1.1");
		assert.equal(p.parse("Est Gr 1:1").osis(), "GkEsth.1.1");
	});
	it("should report the position of the whole reference: GkEsth (plt)", () => {
		const samples = [
			"Estera Grika 1:1",
			"Est Gr 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (plt)", () => {
		assert.equal(p.parse("Estera 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est. 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Est 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (plt)", () => {
		const samples = [
			"Estera 1:1",
			"Est. 1:1",
			"Est 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book PrAzar (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: PrAzar (plt)", () => {
		assert.equal(p.parse("PrAzar 1:1").osis(), "PrAzar.1.1");
	});
	it("should report the position of the whole reference: PrAzar (plt)", () => {
		const samples = [
			"PrAzar 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle translations (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle translations (plt)", () => {
		assert.deepEqual(p.parse("Lev 1 (MCB)").osis_and_translations(), [["Lev.1","MCB"]]);
		assert.deepEqual(p.parse("Lev 1 (MPB)").osis_and_translations(), [["Lev.1","MPB"]]);
		assert.deepEqual(p.parse("Lev 1 (MR35)").osis_and_translations(), [["Lev.1","MR35"]]);
		assert.deepEqual(p.parse("Lev 1 (DIEM)").osis_and_translations(), [["Lev.1","DIEM"]]);
		assert.deepEqual(p.parse("Lev 1 (DIEMDC)").osis_and_translations(), [["Lev.1","DIEMDC"]]);
		assert.deepEqual(p.parse("Lev 1 (MRV)").osis_and_translations(), [["Lev.1","MRV"]]);
		assert.deepEqual(p.parse("Lev 1 (MG1865)").osis_and_translations(), [["Lev.1","MG1865"]]);
	});
});
describe("Parser helper should handle book ranges (plt)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (plt)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jaona - 3 Jôhany").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jaona – 3 Jôhany").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Jaona — 3 Jôhany").osis(), "1John.1-3John.1");
	});
});
