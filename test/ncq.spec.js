import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/ncq.js";

describe("Localized book Rev (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (ncq)", () => {
		assert.equal(p.parse("ອາປັຮ ເລືາຍ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ອລ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (ncq)", () => {
		const samples = [
			"ອາປັຮ ເລືາຍ 1:1",
			"ອລ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (ncq)", () => {
		assert.equal(p.parse("ປັຣນາຍ ປາລີ່ ພາຍາ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (ncq)", () => {
		const samples = [
			"ປັຣນາຍ ປາລີ່ ພາຍາ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (ncq)", () => {
		assert.equal(p.parse("ມັດທາຍ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ມທ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (ncq)", () => {
		const samples = [
			"ມັດທາຍ 1:1",
			"ມທ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (ncq)", () => {
		assert.equal(p.parse("ມາຣະໂກ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ມກ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (ncq)", () => {
		const samples = [
			"ມາຣະໂກ 1:1",
			"ມກ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (ncq)", () => {
		assert.equal(p.parse("ລູກາ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ລກ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (ncq)", () => {
		const samples = [
			"ລູກາ 1:1",
			"ລກ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (ncq)", () => {
		assert.equal(p.parse("ໂຢຮັນ ມວຍ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1ຢຮ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (ncq)", () => {
		const samples = [
			"ໂຢຮັນ ມວຍ 1:1",
			"1ຢຮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (ncq)", () => {
		assert.equal(p.parse("ໂຢຮັນ ບາຣ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2ຢຮ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (ncq)", () => {
		const samples = [
			"ໂຢຮັນ ບາຣ 1:1",
			"2ຢຮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (ncq)", () => {
		assert.equal(p.parse("ໂຢຮັນ ໄປ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ຢຮ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (ncq)", () => {
		const samples = [
			"ໂຢຮັນ ໄປ 1:1",
			"3ຢຮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (ncq)", () => {
		assert.equal(p.parse("ໂຢຮັນ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ຢຮ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (ncq)", () => {
		const samples = [
			"ໂຢຮັນ 1:1",
			"ຢຮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (ncq)", () => {
		assert.equal(p.parse("ຣານະ ຕະ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ຣຕ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (ncq)", () => {
		const samples = [
			"ຣານະ ຕະ 1:1",
			"ຣຕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (ncq)", () => {
		assert.equal(p.parse("ໂຣມ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ຣມ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (ncq)", () => {
		const samples = [
			"ໂຣມ 1:1",
			"ຣມ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (ncq)", () => {
		assert.equal(p.parse("ໂກຣິນໂທ ມວຍ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ກຣ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (ncq)", () => {
		const samples = [
			"ໂກຣິນໂທ ມວຍ 1:1",
			"1ກຣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (ncq)", () => {
		assert.equal(p.parse("ໂກຣິນໂທ ບາຣ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ກຣ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (ncq)", () => {
		const samples = [
			"ໂກຣິນໂທ ບາຣ 1:1",
			"2ກຣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (ncq)", () => {
		assert.equal(p.parse("ໂກໂລຊາຍ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ກຊ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (ncq)", () => {
		const samples = [
			"ໂກໂລຊາຍ 1:1",
			"ກຊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (ncq)", () => {
		assert.equal(p.parse("ຄາລາເຕຍ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ຄລ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (ncq)", () => {
		const samples = [
			"ຄາລາເຕຍ 1:1",
			"ຄລ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (ncq)", () => {
		assert.equal(p.parse("ເອເພໂຊ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ອພ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (ncq)", () => {
		const samples = [
			"ເອເພໂຊ 1:1",
			"ອພ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (ncq)", () => {
		assert.equal(p.parse("ພີລິບປອຍ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ພລ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (ncq)", () => {
		const samples = [
			"ພີລິບປອຍ 1:1",
			"ພລ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (ncq)", () => {
		assert.equal(p.parse("ເທຊະໂລນິກ ມວຍ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ທນ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (ncq)", () => {
		const samples = [
			"ເທຊະໂລນິກ ມວຍ 1:1",
			"1ທນ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (ncq)", () => {
		assert.equal(p.parse("ເທຊະໂລນິກ ບາຣ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ທນ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (ncq)", () => {
		const samples = [
			"ເທຊະໂລນິກ ບາຣ 1:1",
			"2ທນ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (ncq)", () => {
		assert.equal(p.parse("ຕີໂມທຽວ ມວຍ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ຕມ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (ncq)", () => {
		const samples = [
			"ຕີໂມທຽວ ມວຍ 1:1",
			"1ຕມ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (ncq)", () => {
		assert.equal(p.parse("ຕີໂມທຽວ ບາຣ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ຕມ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (ncq)", () => {
		const samples = [
			"ຕີໂມທຽວ ບາຣ 1:1",
			"2ຕມ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (ncq)", () => {
		assert.equal(p.parse("ຕີໂຕ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ຕຕ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (ncq)", () => {
		const samples = [
			"ຕີໂຕ 1:1",
			"ຕຕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (ncq)", () => {
		assert.equal(p.parse("ພີເລໂມນ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ພມ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (ncq)", () => {
		const samples = [
			"ພີເລໂມນ 1:1",
			"ພມ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (ncq)", () => {
		assert.equal(p.parse("ເຮັບເຣີ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ຮຣ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (ncq)", () => {
		const samples = [
			"ເຮັບເຣີ 1:1",
			"ຮຣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (ncq)", () => {
		assert.equal(p.parse("ຢາໂກໂບ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ຢກ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (ncq)", () => {
		const samples = [
			"ຢາໂກໂບ 1:1",
			"ຢກ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (ncq)", () => {
		assert.equal(p.parse("ເປໂຕ ມວຍ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ປຕ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (ncq)", () => {
		const samples = [
			"ເປໂຕ ມວຍ 1:1",
			"1ປຕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (ncq)", () => {
		assert.equal(p.parse("ເປໂຕ ບາຣ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ປຕ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (ncq)", () => {
		const samples = [
			"ເປໂຕ ບາຣ 1:1",
			"2ປຕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (ncq)", () => {
		assert.equal(p.parse("ຢູດາ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ຢດ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (ncq)", () => {
		const samples = [
			"ຢູດາ 1:1",
			"ຢດ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (ncq)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (ncq)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ໂຢຮັນ ມວຍ - ໂຢຮັນ ໄປ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ໂຢຮັນ ມວຍ – ໂຢຮັນ ໄປ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("ໂຢຮັນ ມວຍ — ໂຢຮັນ ໄປ").osis(), "1John.1-3John.1");
	});
});
