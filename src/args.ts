import { combinedCodes, type Combined } from "./combined";
import { createHash } from "node:crypto";
import { access } from "node:fs/promises";
import { fileBaseToLangCode, langCodeToFileBase } from "./lang_code_utils";

const maxGeneratedNameLength = 30;

type BuildArgs = {
	langs: string[];
	profile?: Combined;
	outputLang: string;
	cross: boolean;
	bookPrefixes: boolean;
	conflicts: "first" | "all";
	core?: string;
};

export async function getLanguageArgs(langDir: string, args = process.argv.slice(2)): Promise<BuildArgs> {
	const inputs: string[] = [];
	let cross = false;
	let bookPrefixes: boolean | undefined;
	let outputLang = "";
	let conflicts: BuildArgs["conflicts"] | undefined;
	let core: string | undefined;

	for (let i = 0; i < args.length; i++) {
		const arg = args[i];
		if (arg === "--cross") {
			cross = true;
		} else if (arg === "--book-prefixes" || arg === "--no-book-prefixes") {
			if (bookPrefixes !== undefined) throw new Error("Specify only one book prefix option.");
			bookPrefixes = arg === "--book-prefixes";
		} else if (arg === "--out" || arg === "-o" || arg === "--core" || arg === "--merge-mode" || arg === "--conflicts") {
			const value = args[++i];
			if (!value || value.startsWith("-")) throw new Error(`Missing value for ${arg}`);
			if (arg === "--core") {
				core = value;
			} else if (arg === "--out" || arg === "-o") {
				outputLang = value;
			} else {
				if (conflicts) throw new Error("Specify only one conflict policy.");
				if (arg === "--merge-mode") {
					if (value !== "smart" && value !== "append") throw new Error(`Invalid merge mode: ${value}`);
					conflicts = value === "smart" ? "all" : "first";
				} else {
					if (value !== "first" && value !== "all") throw new Error(`Invalid conflict policy: ${value}. Expected first or all.`);
					conflicts = value;
				}
			}
		} else if (arg.startsWith("-")) {
			throw new Error(`Unknown option: ${arg}`);
		} else {
			inputs.push(...arg.split(",").map(code => code.trim()));
		}
	}

	if (!inputs.length) throw new Error("Supply one or more ISO 639-3 codes, e.g. node bin/build_lang.js eng spa");
	const profile = cross && inputs.length === 1 && (inputs[0] === "full" || inputs[0] === "ascii") ? inputs[0] : undefined;
	if (profile) outputLang ||= profile;
	const langs = profile ? combinedCodes : [...new Set(inputs)];
	// The original --cross command defaulted to append (first language wins).
	const defaultConflicts = cross ? "first" : "all";
	cross ||= inputs.length > 1;
	if (cross && langs.length < 2) throw new Error("Cross-language builds require two or more distinct languages.");
	for (const lang of langs) {
		if (!/^[a-z]{3}$/.test(lang)) throw new Error(`Invalid ISO 639-3 code: ${lang}`);
		try {
			await access(`${langDir}/${langCodeToFileBase(lang)}.yaml`);
		} catch {
			throw new Error(`No language data for ${lang}`);
		}
	}

	if (!outputLang) {
		outputLang = langs.join("_");
		if (outputLang.length > maxGeneratedNameLength) {
			const digest = createHash("sha256").update(outputLang).digest("hex").slice(0, 16);
			outputLang = `${langs[0]}_${langs.length}_${digest}`;
		}
	}
	if (!/^[a-zA-Z0-9_]+$/.test(outputLang)) {
		throw new Error("Use only letters, digits and underscores in the output name.");
	}
	if (cross && outputLang.length === 3) {
		throw new Error(`Cross-language output code must not be 3 characters: ${outputLang}`);
	}
	if (outputLang !== langs[0] && fileBaseToLangCode(outputLang).length === 3) {
		throw new Error(`Output would overwrite a language module: ${outputLang}`);
	}
	return { langs, ...(profile && { profile }), outputLang, cross, bookPrefixes: bookPrefixes ?? cross, conflicts: conflicts ?? defaultConflicts, core };
}
