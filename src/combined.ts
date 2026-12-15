export type Combined = "full" | "ascii";

// The two distributed parsers have a fixed roster. Keep their historical
// metadata separate from the order used to settle ambiguous abbreviations.
const languages = {
	ar: "ara", bg: "bul", ceb: "ceb", cs: "ces", cy: "cym", da: "dan", de: "deu", el: "grc", en: "eng", es: "spa",
	fa: "fas", fi: "fin", fr: "fra", he: "heb", hi: "hin", hr: "hrv", ht: "hat", hu: "hun", id: "ind", is: "isl",
	it: "ita", ja: "jpn", jv: "jav", ko: "kor", la: "lat", mk: "mkd", mr: "mar", ne: "nep", nl: "nld", no: "nor",
	or: "ori", pa: "pan", pl: "pol", pt: "por", ro: "ron", ru: "rus", sk: "slk", so: "som", sq: "sqi", sr: "srp",
	sv: "swe", sw: "swa", ta: "tam", th: "tha", tl: "tgl", uk: "ukr", ur: "urd", vi: "vie", wal: "wal", zh: "zho"
};
const priority = ["eng", "spa", "deu", "por", "pol", "zho", "rus", "ita", "hun", "ces", "ukr", "tgl", "hrv", "swe", "slk", "srp", "ind", "nld", "ceb"];
export const combinedCodes = [...new Set([...priority, ...Object.values(languages)])];
export const combinedPrefixes = Object.keys(languages);

// High-risk false positives and explicit readings from the original builds.
// Match the same whitespace and case variants as the cross-language merger.
export const excludedSpellings = [
	"И. Н", "И Н", "Ri", "1 K", "1. K", "I. K", "IK", "2 K", "2. K", "II. K", "IIK",
	"Ca", "En", "Pi bel Chante a", "Ai", "Ad", "J", "Iv", "In", "Nas"
];

// Optional spaces would turn "I Sa" into Isaiah, "Samueli I" into
// "Samuel II", and "I K" into the excluded "IK".
export const spacedNames: Record<string, string> = {
	"i sa": "1Sam", "i s": "1Sam", "samueli i": "1Sam", "i k": "1Kgs", "ii k": "2Kgs"
};

export const preferredNames: Record<string, string[]> = {
	Lev: ["利", "Im"], Josh: ["書"], Judg: ["Bir"],
	"1Kgs": ["1 Ks", "1. Ks", "I Ks", "I. Ks", "1 Re", "1. Re", "I. Ki", "I Ki", "1 Цар"],
	"2Kgs": ["2 Ks", "2. Ks", "II Ks", "II. Ks", "2 Re", "2. Re", "2 Цар"],
	Ezra: ["拉"], Job: ["伯"], Song: ["Songs", "Hoga", "歌", "Sol", "Ασ", "பாடல்"],
	Lam: ["La"], Jonah: ["Yun"], Mic: ["Mi"], Matt: ["太"], John: ["Jan", "約", "ИН", "yo"],
	Acts: ["Апостол", "At"], Rom: ["R"], Titus: ["Ti"], Rev: ["Re"]
};

export function includeName(profile: Combined, text: string): boolean {
	return profile === "full" || /^[\x00-\x7f\u2000-\u206f]+$/u.test(text);
}
