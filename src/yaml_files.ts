import type { TranslationRow } from "./translations";
import { readFile } from "node:fs/promises";
import YAML from "yaml";
import { langCodeToFileBase } from "./lang_code_utils";
import { applyLanguageOverridesFile } from "./overrides";

type UnknownRecord = Record<string, unknown>;
type LanguageData = {
	variables: UnknownRecord;
	options: UnknownRecord;
	ordinals: unknown[];
	books: unknown[];
	translations: TranslationRow[];
};

function mergeLists(base: UnknownRecord, incoming: UnknownRecord, keys = Object.keys(incoming)): void {
	for (const key of keys) {
		const values = incoming[key];
		if (!Array.isArray(values)) continue;
		const current = Array.isArray(base[key]) ? base[key] : [];
		const seen = new Set(current.map(value => JSON.stringify(value)));
		for (const value of values) {
			const id = JSON.stringify(value);
			if (!seen.has(id)) current.push(value);
			seen.add(id);
		}
		base[key] = current;
	}
}

// Resolve defaults, overrides and translation rows independently. In particular,
// a later language's defaults must not depend on which language came first.
async function readLanguage(lang: string, dir: string, defaults: LanguageData, published: boolean): Promise<LanguageData> {
	const file = langCodeToFileBase(lang);
	const data = YAML.parse(await readFile(`${dir}/${file}.yaml`, "utf8")) ?? {};
	await applyLanguageOverridesFile(data, dir, file);
	const translations = [...(data.translations ?? [])];
	if (!published) {
		try {
			const generated = YAML.parse(await readFile(`${dir}/gen/${file}-translations.yaml`, "utf8"));
			translations.push(...(generated?.translations ?? []));
		} catch (error) {
			if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
		}
	}
	return {
		variables: { ...defaults.variables, ...data.variables },
		options: { ...structuredClone(defaults.options), ...data.options },
		books: data.books ?? [],
		ordinals: data.ordinals ?? [],
		translations
	};
}

export async function getYamlData(langs: string[], dir: string, published = false) {
	const defaults = YAML.parse(await readFile(`${dir}/_defaults.yaml`, "utf8"));
	const sources: LanguageData[] = [];
	for (const lang of langs) sources.push(await readLanguage(lang, dir, defaults, published));
	const { variables, options } = structuredClone(sources[0]);
	for (const source of sources.slice(1)) {
		// Ordinals belong to numbered-book patterns, not the passage vocabulary.
		mergeLists(variables, source.variables, ["first", "second", "third"]);
		mergeLists(options, source.options, ["expand_characters", "alternate_straight_apostrophe_characters"]);
		for (const key of ["number_prefix", "extra_chapter_verse_separators"]) {
			options[key] = [...new Set(String(options[key] ?? "") + String(source.options[key] ?? ""))].join("");
		}
	}
	if (sources.length > 1) {
		const before = sources.map(source => (source.options.before_passage_allowed_characters as { regexp: string }).regexp);
		options.before_passage_allowed_characters = { regexp: `(?:${[...new Set(before)].join("|")})` };
	}
	return { sources, variables, options, translations: sources.flatMap(source => source.translations) };
}
