import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import * as lang from "../lang/lao.js";

describe("Localized book Gen (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gen (lao)", () => {
		assert.equal(p.parse("ປະຖົມມະການ 1:1").osis(), "Gen.1.1");
		assert.equal(p.parse("ປຖກ 1:1").osis(), "Gen.1.1");
	});
	it("should report the position of the whole reference: Gen (lao)", () => {
		const samples = [
			"ປະຖົມມະການ 1:1",
			"ປຖກ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Exod (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Exod (lao)", () => {
		assert.equal(p.parse("ອົບພະຍົບ 1:1").osis(), "Exod.1.1");
		assert.equal(p.parse("ອພຍ 1:1").osis(), "Exod.1.1");
	});
	it("should report the position of the whole reference: Exod (lao)", () => {
		const samples = [
			"ອົບພະຍົບ 1:1",
			"ອພຍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lev (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lev (lao)", () => {
		assert.equal(p.parse("ລະບຽບ^ພວກເລວີ 1:1").osis(), "Lev.1.1");
		assert.equal(p.parse("ລລວ 1:1").osis(), "Lev.1.1");
	});
	it("should report the position of the whole reference: Lev (lao)", () => {
		const samples = [
			"ລະບຽບ^ພວກເລວີ 1:1",
			"ລລວ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Num (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Num (lao)", () => {
		assert.equal(p.parse("ຈົດບັນຊີ 1:1").osis(), "Num.1.1");
		assert.equal(p.parse("ຈບຊ 1:1").osis(), "Num.1.1");
	});
	it("should report the position of the whole reference: Num (lao)", () => {
		const samples = [
			"ຈົດບັນຊີ 1:1",
			"ຈບຊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Lam (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Lam (lao)", () => {
		assert.equal(p.parse("ເພງ^ຄໍ່າຄວນ 1:1").osis(), "Lam.1.1");
		assert.equal(p.parse("ພຄຄ 1:1").osis(), "Lam.1.1");
	});
	it("should report the position of the whole reference: Lam (lao)", () => {
		const samples = [
			"ເພງ^ຄໍ່າຄວນ 1:1",
			"ພຄຄ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rev (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rev (lao)", () => {
		assert.equal(p.parse("ພຣະນິມິດ 1:1").osis(), "Rev.1.1");
		assert.equal(p.parse("ພນມ 1:1").osis(), "Rev.1.1");
	});
	it("should report the position of the whole reference: Rev (lao)", () => {
		const samples = [
			"ພຣະນິມິດ 1:1",
			"ພນມ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Deut (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Deut (lao)", () => {
		assert.equal(p.parse("ພຣະບັນຍັດສອງ 1:1").osis(), "Deut.1.1");
		assert.equal(p.parse("ພບຍ 1:1").osis(), "Deut.1.1");
	});
	it("should report the position of the whole reference: Deut (lao)", () => {
		const samples = [
			"ພຣະບັນຍັດສອງ 1:1",
			"ພບຍ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Josh (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Josh (lao)", () => {
		assert.equal(p.parse("ໂຢຊວຍ 1:1").osis(), "Josh.1.1");
		assert.equal(p.parse("ຢຊ 1:1").osis(), "Josh.1.1");
	});
	it("should report the position of the whole reference: Josh (lao)", () => {
		const samples = [
			"ໂຢຊວຍ 1:1",
			"ຢຊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Judg (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Judg (lao)", () => {
		assert.equal(p.parse("ພວກ^ຜູ້ປົກຄອງ 1:1").osis(), "Judg.1.1");
		assert.equal(p.parse("ຜປ 1:1").osis(), "Judg.1.1");
	});
	it("should report the position of the whole reference: Judg (lao)", () => {
		const samples = [
			"ພວກ^ຜູ້ປົກຄອງ 1:1",
			"ຜປ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ruth (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ruth (lao)", () => {
		assert.equal(p.parse("ນາງຣຸດ 1:1").osis(), "Ruth.1.1");
		assert.equal(p.parse("ນຣ 1:1").osis(), "Ruth.1.1");
	});
	it("should report the position of the whole reference: Ruth (lao)", () => {
		const samples = [
			"ນາງຣຸດ 1:1",
			"ນຣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Isa (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Isa (lao)", () => {
		assert.equal(p.parse("ເອຊາຢາ 1:1").osis(), "Isa.1.1");
		assert.equal(p.parse("ອຊຢ 1:1").osis(), "Isa.1.1");
	});
	it("should report the position of the whole reference: Isa (lao)", () => {
		const samples = [
			"ເອຊາຢາ 1:1",
			"ອຊຢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Sam (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Sam (lao)", () => {
		assert.equal(p.parse("1 ຊາມູເອນ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1 ຊມອ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ຊາມູເອນ 1:1").osis(), "1Sam.1.1");
		assert.equal(p.parse("1. ຊມອ 1:1").osis(), "1Sam.1.1");
	});
	it("should report the position of the whole reference: 1Sam (lao)", () => {
		const samples = [
			"1 ຊາມູເອນ 1:1",
			"1 ຊມອ 1:1",
			"1. ຊາມູເອນ 1:1",
			"1. ຊມອ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Sam (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Sam (lao)", () => {
		assert.equal(p.parse("2 ຊາມູເອນ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2 ຊມອ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ຊາມູເອນ 1:1").osis(), "2Sam.1.1");
		assert.equal(p.parse("2. ຊມອ 1:1").osis(), "2Sam.1.1");
	});
	it("should report the position of the whole reference: 2Sam (lao)", () => {
		const samples = [
			"2 ຊາມູເອນ 1:1",
			"2 ຊມອ 1:1",
			"2. ຊາມູເອນ 1:1",
			"2. ຊມອ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Kgs (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Kgs (lao)", () => {
		assert.equal(p.parse("1 ກະສັດ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1 ກສ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ກະສັດ 1:1").osis(), "1Kgs.1.1");
		assert.equal(p.parse("1. ກສ 1:1").osis(), "1Kgs.1.1");
	});
	it("should report the position of the whole reference: 1Kgs (lao)", () => {
		const samples = [
			"1 ກະສັດ 1:1",
			"1 ກສ 1:1",
			"1. ກະສັດ 1:1",
			"1. ກສ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Kgs (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Kgs (lao)", () => {
		assert.equal(p.parse("2 ກະສັດ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2 ກສ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ກະສັດ 1:1").osis(), "2Kgs.1.1");
		assert.equal(p.parse("2. ກສ 1:1").osis(), "2Kgs.1.1");
	});
	it("should report the position of the whole reference: 2Kgs (lao)", () => {
		const samples = [
			"2 ກະສັດ 1:1",
			"2 ກສ 1:1",
			"2. ກະສັດ 1:1",
			"2. ກສ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Chr (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Chr (lao)", () => {
		assert.equal(p.parse("1 ຂ່າວຄາວ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1 ຂຄ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ຂ່າວຄາວ 1:1").osis(), "1Chr.1.1");
		assert.equal(p.parse("1. ຂຄ 1:1").osis(), "1Chr.1.1");
	});
	it("should report the position of the whole reference: 1Chr (lao)", () => {
		const samples = [
			"1 ຂ່າວຄາວ 1:1",
			"1 ຂຄ 1:1",
			"1. ຂ່າວຄາວ 1:1",
			"1. ຂຄ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Chr (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Chr (lao)", () => {
		assert.equal(p.parse("2 ຂ່າວຄາວ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2 ຂຄ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ຂ່າວຄາວ 1:1").osis(), "2Chr.1.1");
		assert.equal(p.parse("2. ຂຄ 1:1").osis(), "2Chr.1.1");
	});
	it("should report the position of the whole reference: 2Chr (lao)", () => {
		const samples = [
			"2 ຂ່າວຄາວ 1:1",
			"2 ຂຄ 1:1",
			"2. ຂ່າວຄາວ 1:1",
			"2. ຂຄ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezra (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezra (lao)", () => {
		assert.equal(p.parse("ເອຊະຣາ 1:1").osis(), "Ezra.1.1");
		assert.equal(p.parse("ອຊຣ 1:1").osis(), "Ezra.1.1");
	});
	it("should report the position of the whole reference: Ezra (lao)", () => {
		const samples = [
			"ເອຊະຣາ 1:1",
			"ອຊຣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Neh (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Neh (lao)", () => {
		assert.equal(p.parse("ເນເຫມີຢາ 1:1").osis(), "Neh.1.1");
		assert.equal(p.parse("ນມຢ 1:1").osis(), "Neh.1.1");
	});
	it("should report the position of the whole reference: Neh (lao)", () => {
		const samples = [
			"ເນເຫມີຢາ 1:1",
			"ນມຢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Esth (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Esth (lao)", () => {
		assert.equal(p.parse("ເອສະເທີ 1:1").osis(), "Esth.1.1");
		assert.equal(p.parse("ອສທ 1:1").osis(), "Esth.1.1");
	});
	it("should report the position of the whole reference: Esth (lao)", () => {
		const samples = [
			"ເອສະເທີ 1:1",
			"ອສທ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Job (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Job (lao)", () => {
		assert.equal(p.parse("ໂຢບ 1:1").osis(), "Job.1.1");
	});
	it("should report the position of the whole reference: Job (lao)", () => {
		const samples = [
			"ໂຢບ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ps (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ps (lao)", () => {
		assert.equal(p.parse("ເພງ^ສັນລະເສີນ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ພສສ 1:1").osis(), "Ps.1.1");
		assert.equal(p.parse("ເພງສັນລະເສີນ 1:1").osis(), "Ps.1.1");
	});
	it("should report the position of the whole reference: Ps (lao)", () => {
		const samples = [
			"ເພງ^ສັນລະເສີນ 1:1",
			"ພສສ 1:1",
			"ເພງສັນລະເສີນ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Prov (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Prov (lao)", () => {
		assert.equal(p.parse("ສຸພາສິດ 1:1").osis(), "Prov.1.1");
		assert.equal(p.parse("ສພສ 1:1").osis(), "Prov.1.1");
	});
	it("should report the position of the whole reference: Prov (lao)", () => {
		const samples = [
			"ສຸພາສິດ 1:1",
			"ສພສ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eccl (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eccl (lao)", () => {
		assert.equal(p.parse("ປັນຍາຈານ 1:1").osis(), "Eccl.1.1");
		assert.equal(p.parse("ປຍຈ 1:1").osis(), "Eccl.1.1");
	});
	it("should report the position of the whole reference: Eccl (lao)", () => {
		const samples = [
			"ປັນຍາຈານ 1:1",
			"ປຍຈ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Song (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Song (lao)", () => {
		assert.equal(p.parse("ຍອດເພງ 1:1").osis(), "Song.1.1");
		assert.equal(p.parse("ຍພ 1:1").osis(), "Song.1.1");
	});
	it("should report the position of the whole reference: Song (lao)", () => {
		const samples = [
			"ຍອດເພງ 1:1",
			"ຍພ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jer (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jer (lao)", () => {
		assert.equal(p.parse("ເຢເຣມີຢາ 1:1").osis(), "Jer.1.1");
		assert.equal(p.parse("ຢມຢ 1:1").osis(), "Jer.1.1");
	});
	it("should report the position of the whole reference: Jer (lao)", () => {
		const samples = [
			"ເຢເຣມີຢາ 1:1",
			"ຢມຢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Ezek (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Ezek (lao)", () => {
		assert.equal(p.parse("ເອເຊກຽນ 1:1").osis(), "Ezek.1.1");
		assert.equal(p.parse("ອຊກ 1:1").osis(), "Ezek.1.1");
	});
	it("should report the position of the whole reference: Ezek (lao)", () => {
		const samples = [
			"ເອເຊກຽນ 1:1",
			"ອຊກ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Dan (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Dan (lao)", () => {
		assert.equal(p.parse("ດານີເອນ 1:1").osis(), "Dan.1.1");
		assert.equal(p.parse("ດນອ 1:1").osis(), "Dan.1.1");
	});
	it("should report the position of the whole reference: Dan (lao)", () => {
		const samples = [
			"ດານີເອນ 1:1",
			"ດນອ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hos (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hos (lao)", () => {
		assert.equal(p.parse("ໂຮເສອາ 1:1").osis(), "Hos.1.1");
		assert.equal(p.parse("ຮສອ 1:1").osis(), "Hos.1.1");
	});
	it("should report the position of the whole reference: Hos (lao)", () => {
		const samples = [
			"ໂຮເສອາ 1:1",
			"ຮສອ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Joel (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Joel (lao)", () => {
		assert.equal(p.parse("ໂຢເອນ 1:1").osis(), "Joel.1.1");
		assert.equal(p.parse("ຢອ 1:1").osis(), "Joel.1.1");
	});
	it("should report the position of the whole reference: Joel (lao)", () => {
		const samples = [
			"ໂຢເອນ 1:1",
			"ຢອ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Amos (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Amos (lao)", () => {
		assert.equal(p.parse("ອາໂມດ 1:1").osis(), "Amos.1.1");
		assert.equal(p.parse("ອມ 1:1").osis(), "Amos.1.1");
	});
	it("should report the position of the whole reference: Amos (lao)", () => {
		const samples = [
			"ອາໂມດ 1:1",
			"ອມ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Obad (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Obad (lao)", () => {
		assert.equal(p.parse("ໂອບາດີຢາ 1:1").osis(), "Obad.1.1");
		assert.equal(p.parse("ອບຢ 1:1").osis(), "Obad.1.1");
	});
	it("should report the position of the whole reference: Obad (lao)", () => {
		const samples = [
			"ໂອບາດີຢາ 1:1",
			"ອບຢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jonah (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jonah (lao)", () => {
		assert.equal(p.parse("ໂຢນາ 1:1").osis(), "Jonah.1.1");
		assert.equal(p.parse("ຢນ 1:1").osis(), "Jonah.1.1");
	});
	it("should report the position of the whole reference: Jonah (lao)", () => {
		const samples = [
			"ໂຢນາ 1:1",
			"ຢນ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mic (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mic (lao)", () => {
		assert.equal(p.parse("ມີກາ 1:1").osis(), "Mic.1.1");
		assert.equal(p.parse("ມກ 1:1").osis(), "Mic.1.1");
	});
	it("should report the position of the whole reference: Mic (lao)", () => {
		const samples = [
			"ມີກາ 1:1",
			"ມກ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Nah (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Nah (lao)", () => {
		assert.equal(p.parse("ນາຮູມ 1:1").osis(), "Nah.1.1");
		assert.equal(p.parse("ນຮ 1:1").osis(), "Nah.1.1");
	});
	it("should report the position of the whole reference: Nah (lao)", () => {
		const samples = [
			"ນາຮູມ 1:1",
			"ນຮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hab (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hab (lao)", () => {
		assert.equal(p.parse("ຮາບາກຸກ 1:1").osis(), "Hab.1.1");
		assert.equal(p.parse("ຮບກ 1:1").osis(), "Hab.1.1");
	});
	it("should report the position of the whole reference: Hab (lao)", () => {
		const samples = [
			"ຮາບາກຸກ 1:1",
			"ຮບກ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zeph (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zeph (lao)", () => {
		assert.equal(p.parse("ເຊຟານີຢາ 1:1").osis(), "Zeph.1.1");
		assert.equal(p.parse("ຊຟຢ 1:1").osis(), "Zeph.1.1");
	});
	it("should report the position of the whole reference: Zeph (lao)", () => {
		const samples = [
			"ເຊຟານີຢາ 1:1",
			"ຊຟຢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Hag (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Hag (lao)", () => {
		assert.equal(p.parse("ຮັກກາຍ 1:1").osis(), "Hag.1.1");
		assert.equal(p.parse("ຮກ 1:1").osis(), "Hag.1.1");
	});
	it("should report the position of the whole reference: Hag (lao)", () => {
		const samples = [
			"ຮັກກາຍ 1:1",
			"ຮກ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Zech (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Zech (lao)", () => {
		assert.equal(p.parse("ເຊກາຣີຢາ 1:1").osis(), "Zech.1.1");
		assert.equal(p.parse("ຊກຢ 1:1").osis(), "Zech.1.1");
	});
	it("should report the position of the whole reference: Zech (lao)", () => {
		const samples = [
			"ເຊກາຣີຢາ 1:1",
			"ຊກຢ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mal (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mal (lao)", () => {
		assert.equal(p.parse("ມາລາກີ 1:1").osis(), "Mal.1.1");
		assert.equal(p.parse("ມລກ 1:1").osis(), "Mal.1.1");
	});
	it("should report the position of the whole reference: Mal (lao)", () => {
		const samples = [
			"ມາລາກີ 1:1",
			"ມລກ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Matt (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Matt (lao)", () => {
		assert.equal(p.parse("ມັດທາຍ 1:1").osis(), "Matt.1.1");
		assert.equal(p.parse("ມທ 1:1").osis(), "Matt.1.1");
	});
	it("should report the position of the whole reference: Matt (lao)", () => {
		const samples = [
			"ມັດທາຍ 1:1",
			"ມທ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Mark (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Mark (lao)", () => {
		assert.equal(p.parse("ມາຣະໂກ 1:1").osis(), "Mark.1.1");
		assert.equal(p.parse("ມຣກ 1:1").osis(), "Mark.1.1");
	});
	it("should report the position of the whole reference: Mark (lao)", () => {
		const samples = [
			"ມາຣະໂກ 1:1",
			"ມຣກ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Luke (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Luke (lao)", () => {
		assert.equal(p.parse("ລູກາ 1:1").osis(), "Luke.1.1");
		assert.equal(p.parse("ລກ 1:1").osis(), "Luke.1.1");
	});
	it("should report the position of the whole reference: Luke (lao)", () => {
		const samples = [
			"ລູກາ 1:1",
			"ລກ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1John (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1John (lao)", () => {
		assert.equal(p.parse("1ຢຮ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ໂຢຮັນ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1 ຢຮ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ໂຢຮັນ 1:1").osis(), "1John.1.1");
		assert.equal(p.parse("1. ຢຮ 1:1").osis(), "1John.1.1");
	});
	it("should report the position of the whole reference: 1John (lao)", () => {
		const samples = [
			"1ຢຮ 1:1",
			"1 ໂຢຮັນ 1:1",
			"1 ຢຮ 1:1",
			"1. ໂຢຮັນ 1:1",
			"1. ຢຮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2John (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2John (lao)", () => {
		assert.equal(p.parse("2ຢຮ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ໂຢຮັນ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2 ຢຮ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ໂຢຮັນ 1:1").osis(), "2John.1.1");
		assert.equal(p.parse("2. ຢຮ 1:1").osis(), "2John.1.1");
	});
	it("should report the position of the whole reference: 2John (lao)", () => {
		const samples = [
			"2ຢຮ 1:1",
			"2 ໂຢຮັນ 1:1",
			"2 ຢຮ 1:1",
			"2. ໂຢຮັນ 1:1",
			"2. ຢຮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 3John (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 3John (lao)", () => {
		assert.equal(p.parse("3 ໂຢຮັນ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3 ຢຮ 1:1").osis(), "3John.1.1");
		assert.equal(p.parse("3ຢຮ 1:1").osis(), "3John.1.1");
	});
	it("should report the position of the whole reference: 3John (lao)", () => {
		const samples = [
			"3 ໂຢຮັນ 1:1",
			"3 ຢຮ 1:1",
			"3ຢຮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book John (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: John (lao)", () => {
		assert.equal(p.parse("ໂຢຮັນ 1:1").osis(), "John.1.1");
		assert.equal(p.parse("ຢຮ 1:1").osis(), "John.1.1");
	});
	it("should report the position of the whole reference: John (lao)", () => {
		const samples = [
			"ໂຢຮັນ 1:1",
			"ຢຮ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Acts (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Acts (lao)", () => {
		assert.equal(p.parse("ກິດຈະການ 1:1").osis(), "Acts.1.1");
		assert.equal(p.parse("ກຈກ 1:1").osis(), "Acts.1.1");
	});
	it("should report the position of the whole reference: Acts (lao)", () => {
		const samples = [
			"ກິດຈະການ 1:1",
			"ກຈກ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Rom (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Rom (lao)", () => {
		assert.equal(p.parse("ໂຣມ 1:1").osis(), "Rom.1.1");
		assert.equal(p.parse("ຣມ 1:1").osis(), "Rom.1.1");
	});
	it("should report the position of the whole reference: Rom (lao)", () => {
		const samples = [
			"ໂຣມ 1:1",
			"ຣມ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Cor (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Cor (lao)", () => {
		assert.equal(p.parse("1 ໂກຣິນໂທ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1 ກຣທ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ໂກຣິນໂທ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1. ກຣທ 1:1").osis(), "1Cor.1.1");
		assert.equal(p.parse("1ກຣທ 1:1").osis(), "1Cor.1.1");
	});
	it("should report the position of the whole reference: 1Cor (lao)", () => {
		const samples = [
			"1 ໂກຣິນໂທ 1:1",
			"1 ກຣທ 1:1",
			"1. ໂກຣິນໂທ 1:1",
			"1. ກຣທ 1:1",
			"1ກຣທ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Cor (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Cor (lao)", () => {
		assert.equal(p.parse("2 ໂກຣິນໂທ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2 ກຣທ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ໂກຣິນໂທ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2. ກຣທ 1:1").osis(), "2Cor.1.1");
		assert.equal(p.parse("2ກຣທ 1:1").osis(), "2Cor.1.1");
	});
	it("should report the position of the whole reference: 2Cor (lao)", () => {
		const samples = [
			"2 ໂກຣິນໂທ 1:1",
			"2 ກຣທ 1:1",
			"2. ໂກຣິນໂທ 1:1",
			"2. ກຣທ 1:1",
			"2ກຣທ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Col (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Col (lao)", () => {
		assert.equal(p.parse("ໂກໂລຊາຍ 1:1").osis(), "Col.1.1");
		assert.equal(p.parse("ກລຊ 1:1").osis(), "Col.1.1");
	});
	it("should report the position of the whole reference: Col (lao)", () => {
		const samples = [
			"ໂກໂລຊາຍ 1:1",
			"ກລຊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Gal (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Gal (lao)", () => {
		assert.equal(p.parse("ຄາລາເຕຍ 1:1").osis(), "Gal.1.1");
		assert.equal(p.parse("ຄລຕ 1:1").osis(), "Gal.1.1");
	});
	it("should report the position of the whole reference: Gal (lao)", () => {
		const samples = [
			"ຄາລາເຕຍ 1:1",
			"ຄລຕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Eph (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Eph (lao)", () => {
		assert.equal(p.parse("ເອເຟໂຊ 1:1").osis(), "Eph.1.1");
		assert.equal(p.parse("ອຟຊ 1:1").osis(), "Eph.1.1");
	});
	it("should report the position of the whole reference: Eph (lao)", () => {
		const samples = [
			"ເອເຟໂຊ 1:1",
			"ອຟຊ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phil (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phil (lao)", () => {
		assert.equal(p.parse("ຟີລິບປອຍ 1:1").osis(), "Phil.1.1");
		assert.equal(p.parse("ຟລປ 1:1").osis(), "Phil.1.1");
	});
	it("should report the position of the whole reference: Phil (lao)", () => {
		const samples = [
			"ຟີລິບປອຍ 1:1",
			"ຟລປ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Thess (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Thess (lao)", () => {
		assert.equal(p.parse("1 ເທສະໂລນິກ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1 ທສນ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ເທສະໂລນິກ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1. ທສນ 1:1").osis(), "1Thess.1.1");
		assert.equal(p.parse("1ທສນ 1:1").osis(), "1Thess.1.1");
	});
	it("should report the position of the whole reference: 1Thess (lao)", () => {
		const samples = [
			"1 ເທສະໂລນິກ 1:1",
			"1 ທສນ 1:1",
			"1. ເທສະໂລນິກ 1:1",
			"1. ທສນ 1:1",
			"1ທສນ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Thess (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Thess (lao)", () => {
		assert.equal(p.parse("2 ເທສະໂລນິກ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2 ທສນ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ເທສະໂລນິກ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2. ທສນ 1:1").osis(), "2Thess.1.1");
		assert.equal(p.parse("2ທສນ 1:1").osis(), "2Thess.1.1");
	});
	it("should report the position of the whole reference: 2Thess (lao)", () => {
		const samples = [
			"2 ເທສະໂລນິກ 1:1",
			"2 ທສນ 1:1",
			"2. ເທສະໂລນິກ 1:1",
			"2. ທສນ 1:1",
			"2ທສນ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Tim (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Tim (lao)", () => {
		assert.equal(p.parse("1 ຕີໂມທຽວ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1 ຕມທ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ຕີໂມທຽວ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1. ຕມທ 1:1").osis(), "1Tim.1.1");
		assert.equal(p.parse("1ຕມທ 1:1").osis(), "1Tim.1.1");
	});
	it("should report the position of the whole reference: 1Tim (lao)", () => {
		const samples = [
			"1 ຕີໂມທຽວ 1:1",
			"1 ຕມທ 1:1",
			"1. ຕີໂມທຽວ 1:1",
			"1. ຕມທ 1:1",
			"1ຕມທ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Tim (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Tim (lao)", () => {
		assert.equal(p.parse("2 ຕີໂມທຽວ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2 ຕມທ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ຕີໂມທຽວ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2. ຕມທ 1:1").osis(), "2Tim.1.1");
		assert.equal(p.parse("2ຕມທ 1:1").osis(), "2Tim.1.1");
	});
	it("should report the position of the whole reference: 2Tim (lao)", () => {
		const samples = [
			"2 ຕີໂມທຽວ 1:1",
			"2 ຕມທ 1:1",
			"2. ຕີໂມທຽວ 1:1",
			"2. ຕມທ 1:1",
			"2ຕມທ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Titus (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Titus (lao)", () => {
		assert.equal(p.parse("ຕີໂຕ 1:1").osis(), "Titus.1.1");
		assert.equal(p.parse("ຕຕ 1:1").osis(), "Titus.1.1");
	});
	it("should report the position of the whole reference: Titus (lao)", () => {
		const samples = [
			"ຕີໂຕ 1:1",
			"ຕຕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Phlm (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Phlm (lao)", () => {
		assert.equal(p.parse("ຟີເລໂມນ 1:1").osis(), "Phlm.1.1");
		assert.equal(p.parse("ຟລມ 1:1").osis(), "Phlm.1.1");
	});
	it("should report the position of the whole reference: Phlm (lao)", () => {
		const samples = [
			"ຟີເລໂມນ 1:1",
			"ຟລມ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Heb (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Heb (lao)", () => {
		assert.equal(p.parse("ເຮັບເຣີ 1:1").osis(), "Heb.1.1");
		assert.equal(p.parse("ຮຣ 1:1").osis(), "Heb.1.1");
	});
	it("should report the position of the whole reference: Heb (lao)", () => {
		const samples = [
			"ເຮັບເຣີ 1:1",
			"ຮຣ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jas (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jas (lao)", () => {
		assert.equal(p.parse("ຢາໂກໂບ 1:1").osis(), "Jas.1.1");
		assert.equal(p.parse("ຢກບ 1:1").osis(), "Jas.1.1");
	});
	it("should report the position of the whole reference: Jas (lao)", () => {
		const samples = [
			"ຢາໂກໂບ 1:1",
			"ຢກບ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 1Pet (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 1Pet (lao)", () => {
		assert.equal(p.parse("1 ເປໂຕ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1 ປຕ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ເປໂຕ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1. ປຕ 1:1").osis(), "1Pet.1.1");
		assert.equal(p.parse("1ປຕ 1:1").osis(), "1Pet.1.1");
	});
	it("should report the position of the whole reference: 1Pet (lao)", () => {
		const samples = [
			"1 ເປໂຕ 1:1",
			"1 ປຕ 1:1",
			"1. ເປໂຕ 1:1",
			"1. ປຕ 1:1",
			"1ປຕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book 2Pet (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: 2Pet (lao)", () => {
		assert.equal(p.parse("2 ເປໂຕ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2 ປຕ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ເປໂຕ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2. ປຕ 1:1").osis(), "2Pet.1.1");
		assert.equal(p.parse("2ປຕ 1:1").osis(), "2Pet.1.1");
	});
	it("should report the position of the whole reference: 2Pet (lao)", () => {
		const samples = [
			"2 ເປໂຕ 1:1",
			"2 ປຕ 1:1",
			"2. ເປໂຕ 1:1",
			"2. ປຕ 1:1",
			"2ປຕ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Localized book Jude (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book: Jude (lao)", () => {
		assert.equal(p.parse("ຢູດາ 1:1").osis(), "Jude.1.1");
		assert.equal(p.parse("ຢດ 1:1").osis(), "Jude.1.1");
	});
	it("should report the position of the whole reference: Jude (lao)", () => {
		const samples = [
			"ຢູດາ 1:1",
			"ຢດ 1:1",
		];
		for (const text of samples) {
			assert.deepEqual(p.parse(text).osis_and_indices().map((found) => found.indices), [[0, text.length]], text);
		}
	});
});
describe("Parser helper should handle book ranges (lao)", () => {
	let p = {}
	beforeEach(() => {
		p = new bcv_parser(lang);
		p.set_options({"book_alone_strategy":"ignore","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona"});
	});
	it("should handle book ranges (lao)", () => {
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1ຢຮ - 3 ໂຢຮັນ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1ຢຮ – 3 ໂຢຮັນ").osis(), "1John.1-3John.1");
		p.set_options({"book_alone_strategy":"full","book_sequence_strategy":"ignore","osis_compaction_strategy":"bc","captive_end_digits_strategy":"delete","testaments":"ona","book_range_strategy":"include"});
		assert.equal(p.parse("1ຢຮ — 3 ໂຢຮັນ").osis(), "1John.1-3John.1");
	});
});
