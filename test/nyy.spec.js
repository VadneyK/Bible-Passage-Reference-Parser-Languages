import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/nyy.js";

describe("Localized book Gen (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (nyy)", () => {
		assert.equal(p.parse("Ubwandilo 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Ubwa. 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("Bwa 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (nyy)", () => {
		const samples = [
			"Ubwandilo 1:1",
			"Ubwa. 1:1",
			"Bwa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (nyy)", () => {
		assert.equal(p.parse("Ukusoka 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ukusōka 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Ukusō. 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("Kuso 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (nyy)", () => {
		const samples = [
			"Ukusoka 1:1",
			"Ukusōka 1:1",
			"Ukusō. 1:1",
			"Kuso 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (nyy)", () => {
		assert.equal(p.parse("Abanyalēbị 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Banyalevi 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Lēbị. 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("Levi 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (nyy)", () => {
		const samples = [
			"Abanyalēbị 1:1",
			"Banyalevi 1:1",
			"Lēbị. 1:1",
			"Levi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (nyy)", () => {
		assert.equal(p.parse("Ukubaligwa 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Imbalilo 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Imba. 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("Kuba 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (nyy)", () => {
		const samples = [
			"Ukubaligwa 1:1",
			"Imbalilo 1:1",
			"Imba. 1:1",
			"Kuba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (nyy)", () => {
		assert.equal(p.parse("Ulwịlilisyo 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Inguto 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Ulwị. 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("Ingu 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (nyy)", () => {
		const samples = [
			"Ulwịlilisyo 1:1",
			"Inguto 1:1",
			"Ulwị. 1:1",
			"Ingu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (nyy)", () => {
		assert.equal(p.parse("Ulusetulilo 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ubusetuli 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ʉbʉsetʉli 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Buset 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Ulus. 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("Rev 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (nyy)", () => {
		const samples = [
			"Ulusetulilo 1:1",
			"Ubusetuli 1:1",
			"Ʉbʉsetʉli 1:1",
			"Buset 1:1",
			"Ulus. 1:1",
			"Rev 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (nyy)", () => {
		assert.equal(p.parse("Ukukumbuka Īngomēlesyo 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ukukumbusya Indagiloo 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Kukumbu 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("Ingo. 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (nyy)", () => {
		const samples = [
			"Ukukumbuka Īngomēlesyo 1:1",
			"Ukukumbusya Indagiloo 1:1",
			"Kukumbu 1:1",
			"Ingo. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (nyy)", () => {
		assert.equal(p.parse("Josw. 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Joswa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yoswa 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("Yos 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (nyy)", () => {
		const samples = [
			"Josw. 1:1",
			"Joswa 1:1",
			"Yoswa 1:1",
			"Yos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (nyy)", () => {
		assert.equal(p.parse("Abalagilị 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Abalongi 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Abal. 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("Balo 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (nyy)", () => {
		const samples = [
			"Abalagilị 1:1",
			"Abalongi 1:1",
			"Abal. 1:1",
			"Balo 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (nyy)", () => {
		assert.equal(p.parse("Luti 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("Ruti 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (nyy)", () => {
		const samples = [
			"Luti 1:1",
			"Ruti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (nyy)", () => {
		assert.equal(p.parse("Jesaja 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yesaya 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Jes. 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("Yes 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (nyy)", () => {
		const samples = [
			"Jesaja 1:1",
			"Yesaya 1:1",
			"Jes. 1:1",
			"Yes 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (nyy)", () => {
		assert.equal(p.parse("1 Samueli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samwelị 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 Samu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samueli 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samwelị 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. Samu 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1Sam. 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (nyy)", () => {
		const samples = [
			"1 Samueli 1:1",
			"1 Samwelị 1:1",
			"1 Samu 1:1",
			"1. Samueli 1:1",
			"1. Samwelị 1:1",
			"1. Samu 1:1",
			"1Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (nyy)", () => {
		assert.equal(p.parse("2 Samueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samwelị 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 Samu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samueli 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samwelị 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. Samu 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2Sam. 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (nyy)", () => {
		const samples = [
			"2 Samueli 1:1",
			"2 Samwelị 1:1",
			"2 Samu 1:1",
			"2. Samueli 1:1",
			"2. Samwelị 1:1",
			"2. Samu 1:1",
			"2Sam. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (nyy)", () => {
		assert.equal(p.parse("1 Abanyafyale 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Banyafyale 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 Banyaf 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Abanyafyale 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Banyafyale 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. Banyaf 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1Aban. 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (nyy)", () => {
		const samples = [
			"1 Abanyafyale 1:1",
			"1 Banyafyale 1:1",
			"1 Banyaf 1:1",
			"1. Abanyafyale 1:1",
			"1. Banyafyale 1:1",
			"1. Banyaf 1:1",
			"1Aban. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (nyy)", () => {
		assert.equal(p.parse("2 Abanyafyale 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Banyafyale 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 Banyaf 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Abanyafyale 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Banyafyale 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. Banyaf 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2Aban. 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (nyy)", () => {
		const samples = [
			"2 Abanyafyale 1:1",
			"2 Banyafyale 1:1",
			"2 Banyaf 1:1",
			"2. Abanyafyale 1:1",
			"2. Banyafyale 1:1",
			"2. Banyaf 1:1",
			"2Aban. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (nyy)", () => {
		assert.equal(p.parse("1 Inongwa Sya Mbukulu 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Sya Ntubalilo 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 Syambu 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Inongwa Sya Mbukulu 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Sya Ntubalilo 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. Syambu 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1Ntu. 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (nyy)", () => {
		const samples = [
			"1 Inongwa Sya Mbukulu 1:1",
			"1 Sya Ntubalilo 1:1",
			"1 Syambu 1:1",
			"1. Inongwa Sya Mbukulu 1:1",
			"1. Sya Ntubalilo 1:1",
			"1. Syambu 1:1",
			"1Ntu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (nyy)", () => {
		assert.equal(p.parse("2 Inongwa Sya Mbukulu 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Sya Ntubalilo 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 Syambu 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Inongwa Sya Mbukulu 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Sya Ntubalilo 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. Syambu 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2Ntu. 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (nyy)", () => {
		const samples = [
			"2 Inongwa Sya Mbukulu 1:1",
			"2 Sya Ntubalilo 1:1",
			"2 Syambu 1:1",
			"2. Inongwa Sya Mbukulu 1:1",
			"2. Sya Ntubalilo 1:1",
			"2. Syambu 1:1",
			"2Ntu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (nyy)", () => {
		assert.equal(p.parse("Esel. 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Esela 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("Ezra 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (nyy)", () => {
		const samples = [
			"Esel. 1:1",
			"Esela 1:1",
			"Ezra 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (nyy)", () => {
		assert.equal(p.parse("Nehemịja 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehemiya 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehe. 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("Nehe 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (nyy)", () => {
		const samples = [
			"Nehemịja 1:1",
			"Nehemiya 1:1",
			"Nehe. 1:1",
			"Nehe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (nyy)", () => {
		assert.equal(p.parse("Estere 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esịt. 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("Esịta 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (nyy)", () => {
		const samples = [
			"Estere 1:1",
			"Esịt. 1:1",
			"Esịta 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (nyy)", () => {
		assert.equal(p.parse("Jobu 1:1").osis(), "Job.1.1");
		assert.equal(p.parse("Jobụ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (nyy)", () => {
		const samples = [
			"Jobu 1:1",
			"Jobụ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (nyy)", () => {
		assert.equal(p.parse("MaSalimo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Isabulị 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Salimo 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("Isab. 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (nyy)", () => {
		const samples = [
			"MaSalimo 1:1",
			"Isabulị 1:1",
			"Salimo 1:1",
			"Isab. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (nyy)", () => {
		assert.equal(p.parse("Isya Mbupingamu 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Mbupīngamụ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Mbup. 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("Mbupi 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (nyy)", () => {
		const samples = [
			"Isya Mbupingamu 1:1",
			"Mbupīngamụ 1:1",
			"Mbup. 1:1",
			"Mbupi 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (nyy)", () => {
		assert.equal(p.parse("Nndumbililị 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Undumbilili 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Ndumbi 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("Nndu. 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (nyy)", () => {
		const samples = [
			"Nndumbililị 1:1",
			"Undumbilili 1:1",
			"Ndumbi 1:1",
			"Nndu. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (nyy)", () => {
		assert.equal(p.parse("Ulwimbo Ulukulu 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Lwimbo ulunụnụ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Lwimbo 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("Lwi. 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (nyy)", () => {
		const samples = [
			"Ulwimbo Ulukulu 1:1",
			"Lwimbo ulunụnụ 1:1",
			"Lwimbo 1:1",
			"Lwi. 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (nyy)", () => {
		assert.equal(p.parse("Jelemịja 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yeremiya 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Jel. 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("Yere 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (nyy)", () => {
		const samples = [
			"Jelemịja 1:1",
			"Yeremiya 1:1",
			"Jel. 1:1",
			"Yere 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (nyy)", () => {
		assert.equal(p.parse("Esekyelị 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Ezekieli 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Esek. 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("Eze 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (nyy)", () => {
		const samples = [
			"Esekyelị 1:1",
			"Ezekieli 1:1",
			"Esek. 1:1",
			"Eze 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (nyy)", () => {
		assert.equal(p.parse("Ndanịelị 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Danieli 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Ndan. 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("Dan 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (nyy)", () => {
		const samples = [
			"Ndanịelị 1:1",
			"Danieli 1:1",
			"Ndan. 1:1",
			"Dan 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (nyy)", () => {
		assert.equal(p.parse("Hosea 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Osịj. 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Osịja 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("Hos 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (nyy)", () => {
		const samples = [
			"Hosea 1:1",
			"Osịj. 1:1",
			"Osịja 1:1",
			"Hos 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (nyy)", () => {
		assert.equal(p.parse("Joel. 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Joelị 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("Yoeli 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (nyy)", () => {
		const samples = [
			"Joel. 1:1",
			"Joelị 1:1",
			"Yoeli 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (nyy)", () => {
		assert.equal(p.parse("Amos. 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amosi 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("Amosị 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (nyy)", () => {
		const samples = [
			"Amos. 1:1",
			"Amosi 1:1",
			"Amosị 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (nyy)", () => {
		assert.equal(p.parse("Obadiya 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obatịja 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obat. 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("Obad 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (nyy)", () => {
		const samples = [
			"Obadiya 1:1",
			"Obatịja 1:1",
			"Obat. 1:1",
			"Obad 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (nyy)", () => {
		assert.equal(p.parse("Jona 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("Yona 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (nyy)", () => {
		const samples = [
			"Jona 1:1",
			"Yona 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (nyy)", () => {
		assert.equal(p.parse("Mika 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (nyy)", () => {
		const samples = [
			"Mika 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (nyy)", () => {
		assert.equal(p.parse("Nahumu 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahụmụ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahu. 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("Nahu 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (nyy)", () => {
		const samples = [
			"Nahumu 1:1",
			"Nahụmụ 1:1",
			"Nahu. 1:1",
			"Nahu 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (nyy)", () => {
		assert.equal(p.parse("Habakụkị 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Habakuku 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Haba. 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("Haba 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (nyy)", () => {
		const samples = [
			"Habakụkị 1:1",
			"Habakuku 1:1",
			"Haba. 1:1",
			"Haba 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (nyy)", () => {
		assert.equal(p.parse("Sefanịja 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefaniya 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Sefa. 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("Zefa 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (nyy)", () => {
		const samples = [
			"Sefanịja 1:1",
			"Zefaniya 1:1",
			"Sefa. 1:1",
			"Zefa 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (nyy)", () => {
		assert.equal(p.parse("Hagayi 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haga. 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Hagai 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("Haga 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (nyy)", () => {
		const samples = [
			"Hagayi 1:1",
			"Haga. 1:1",
			"Hagai 1:1",
			"Haga 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (nyy)", () => {
		assert.equal(p.parse("Sakalịja 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zekariya 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Saka. 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("Zeka 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (nyy)", () => {
		const samples = [
			"Sakalịja 1:1",
			"Zekariya 1:1",
			"Saka. 1:1",
			"Zeka 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (nyy)", () => {
		assert.equal(p.parse("Malaki 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Malakị 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mala. 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("Mala 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (nyy)", () => {
		const samples = [
			"Malaki 1:1",
			"Malakị 1:1",
			"Mala. 1:1",
			"Mala 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (nyy)", () => {
		assert.equal(p.parse("Matai 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mataị 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat. 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("Mat 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (nyy)", () => {
		const samples = [
			"Matai 1:1",
			"Mataị 1:1",
			"Mat. 1:1",
			"Mat 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (nyy)", () => {
		assert.equal(p.parse("Maalɨka 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Malika 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mali. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Marko 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar. 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mar 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("Mrk 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (nyy)", () => {
		const samples = [
			"Maalɨka 1:1",
			"Malika 1:1",
			"Mali. 1:1",
			"Marko 1:1",
			"Mar. 1:1",
			"Mar 1:1",
			"Mrk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (nyy)", () => {
		assert.equal(p.parse("Lʉʉka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk. 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luka 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("Luk 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (nyy)", () => {
		const samples = [
			"Lʉʉka 1:1",
			"Luk. 1:1",
			"Luka 1:1",
			"Luk 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (nyy)", () => {
		assert.equal(p.parse("1Joh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1Jn 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Johani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Johanị 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yohani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 Yoh 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Johanị 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yohani 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoh. 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. Yoh 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (nyy)", () => {
		const samples = [
			"1Joh. 1:1",
			"1Jn 1:1",
			"1 Johani 1:1",
			"1 Johanị 1:1",
			"1 Yohani 1:1",
			"1 Yoh. 1:1",
			"1 Yoh 1:1",
			"1. Johani 1:1",
			"1. Johanị 1:1",
			"1. Yohani 1:1",
			"1. Yoh. 1:1",
			"1. Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (nyy)", () => {
		assert.equal(p.parse("2Joh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2Jn 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Johani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Johanị 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yohani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 Yoh 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Johanị 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yohani 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoh. 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. Yoh 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (nyy)", () => {
		const samples = [
			"2Joh. 1:1",
			"2Jn 1:1",
			"2 Johani 1:1",
			"2 Johanị 1:1",
			"2 Yohani 1:1",
			"2 Yoh. 1:1",
			"2 Yoh 1:1",
			"2. Johani 1:1",
			"2. Johanị 1:1",
			"2. Yohani 1:1",
			"2. Yoh. 1:1",
			"2. Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (nyy)", () => {
		assert.equal(p.parse("3 Johani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Johanị 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yohani 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoh. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 Yoh 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Joh. 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3Jn 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (nyy)", () => {
		const samples = [
			"3 Johani 1:1",
			"3 Johanị 1:1",
			"3 Yohani 1:1",
			"3 Yoh. 1:1",
			"3 Yoh 1:1",
			"3Joh. 1:1",
			"3Jn 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (nyy)", () => {
		assert.equal(p.parse("Johani 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Johanị 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yohani 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Joh. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh. 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Jhn 1:1").osis(), "John.1.1");
		assert.equal(p.parse("Yoh 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (nyy)", () => {
		const samples = [
			"Johani 1:1",
			"Johanị 1:1",
			"Yohani 1:1",
			"Joh. 1:1",
			"Yoh. 1:1",
			"Jhn 1:1",
			"Yoh 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (nyy)", () => {
		assert.equal(p.parse("Imbombo sya batumigwa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Īmbōmbo Sya Batumịgwa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Ɨmbombo sya Batʉmigwa 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Batu. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Bat. 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Imbo 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("Act 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (nyy)", () => {
		const samples = [
			"Imbombo sya batumigwa 1:1",
			"Īmbōmbo Sya Batumịgwa 1:1",
			"Ɨmbombo sya Batʉmigwa 1:1",
			"Batu. 1:1",
			"Bat. 1:1",
			"Imbo 1:1",
			"Act 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (nyy)", () => {
		assert.equal(p.parse("Abalooma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Abalōma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("BaRoma 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Balo. 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("Rom 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (nyy)", () => {
		const samples = [
			"Abalooma 1:1",
			"Abalōma 1:1",
			"BaRoma 1:1",
			"Balo. 1:1",
			"Rom 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (nyy)", () => {
		assert.equal(p.parse("1 Abakolinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Abakolịntị 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Bakorinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Abakolinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Abakolịntị 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Bakorinti 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. Kor 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Kol. 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1Cor 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (nyy)", () => {
		const samples = [
			"1 Abakolinti 1:1",
			"1 Abakolịntị 1:1",
			"1 Bakorinti 1:1",
			"1 Kor. 1:1",
			"1 Kor 1:1",
			"1. Abakolinti 1:1",
			"1. Abakolịntị 1:1",
			"1. Bakorinti 1:1",
			"1. Kor. 1:1",
			"1. Kor 1:1",
			"1Kol. 1:1",
			"1Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (nyy)", () => {
		assert.equal(p.parse("2 KubaKorinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Abakolinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Abakolịntị 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Bakorinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. KubaKorinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Abakolinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Abakolịntị 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Bakorinti 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. Kor 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Kol. 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2Cor 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (nyy)", () => {
		const samples = [
			"2 KubaKorinti 1:1",
			"2 Abakolinti 1:1",
			"2 Abakolịntị 1:1",
			"2 Bakorinti 1:1",
			"2 Kor. 1:1",
			"2 Kor 1:1",
			"2. KubaKorinti 1:1",
			"2. Abakolinti 1:1",
			"2. Abakolịntị 1:1",
			"2. Bakorinti 1:1",
			"2. Kor. 1:1",
			"2. Kor 1:1",
			"2Kol. 1:1",
			"2Cor 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (nyy)", () => {
		assert.equal(p.parse("Abakolosi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Abakolosị 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("BaKolosi 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolo. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kolos 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Kol. 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("Col 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (nyy)", () => {
		const samples = [
			"Abakolosi 1:1",
			"Abakolosị 1:1",
			"BaKolosi 1:1",
			"Kolo. 1:1",
			"Kolos 1:1",
			"Kol. 1:1",
			"Col 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (nyy)", () => {
		assert.equal(p.parse("Abagalatija 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Abagalatị 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("BaGalatia 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gala. 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("Gal 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (nyy)", () => {
		const samples = [
			"Abagalatija 1:1",
			"Abagalatị 1:1",
			"BaGalatia 1:1",
			"Gala. 1:1",
			"Gal 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (nyy)", () => {
		assert.equal(p.parse("Abaefesi 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Abaefesị 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("BaEfesi 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Efes. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ēfes. 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Eph 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("Ef 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (nyy)", () => {
		const samples = [
			"Abaefesi 1:1",
			"Abaefesị 1:1",
			"BaEfesi 1:1",
			"Efes. 1:1",
			"Ēfes. 1:1",
			"Eph 1:1",
			"Ef 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (nyy)", () => {
		assert.equal(p.parse("Abafilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Abafịlịpị 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("BaFilipi 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Bafị. 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Filip 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("Php 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (nyy)", () => {
		const samples = [
			"Abafilipi 1:1",
			"Abafịlịpị 1:1",
			"BaFilipi 1:1",
			"Bafị. 1:1",
			"Filip 1:1",
			"Php 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (nyy)", () => {
		assert.equal(p.parse("1 Kubatesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Abatesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Abatesalonịkị 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Batesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Kub. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Kubatesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Abatesaloniki 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Abatesalonịkị 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Batesalonike 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Kub. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. Tes 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Tes. 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1Th 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (nyy)", () => {
		const samples = [
			"1 Kubatesalonike 1:1",
			"1 Abatesaloniki 1:1",
			"1 Abatesalonịkị 1:1",
			"1 Batesalonike 1:1",
			"1 Kub. 1:1",
			"1 Tes 1:1",
			"1. Kubatesalonike 1:1",
			"1. Abatesaloniki 1:1",
			"1. Abatesalonịkị 1:1",
			"1. Batesalonike 1:1",
			"1. Kub. 1:1",
			"1. Tes 1:1",
			"1Tes. 1:1",
			"1Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (nyy)", () => {
		assert.equal(p.parse("2 Kubatesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Abatesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Abatesalonịkị 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Batesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Kub. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Kubatesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Abatesaloniki 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Abatesalonịkị 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Batesalonike 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Kub. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. Tes 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Tes. 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2Th 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (nyy)", () => {
		const samples = [
			"2 Kubatesalonike 1:1",
			"2 Abatesaloniki 1:1",
			"2 Abatesalonịkị 1:1",
			"2 Batesalonike 1:1",
			"2 Kub. 1:1",
			"2 Tes 1:1",
			"2. Kubatesalonike 1:1",
			"2. Abatesaloniki 1:1",
			"2. Abatesalonịkị 1:1",
			"2. Batesalonike 1:1",
			"2. Kub. 1:1",
			"2. Tes 1:1",
			"2Tes. 1:1",
			"2Th 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (nyy)", () => {
		assert.equal(p.parse("1 Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tịmotị 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Timoti 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tịmotị 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. Tim 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Tịm. 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1Ti 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (nyy)", () => {
		const samples = [
			"1 Timoti 1:1",
			"1 Tịmotị 1:1",
			"1 Tim. 1:1",
			"1 Tim 1:1",
			"1. Timoti 1:1",
			"1. Tịmotị 1:1",
			"1. Tim. 1:1",
			"1. Tim 1:1",
			"1Tịm. 1:1",
			"1Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (nyy)", () => {
		assert.equal(p.parse("2 Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tịmotị 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Timoti 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tịmotị 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. Tim 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Tịm. 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2Ti 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (nyy)", () => {
		const samples = [
			"2 Timoti 1:1",
			"2 Tịmotị 1:1",
			"2 Tim. 1:1",
			"2 Tim 1:1",
			"2. Timoti 1:1",
			"2. Tịmotị 1:1",
			"2. Tim. 1:1",
			"2. Tim 1:1",
			"2Tịm. 1:1",
			"2Ti 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (nyy)", () => {
		assert.equal(p.parse("Tiiti 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Titi 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tịtị 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("Tit 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (nyy)", () => {
		const samples = [
			"Tiiti 1:1",
			"Titi 1:1",
			"Tịtị 1:1",
			"Tit 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (nyy)", () => {
		assert.equal(p.parse("Filemoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Filimoni 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fịlịmonị 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fịli. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Fil. 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("File 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("Phm 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (nyy)", () => {
		const samples = [
			"Filemoni 1:1",
			"Filimoni 1:1",
			"Fịlịmonị 1:1",
			"Fịli. 1:1",
			"Fil. 1:1",
			"File 1:1",
			"Phm 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (nyy)", () => {
		assert.equal(p.parse("Abahịbulị 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("AbaHiburi 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Abahibʉli 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hibu. 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Heb 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("Hib 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (nyy)", () => {
		const samples = [
			"Abahịbulị 1:1",
			"AbaHiburi 1:1",
			"Abahibʉli 1:1",
			"Hibu. 1:1",
			"Heb 1:1",
			"Hib 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (nyy)", () => {
		assert.equal(p.parse("Jaakobo 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jakobụ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yakobu 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jako. 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Jas 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("Yak 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (nyy)", () => {
		const samples = [
			"Jaakobo 1:1",
			"Jakobụ 1:1",
			"Yakobu 1:1",
			"Jako. 1:1",
			"Jas 1:1",
			"Yak 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (nyy)", () => {
		assert.equal(p.parse("1 Peeteli 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Petelị 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Peteri 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peeteli 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Petelị 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Peteri 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. Pet 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pet. 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1Pe 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (nyy)", () => {
		const samples = [
			"1 Peeteli 1:1",
			"1 Petelị 1:1",
			"1 Peteri 1:1",
			"1 Pet. 1:1",
			"1 Pet 1:1",
			"1. Peeteli 1:1",
			"1. Petelị 1:1",
			"1. Peteri 1:1",
			"1. Pet. 1:1",
			"1. Pet 1:1",
			"1Pet. 1:1",
			"1Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (nyy)", () => {
		assert.equal(p.parse("2 Peeteli 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Petelị 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Peteri 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peeteli 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Petelị 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Peteri 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. Pet 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pet. 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2Pe 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (nyy)", () => {
		const samples = [
			"2 Peeteli 1:1",
			"2 Petelị 1:1",
			"2 Peteri 1:1",
			"2 Pet. 1:1",
			"2 Pet 1:1",
			"2. Peeteli 1:1",
			"2. Petelị 1:1",
			"2. Peteri 1:1",
			"2. Pet. 1:1",
			"2. Pet 1:1",
			"2Pet. 1:1",
			"2Pe 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (nyy)", () => {
		assert.equal(p.parse("Jụ̄ta 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jụta. 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Juuta 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Yuda 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("Jud 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (nyy)", () => {
		const samples = [
			"Jụ̄ta 1:1",
			"Jụta. 1:1",
			"Juuta 1:1",
			"Yuda 1:1",
			"Jud 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle 'ff' (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle 'ff' (nyy)", () => {
		assert.equal(p.parse("Rev 3ff, 4:2ff").osis(), "Rev.3-Rev.22,Rev.4.2-Rev.4.11");
	});
});
describe("Parser helper should handle book ranges (nyy)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (nyy)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Joh. - 3 Johani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Joh. – 3 Johani").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1Joh. — 3 Johani").osis(), "1John.1-3John.1");
	});
});
