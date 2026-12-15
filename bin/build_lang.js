// src/combined.ts
var languages = {
  ar: "ara",
  bg: "bul",
  ceb: "ceb",
  cs: "ces",
  cy: "cym",
  da: "dan",
  de: "deu",
  el: "grc",
  en: "eng",
  es: "spa",
  fa: "fas",
  fi: "fin",
  fr: "fra",
  he: "heb",
  hi: "hin",
  hr: "hrv",
  ht: "hat",
  hu: "hun",
  id: "ind",
  is: "isl",
  it: "ita",
  ja: "jpn",
  jv: "jav",
  ko: "kor",
  la: "lat",
  mk: "mkd",
  mr: "mar",
  ne: "nep",
  nl: "nld",
  no: "nor",
  or: "ori",
  pa: "pan",
  pl: "pol",
  pt: "por",
  ro: "ron",
  ru: "rus",
  sk: "slk",
  so: "som",
  sq: "sqi",
  sr: "srp",
  sv: "swe",
  sw: "swa",
  ta: "tam",
  th: "tha",
  tl: "tgl",
  uk: "ukr",
  ur: "urd",
  vi: "vie",
  wal: "wal",
  zh: "zho"
};
var priority = ["eng", "spa", "deu", "por", "pol", "zho", "rus", "ita", "hun", "ces", "ukr", "tgl", "hrv", "swe", "slk", "srp", "ind", "nld", "ceb"];
var combinedCodes = [.../* @__PURE__ */ new Set([...priority, ...Object.values(languages)])];
var combinedPrefixes = Object.keys(languages);
var excludedSpellings = [
  "И. Н",
  "И Н",
  "Ri",
  "1 K",
  "1. K",
  "I. K",
  "IK",
  "2 K",
  "2. K",
  "II. K",
  "IIK",
  "Ca",
  "En",
  "Pi bel Chante a",
  "Ai",
  "Ad",
  "J",
  "Iv",
  "In",
  "Nas"
];
var spacedNames = {
  "i sa": "1Sam",
  "i s": "1Sam",
  "samueli i": "1Sam",
  "i k": "1Kgs",
  "ii k": "2Kgs"
};
var preferredNames = {
  Lev: ["利", "Im"],
  Josh: ["書"],
  Judg: ["Bir"],
  "1Kgs": ["1 Ks", "1. Ks", "I Ks", "I. Ks", "1 Re", "1. Re", "I. Ki", "I Ki", "1 Цар"],
  "2Kgs": ["2 Ks", "2. Ks", "II Ks", "II. Ks", "2 Re", "2. Re", "2 Цар"],
  Ezra: ["拉"],
  Job: ["伯"],
  Song: ["Songs", "Hoga", "歌", "Sol", "Ασ", "பாடல்"],
  Lam: ["La"],
  Jonah: ["Yun"],
  Mic: ["Mi"],
  Matt: ["太"],
  John: ["Jan", "約", "ИН", "yo"],
  Acts: ["Апостол", "At"],
  Rom: ["R"],
  Titus: ["Ti"],
  Rev: ["Re"]
};
function includeName(profile2, text) {
  return profile2 === "full" || /^[\x00-\x7f\u2000-\u206f]+$/u.test(text);
}

// src/translations.ts
import { parse as parseYaml } from "yaml";
function parseRow(row) {
  if (typeof row === "string") {
    if (!row) return null;
    const parts = row.split(",");
    const text = (parts[0] || "").trim();
    if (!text) return null;
    const osis = (parts[1] || "").trim();
    const system = (parts[2] || "").trim();
    const out = { text };
    if (osis) out.osis = osis;
    if (system) out.system = system;
    return out;
  }
  if (!row || !row.text) return null;
  return {
    text: row.text,
    osis: row.osis,
    system: row.system
  };
}
function parseTranslationRows(rows = []) {
  const texts = [];
  const aliases = {};
  const seen = /* @__PURE__ */ new Set();
  for (const row of rows) {
    const parsed = parseRow(row);
    if (!parsed) continue;
    const text = parsed.text;
    const osis = (parsed.osis || "").trim();
    const system = (parsed.system || "").trim();
    if (seen.has(text.toLowerCase())) continue;
    seen.add(text.toLowerCase());
    texts.push(text);
    if (osis || system) {
      const key = text.toLowerCase();
      const alias = {
        system: system || "default"
      };
      if (osis) {
        alias.osis = osis;
      }
      aliases[key] = alias;
    }
  }
  return { texts, aliases };
}
function parseTranslationSystemsYaml(source) {
  const trimmed = source.trim();
  if (!trimmed) return {};
  return parseYaml(trimmed) ?? {};
}
function parseTranslationSystemsLiteral(source) {
  const trimmed = source.trim();
  if (!trimmed) return {};
  const wrapped = `return (${trimmed});`;
  const fn = new Function(wrapped);
  return fn() ?? {};
}

// src/regexps.ts
import { createRequire } from "node:module";
var require2 = createRequire(import.meta.url);
var { RegExpBuilder } = require2("@pemistahl/grex");
var maxRecurseLevel = 5;
var spacePlaceholder = "\0";
var escapeRegex = (value) => value.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");
function expandNormalizedStrings(strings, normalize) {
  if (normalize === "none") return strings;
  const out = /* @__PURE__ */ new Set();
  for (const str of strings) {
    out.add(str);
    const nfd = str.normalize("NFD");
    const stripped = nfd.replace(/\p{M}+/gu, "");
    out.add(recompose(stripped));
    out.add(nfd.normalize("NFC"));
    for (const variant of expandAccentVariants(str)) {
      out.add(recompose(variant));
    }
  }
  return [...out];
}
function recompose(str) {
  for (const ch of str) {
    if (ch.normalize("NFC") !== ch) return str;
  }
  return str.normalize("NFC");
}
function expandAccentVariants(str, maxVariants = 256) {
  const choices = [];
  for (const ch of str) {
    const nfd = ch.normalize("NFD");
    const base = recompose(nfd.replace(/\p{M}+/gu, ""));
    if (base !== ch) {
      choices.push([ch, base]);
    } else {
      choices.push([ch]);
    }
  }
  let variants = [""];
  for (const opts of choices) {
    const next = [];
    for (const v of variants) {
      for (const opt of opts) {
        next.push(v + opt);
        if (next.length > maxVariants) return [];
      }
    }
    variants = next;
  }
  return variants;
}
function applyReplaceSpaces(strings, replaceSpacesWith2) {
  if (!replaceSpacesWith2) return strings;
  const matcher = new RegExp(replaceSpacesWith2.regexp, "gu");
  return strings.map((str) => str.replace(matcher, spacePlaceholder));
}
function replacePlaceholderInPattern(pattern, replaceSpacesWith2) {
  if (!replaceSpacesWith2) return pattern;
  const replacement = replaceSpacesWith2.replacement;
  let out = pattern.replace(/\\x00/g, replacement);
  out = out.replace(/\x00/g, replacement);
  return out;
}
function unescapeHyphenOutsideCharClass(pattern) {
  let out = "";
  let inClass = false;
  let escaped = false;
  for (let i = 0; i < pattern.length; i++) {
    const ch = pattern[i];
    if (escaped) {
      if (ch === "-" && !inClass) {
        out += "-";
      } else {
        out += `\\${ch}`;
      }
      escaped = false;
      continue;
    }
    if (ch === "\\") {
      escaped = true;
      continue;
    }
    if (ch === "[" && !inClass) {
      inClass = true;
      out += ch;
      continue;
    }
    if (ch === "]" && inClass) {
      inClass = false;
      out += ch;
      continue;
    }
    out += ch;
  }
  if (escaped) {
    out += "\\";
  }
  return out;
}
function normalizePattern(pattern, replaceSpacesWith2) {
  return unescapeHyphenOutsideCharClass(replacePlaceholderInPattern(pattern, replaceSpacesWith2));
}
function buildRecursive(strings, level = 1, normalize = "combining_characters", replaceSpacesWith2 = null) {
  if (level > maxRecurseLevel) {
    throw new Error(`Maximum recursion level (${maxRecurseLevel}) exceeded while building regexp pattern`);
  }
  const normalizedStrings = expandNormalizedStrings(strings, normalize);
  const patternStrings = applyReplaceSpaces(normalizedStrings, replaceSpacesWith2);
  const testStrings = normalizedStrings;
  const pattern = buildPattern(patternStrings, replaceSpacesWith2);
  const failures = [];
  const fullMatchRegexp = new RegExp(`^${pattern}$`);
  for (let i = 0; i < normalizedStrings.length; i++) {
    if (!fullMatchRegexp.test(testStrings[i])) {
      failures.push(normalizedStrings[i]);
    }
  }
  if (failures.length === 0) {
    return pattern;
  }
  if (process.env.GREX_DEBUG) {
    console.log(`Level ${level}: ${failures.length} failures out of ${normalizedStrings.length} strings`);
  }
  const failurePattern = buildRecursive(failures, level + 1, normalize, replaceSpacesWith2);
  const combinedSource = `${failurePattern}|${pattern}`;
  const finalTestStrings = normalizedStrings;
  const finalFullMatchRegexp = new RegExp(`^${combinedSource}$`);
  const finalFailures = [];
  for (let i = 0; i < normalizedStrings.length; i++) {
    if (!finalFullMatchRegexp.test(finalTestStrings[i])) {
      finalFailures.push(normalizedStrings[i]);
    }
  }
  if (finalFailures.length > 0) {
    throw new Error(`Final validation failed for ${finalFailures.length} strings: ${finalFailures.slice(0, 5).join(", ")}${finalFailures.length > 5 ? "..." : ""}`);
  }
  return combinedSource;
}
function buildPattern(strings, replaceSpacesWith2) {
  if (strings.length === 0) {
    throw new Error("Cannot build pattern from empty string array");
  }
  const pattern = RegExpBuilder.from(strings).withMinimumSubstringLength(3).withoutAnchors().build();
  return normalizePattern(pattern, replaceSpacesWith2);
}
function normalizeVariableItems(variable) {
  return variable.map((item) => {
    if (typeof item === "string") {
      return { text: item };
    }
    return item;
  });
}
function applyTrailingDotsMode(items, mode) {
  if (mode !== "optional") return items;
  return items.map((item) => {
    if (!item.text || item.regexp) return item;
    let text = item.text;
    if (text.endsWith(".") && text.length > 1) {
      text = text.slice(0, -1);
    }
    const suffix = "\\.?\\s*";
    const regexp_after = item.regexp_after ? `${suffix}${item.regexp_after}` : suffix;
    return { ...item, text, regexp_after };
  });
}
function groupAlternatives(items, normalize, spaces) {
  const parts = [];
  let suffix = "";
  let literals = [];
  const flush = () => {
    if (!literals.length) return;
    const group = literals.length === 1 ? literals[0] : `(?:${literals.join("|")})`;
    parts.push(group + suffix);
    literals = [];
  };
  for (const item of items) {
    const after = item.regexp_after ?? "";
    if (item.regexp || after !== suffix) flush();
    if (item.regexp) {
      parts.push(item.regexp + after);
      continue;
    }
    suffix = after;
    const mode = item.normalize === "none" ? "none" : normalize;
    const texts = expandNormalizedStrings([item.text ?? ""], mode);
    for (const text of applyReplaceSpaces(texts, spaces)) {
      if (after.includes("\\p{")) literals.push(escapeRegex(text));
      else parts.push(escapeRegex(text) + after);
    }
  }
  flush();
  return parts;
}
function buildVariablePattern(variable, normalize = "combining_characters", replaceSpacesWith2 = null, trailingDotsMode2 = "as_is") {
  if (!variable || variable.length === 0) return "";
  const complexItems = applyTrailingDotsMode(normalizeVariableItems(variable), trailingDotsMode2);
  const regexpItems = complexItems.filter((item) => item.regexp).map((item) => {
    const content = item.regexp;
    return item.regexp_after ? `${content}${item.regexp_after}` : content;
  });
  const textItemsWithRegexpAfter = groupAlternatives(complexItems.filter((item) => item.text && !item.regexp && item.regexp_after), normalize, replaceSpacesWith2);
  let pattern;
  const allParts = [];
  const textOnlyItems = complexItems.filter((item) => item.text && !item.regexp && !item.regexp_after);
  if (textOnlyItems.length > 0) {
    const textValues = textOnlyItems.flatMap((item) => {
      const mode = item.normalize === "none" ? "none" : normalize;
      return applyReplaceSpaces(expandNormalizedStrings([item.text], mode), replaceSpacesWith2);
    });
    const textPattern = RegExpBuilder.from(textValues).withMinimumSubstringLength(3).withoutAnchors().build();
    allParts.push(unescapeHyphenOutsideCharClass(textPattern));
  }
  allParts.push(...textItemsWithRegexpAfter);
  allParts.push(...regexpItems);
  if (allParts.length === 1) {
    pattern = allParts[0];
  } else if (allParts.length > 1) {
    pattern = `(?:${allParts.join("|")})`;
  } else {
    pattern = "";
  }
  return normalizePattern(pattern, replaceSpacesWith2);
}
function buildVariablePatternsForRegexp(variable, normalize = "combining_characters", replaceSpacesWith2 = null, trailingDotsMode2 = "as_is") {
  if (!variable || variable.length === 0) return "";
  const complexItems = applyTrailingDotsMode(normalizeVariableItems(variable), trailingDotsMode2);
  const firstRegexpAfter = complexItems[0].regexp_after;
  const allSameRegexpAfter = complexItems.every((item) => item.regexp_after === firstRegexpAfter);
  if (allSameRegexpAfter && firstRegexpAfter) {
    const textItems = complexItems.filter((item) => item.text && !item.regexp).map((item) => item.text);
    const regexpItems = complexItems.filter((item) => item.regexp).map((item) => item.regexp);
    let basePattern;
    if (textItems.length > 0 && regexpItems.length > 0) {
      const textValues = complexItems.filter((item) => item.text && !item.regexp).flatMap((item) => {
        const mode = item.normalize === "none" ? "none" : normalize;
        return applyReplaceSpaces(expandNormalizedStrings([item.text], mode), replaceSpacesWith2);
      });
      const textPattern = RegExpBuilder.from(textValues).withMinimumSubstringLength(1).withoutAnchors().build();
      basePattern = `(?:${unescapeHyphenOutsideCharClass(textPattern)}|${regexpItems.join("|")})`;
    } else if (textItems.length > 0) {
      const textValues = complexItems.filter((item) => item.text && !item.regexp).flatMap((item) => {
        const mode = item.normalize === "none" ? "none" : normalize;
        return applyReplaceSpaces(expandNormalizedStrings([item.text], mode), replaceSpacesWith2);
      });
      basePattern = unescapeHyphenOutsideCharClass(
        RegExpBuilder.from(textValues).withMinimumSubstringLength(1).withoutAnchors().build()
      );
    } else {
      basePattern = regexpItems.length === 1 ? regexpItems[0] : `(?:${regexpItems.join("|")})`;
    }
    return normalizePattern(`(?:${basePattern}${firstRegexpAfter})`, replaceSpacesWith2);
  }
  const parts = groupAlternatives(complexItems, normalize, replaceSpacesWith2);
  if (parts.length === 1) {
    return normalizePattern(parts[0], replaceSpacesWith2);
  }
  return normalizePattern(`(?:${parts.join("|")})`, replaceSpacesWith2);
}
function buildTranslationPattern(strings, normalize = "combining_characters", replaceSpacesWith2 = null) {
  if (!strings || strings.length === 0) return "";
  const values = applyReplaceSpaces(expandNormalizedStrings(strings, normalize), replaceSpacesWith2);
  const pattern = RegExpBuilder.from(values).withMinimumSubstringLength(1).withoutAnchors().build();
  return normalizePattern(pattern, replaceSpacesWith2);
}

// src/cross_tokens.ts
var tokenFields = [
  "and",
  "to",
  "chapter",
  "verse",
  "title",
  "ab",
  "ff",
  "next",
  "chapter_suffix",
  "verse_suffix",
  "psalm_suffix"
];
function tokenKey(text) {
  return text.normalize("NFC").toLowerCase().replace(/\s+/gu, "");
}
function crossTokens(sources, codes, books) {
  const owners = /* @__PURE__ */ new Map();
  const variables = {};
  const translations = [];
  const conflicts = /* @__PURE__ */ new Map();
  const label = ({ language, role }) => `${codes[language]}:${role}`;
  function record(text, kept, ignored) {
    if (kept.role === ignored.role) return;
    const row = { text: text.replace(/^\0/u, ""), kept: label(kept), ignored: label(ignored) };
    conflicts.set(JSON.stringify(row), row);
  }
  function accepts(text, language, role) {
    const key = text.startsWith("\0") ? text : tokenKey(text);
    const prior = owners.get(key);
    if (prior) {
      const paired = role.endsWith("_suffix") ? role.slice(0, -7) : role + "_suffix";
      if (prior.language === language || !prior.roles.has(role) && prior.roles.has(paired)) {
        prior.roles.add(role);
        return true;
      }
      if (!prior.roles.has(role)) record(text, prior, { language, role });
      return false;
    }
    const book = books.get(key);
    if (book && book.language < language) {
      record(text, { language: book.language, role: "book" }, { language, role });
      return false;
    }
    owners.set(key, { language, role, roles: /* @__PURE__ */ new Set([role]) });
    return true;
  }
  for (const [language, source] of sources.entries()) {
    const prefix = source.options.number_prefix;
    const beforeNumber = typeof prefix === "string" && prefix ? `(?=${prefix.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&")}[\\s*]*\\d)|` : "";
    for (const field of tokenFields) {
      const items = source.variables[field];
      if (!Array.isArray(items)) continue;
      const target = variables[field] ??= [];
      for (const raw of items) {
        const item = typeof raw === "object" ? raw : { text: String(raw) };
        if (item.regexp) {
          if (!accepts("\0" + item.regexp, language, field)) continue;
          let regexp = item.regexp;
          if (field === "psalm_suffix") {
            for (const title of variables.title ?? []) {
              if (!title.text || owners.get(tokenKey(title.text))?.language === language) continue;
              if (!new RegExp(`^(?:${regexp})$`, "u").test(" " + title.text)) continue;
              const literal = title.text.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");
              regexp = `(?![\\s*]+${literal}${title.regexp_after ?? ""})(?:${regexp})`;
            }
          }
          target.push({ ...item, regexp });
          continue;
        }
        if (!item.text) continue;
        const mode = item.normalize === "none" || source.options.normalize === "none" ? "none" : "combining_characters";
        for (const text of expandNormalizedStrings([item.text], mode)) {
          const literal = source.options.trailing_dots_in_variables === "optional" && text.length > 1 ? text.replace(/\.$/u, "") : text;
          if (!accepts(literal, language, field)) continue;
          const wordEnd = !field.endsWith("_suffix") && /\p{L}$/u.test(literal) ? `(?:${beforeNumber}(?![\\p{L}\\p{M}]))` : "";
          target.push({ ...item, text, normalize: "none", regexp_after: (item.regexp_after ?? "") + wordEnd });
        }
      }
    }
    for (const row of source.translations) {
      const parsed = parseRow(row);
      if (parsed && accepts(parsed.text, language, "translation")) translations.push(row);
    }
  }
  for (const [key, owner] of owners) {
    const book = books.get(key);
    if (!book || owner.language >= book.language) continue;
    for (const spelling of book.spellings) {
      if (/\s/u.test(spelling)) continue;
      record(spelling, owner, { language: book.language, role: "book" });
      book.spellings.delete(spelling);
    }
    if (book.spellings.size === 0) books.delete(key);
    else book.requireSpaces = true;
  }
  return { variables, translations, conflicts: [...conflicts.values()] };
}

// src/args.ts
import { createHash } from "node:crypto";
import { access } from "node:fs/promises";

// src/lang_code_utils.ts
var RESERVED_THREE_LETTER_BASENAMES = /* @__PURE__ */ new Set(["con", "prn", "aux", "nul"]);
function langCodeToFileBase(langCode) {
  if (langCode.length !== 3) return langCode;
  return RESERVED_THREE_LETTER_BASENAMES.has(langCode) ? `${langCode}_` : langCode;
}
function fileBaseToLangCode(fileBase) {
  if (!fileBase.endsWith("_")) return fileBase;
  const base = fileBase.slice(0, -1);
  if (base.length !== 3) return fileBase;
  return RESERVED_THREE_LETTER_BASENAMES.has(base.toLowerCase()) ? base : fileBase;
}

// src/args.ts
var maxGeneratedNameLength = 30;
async function getLanguageArgs(langDir2, args = process.argv.slice(2)) {
  const inputs = [];
  let cross = false;
  let bookPrefixes;
  let outputLang2 = "";
  let conflicts;
  let core;
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "--cross") {
      cross = true;
    } else if (arg === "--book-prefixes" || arg === "--no-book-prefixes") {
      if (bookPrefixes !== void 0) throw new Error("Specify only one book prefix option.");
      bookPrefixes = arg === "--book-prefixes";
    } else if (arg === "--out" || arg === "-o" || arg === "--core" || arg === "--merge-mode" || arg === "--conflicts") {
      const value = args[++i];
      if (!value || value.startsWith("-")) throw new Error(`Missing value for ${arg}`);
      if (arg === "--core") {
        core = value;
      } else if (arg === "--out" || arg === "-o") {
        outputLang2 = value;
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
      inputs.push(...arg.split(",").map((code) => code.trim()));
    }
  }
  if (!inputs.length) throw new Error("Supply one or more ISO 639-3 codes, e.g. node bin/build_lang.js eng spa");
  const profile2 = cross && inputs.length === 1 && (inputs[0] === "full" || inputs[0] === "ascii") ? inputs[0] : void 0;
  if (profile2) outputLang2 ||= profile2;
  const langs2 = profile2 ? combinedCodes : [...new Set(inputs)];
  const defaultConflicts = cross ? "first" : "all";
  cross ||= inputs.length > 1;
  if (cross && langs2.length < 2) throw new Error("Cross-language builds require two or more distinct languages.");
  for (const lang of langs2) {
    if (!/^[a-z]{3}$/.test(lang)) throw new Error(`Invalid ISO 639-3 code: ${lang}`);
    try {
      await access(`${langDir2}/${langCodeToFileBase(lang)}.yaml`);
    } catch {
      throw new Error(`No language data for ${lang}`);
    }
  }
  if (!outputLang2) {
    outputLang2 = langs2.join("_");
    if (outputLang2.length > maxGeneratedNameLength) {
      const digest = createHash("sha256").update(outputLang2).digest("hex").slice(0, 16);
      outputLang2 = `${langs2[0]}_${langs2.length}_${digest}`;
    }
  }
  if (!/^[a-zA-Z0-9_]+$/.test(outputLang2)) {
    throw new Error("Use only letters, digits and underscores in the output name.");
  }
  if (cross && outputLang2.length === 3) {
    throw new Error(`Cross-language output code must not be 3 characters: ${outputLang2}`);
  }
  if (outputLang2 !== langs2[0] && fileBaseToLangCode(outputLang2).length === 3) {
    throw new Error(`Output would overwrite a language module: ${outputLang2}`);
  }
  return { langs: langs2, ...profile2 && { profile: profile2 }, outputLang: outputLang2, cross, bookPrefixes: bookPrefixes ?? cross, conflicts: conflicts ?? defaultConflicts, core };
}

// src/yaml_files.ts
import { readFile as readFile2 } from "node:fs/promises";
import YAML2 from "yaml";

// src/overrides.ts
import { readFile } from "fs/promises";
import YAML from "yaml";
var ALLOWED_KEYS = /* @__PURE__ */ new Set(["remove_books", "books", "ordinals", "variables", "options", "tests"]);
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function osisKey(osis) {
  return typeof osis === "string" ? osis : JSON.stringify(osis);
}
function applyLanguageOverrides(data, overrides, source = "overrides") {
  if (overrides === null || overrides === void 0) return;
  if (!isRecord(overrides)) {
    throw new Error(`${source}: expected a mapping at the top level`);
  }
  for (const key of Object.keys(overrides)) {
    if (!ALLOWED_KEYS.has(key)) {
      throw new Error(`${source}: unknown key "${key}" (allowed: ${[...ALLOWED_KEYS].join(", ")})`);
    }
  }
  for (const key of ["remove_books", "books", "ordinals", "tests"]) {
    if (overrides[key] !== void 0 && !Array.isArray(overrides[key])) {
      throw new Error(`${source}: "${key}" must be a list`);
    }
  }
  for (const key of ["variables", "options"]) {
    if (overrides[key] !== void 0 && !isRecord(overrides[key])) {
      throw new Error(`${source}: "${key}" must be a mapping`);
    }
  }
  if (Array.isArray(overrides.remove_books)) {
    const remove = new Set(overrides.remove_books.map(osisKey));
    const books = Array.isArray(data.books) ? data.books : [];
    const found = /* @__PURE__ */ new Set();
    data.books = books.filter((book) => {
      if (!isRecord(book)) return true;
      const key = osisKey(book.osis);
      if (!remove.has(key)) return true;
      found.add(key);
      return false;
    });
    for (const key of remove) {
      if (!found.has(key)) {
        throw new Error(`${source}: remove_books lists "${key}", which has no entry to remove`);
      }
    }
  }
  if (Array.isArray(overrides.books)) {
    data.books = [...Array.isArray(data.books) ? data.books : [], ...overrides.books];
  }
  if (Array.isArray(overrides.ordinals)) {
    data.ordinals = overrides.ordinals;
  }
  if (Array.isArray(overrides.tests)) {
    data.tests = [...Array.isArray(data.tests) ? data.tests : [], ...overrides.tests];
  }
  if (isRecord(overrides.variables)) {
    data.variables = { ...isRecord(data.variables) ? data.variables : {}, ...overrides.variables };
  }
  if (isRecord(overrides.options)) {
    data.options = { ...isRecord(data.options) ? data.options : {}, ...overrides.options };
  }
}
async function applyLanguageOverridesFile(data, langDir2, fileBase) {
  const overridesPath = `${langDir2}/overrides/${fileBase}.yaml`;
  let content;
  try {
    content = await readFile(overridesPath, "utf8");
  } catch {
    return;
  }
  applyLanguageOverrides(data, YAML.parse(content), overridesPath);
}

// src/yaml_files.ts
function mergeLists(base, incoming, keys = Object.keys(incoming)) {
  for (const key of keys) {
    const values = incoming[key];
    if (!Array.isArray(values)) continue;
    const current = Array.isArray(base[key]) ? base[key] : [];
    const seen = new Set(current.map((value) => JSON.stringify(value)));
    for (const value of values) {
      const id = JSON.stringify(value);
      if (!seen.has(id)) current.push(value);
      seen.add(id);
    }
    base[key] = current;
  }
}
async function readLanguage(lang, dir, defaults, published) {
  const file = langCodeToFileBase(lang);
  const data = YAML2.parse(await readFile2(`${dir}/${file}.yaml`, "utf8")) ?? {};
  await applyLanguageOverridesFile(data, dir, file);
  const translations = [...data.translations ?? []];
  if (!published) {
    try {
      const generated = YAML2.parse(await readFile2(`${dir}/gen/${file}-translations.yaml`, "utf8"));
      translations.push(...generated?.translations ?? []);
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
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
async function getYamlData(langs2, dir, published = false) {
  const defaults = YAML2.parse(await readFile2(`${dir}/_defaults.yaml`, "utf8"));
  const sources = [];
  for (const lang of langs2) sources.push(await readLanguage(lang, dir, defaults, published));
  const { variables, options } = structuredClone(sources[0]);
  for (const source of sources.slice(1)) {
    mergeLists(variables, source.variables, ["first", "second", "third"]);
    mergeLists(options, source.options, ["expand_characters", "alternate_straight_apostrophe_characters"]);
    for (const key of ["number_prefix", "extra_chapter_verse_separators"]) {
      options[key] = [...new Set(String(options[key] ?? "") + String(source.options[key] ?? ""))].join("");
    }
  }
  if (sources.length > 1) {
    const before = sources.map((source) => source.options.before_passage_allowed_characters.regexp);
    options.before_passage_allowed_characters = { regexp: `(?:${[...new Set(before)].join("|")})` };
  }
  return { sources, variables, options, translations: sources.flatMap((source) => source.translations) };
}

// src/books.ts
function isRecord2(value) {
  return Boolean(value) && typeof value === "object";
}
function normalizeBookTextItem(item) {
  if (typeof item === "string" || typeof item === "number") {
    return { text: String(item) };
  }
  if (isRecord2(item) && "text" in item) {
    const text = String(item.text);
    const keys = Object.keys(item);
    const extraKeys = keys.filter((k) => k !== "text" && k !== "normalize");
    if (extraKeys.length > 0) {
      throw new Error(`Unsupported book text item: ${JSON.stringify(item)}`);
    }
    const normalize = item.normalize;
    if (normalize == null) {
      return { text };
    }
    if (normalize !== "none") {
      throw new Error(`Unsupported book text item: ${JSON.stringify(item)}`);
    }
    return { text, normalize: "none" };
  }
  throw new Error(`Invalid book text item: ${JSON.stringify(item)}`);
}
function normalizeBookTexts(raw) {
  if (!Array.isArray(raw)) {
    throw new Error(`Invalid book texts: ${JSON.stringify(raw)}`);
  }
  return raw.map((item) => normalizeBookTextItem(item));
}
function textSpecKey(spec) {
  return `${spec.text}\0${spec.normalize ?? ""}`;
}
function addTextSpec(map, spec) {
  const key = textSpecKey(spec);
  if (!map.has(key)) map.set(key, spec);
}
function normalizeBookEntry(raw) {
  if (!isRecord2(raw)) return null;
  const rawTexts = raw.texts ?? raw.names;
  if (rawTexts == null) {
    throw new Error("Book entry missing texts");
  }
  const texts = normalizeBookTexts(rawTexts);
  const osis = raw.osis;
  if (!Array.isArray(osis) && typeof osis !== "string") {
    throw new Error(`Invalid book osis: ${JSON.stringify(osis)}`);
  }
  return {
    osis,
    texts,
    combine: raw.combine === false ? false : true
  };
}
function parserBookCode(osis) {
  return osis === "EsthGr" ? "GkEsth" : osis;
}
function expandBookNames(book, sourceId, trailingDotsMode2) {
  const expandedBooks = [];
  const combine = book.combine !== false;
  const texts = book.texts;
  if (typeof book.osis === "string") {
    expandedBooks.push({
      osis: parserBookCode(book.osis),
      texts,
      combine,
      groupKey: "",
      sourceId,
      hasBefore: false
    });
  } else if (Array.isArray(book.osis)) {
    if (book.osis.length > 0 && typeof book.osis[0] === "string") {
      expandedBooks.push({
        osis: book.osis.map(parserBookCode),
        texts,
        combine,
        groupKey: "",
        sourceId,
        hasBefore: false
      });
    } else {
      const osisObjects = book.osis;
      const groupMap = /* @__PURE__ */ new Map();
      const orderedGroups = [];
      const withAffix = osisObjects.filter((osisObj) => osisObj.before || osisObj.after);
      const withoutAffix = osisObjects.filter((osisObj) => !osisObj.before && !osisObj.after);
      for (const osisObj of [...withAffix, ...withoutAffix]) {
        let finalNames = [];
        const hasBefore = Boolean(osisObj.before);
        if (osisObj.before) {
          const joinStr = typeof osisObj.join === "string" ? osisObj.join : " ";
          const beforeValues = expandTrailingDotVariants(
            Array.isArray(osisObj.before) ? osisObj.before : [osisObj.before],
            trailingDotsMode2
          );
          for (const beforeValue of beforeValues) {
            for (const spec of texts) {
              finalNames.push({ text: `${beforeValue}${joinStr}${spec.text}`, normalize: spec.normalize });
            }
          }
        } else if (osisObj.after) {
          const joinStr = typeof osisObj.join === "string" ? osisObj.join : " ";
          const afterValues = expandTrailingDotVariants(
            Array.isArray(osisObj.after) ? osisObj.after : [osisObj.after],
            trailingDotsMode2
          );
          for (const afterValue of afterValues) {
            for (const spec of texts) {
              finalNames.push({ text: `${spec.text}${joinStr}${afterValue}`, normalize: spec.normalize });
            }
          }
        } else {
          finalNames = texts.map((spec) => ({ ...spec }));
        }
        const key = `${osisObj.before ?? ""}|${osisObj.after ?? ""}|${osisObj.join ?? ""}`;
        const existing = groupMap.get(key);
        if (!existing) {
          const entry = { osis: [parserBookCode(osisObj.osis)], texts: /* @__PURE__ */ new Map(), groupKey: key, hasBefore };
          for (const spec of finalNames) addTextSpec(entry.texts, spec);
          groupMap.set(key, entry);
          orderedGroups.push(entry);
        } else {
          if (!existing.osis.includes(parserBookCode(osisObj.osis))) {
            existing.osis.push(parserBookCode(osisObj.osis));
          }
          for (const spec of finalNames) addTextSpec(existing.texts, spec);
        }
      }
      for (const group of orderedGroups) {
        expandedBooks.push({
          osis: group.osis.length === 1 ? group.osis[0] : group.osis,
          texts: [...group.texts.values()],
          combine,
          groupKey: group.groupKey,
          sourceId,
          hasBefore: group.hasBefore
        });
      }
    }
  }
  return expandedBooks;
}
function mergeBooks(yamlData2) {
  const expandedBooks = [];
  const trailingDotsMode2 = yamlData2.options?.trailing_dots_in_variables ?? "as_is";
  let sourceId = 0;
  for (const bookEntryRaw of yamlData2.books) {
    if (isRecord2(bookEntryRaw) && bookEntryRaw.start_language) {
      continue;
    }
    const book = normalizeBookEntry(bookEntryRaw);
    if (!book) continue;
    const expanded = expandBookNames(book, sourceId, trailingDotsMode2);
    expandedBooks.push(...expanded);
    sourceId += 1;
  }
  const processedBooks2 = [];
  const groupIndex = /* @__PURE__ */ new Map();
  for (const expandedBook of expandedBooks) {
    const osisList = Array.isArray(expandedBook.osis) ? expandedBook.osis : [expandedBook.osis];
    const groupKey = `${expandedBook.sourceId}|${expandedBook.groupKey}|${osisList.join("|")}`;
    const existingIndex = groupIndex.get(groupKey);
    if (existingIndex == null) {
      groupIndex.set(groupKey, processedBooks2.length);
      processedBooks2.push({
        osis: expandedBook.osis,
        texts: [...expandedBook.texts],
        groupKey: expandedBook.groupKey,
        sourceId: expandedBook.sourceId,
        hasBefore: expandedBook.hasBefore
      });
    } else {
      const entry = processedBooks2[existingIndex];
      const existing = new Map(entry.texts.map((spec) => [textSpecKey(spec), spec]));
      for (const spec of expandedBook.texts) {
        addTextSpec(existing, spec);
      }
      entry.texts = [...existing.values()];
      entry.hasBefore = entry.hasBefore || expandedBook.hasBefore;
    }
  }
  return processedBooks2;
}
function expandTrailingDotVariants(values, mode) {
  if (mode !== "optional") return values;
  const out = /* @__PURE__ */ new Set();
  for (const value of values) {
    out.add(value);
    if (value.endsWith(".") || value.length === 0) continue;
    out.add(`${value}.`);
  }
  return [...out];
}
function combineAmbiguousNames(books) {
  const toOsisList = (book) => Array.isArray(book.osis) ? book.osis : [book.osis];
  const nameKey = (spec) => spec.text.normalize("NFC").toLowerCase();
  const owners = /* @__PURE__ */ new Map();
  for (const [index, book] of books.entries()) {
    for (const spec of book.texts) {
      const key = nameKey(spec);
      const row = owners.get(key);
      if (row) row.add(index);
      else owners.set(key, /* @__PURE__ */ new Set([index]));
    }
  }
  const combined = /* @__PURE__ */ new Map();
  const removed = /* @__PURE__ */ new Map();
  let nextSourceId = books.reduce((max, book) => Math.max(max, book.sourceId), -1) + 1;
  for (const [key, indexSet] of owners) {
    const indexes = [...indexSet].sort((a, b) => a - b);
    const osisList = [];
    for (const index of indexes) {
      for (const osis of toOsisList(books[index])) {
        if (!osisList.includes(osis)) osisList.push(osis);
      }
    }
    if (indexes.every((index) => toOsisList(books[index]).join("|") === osisList.join("|"))) continue;
    for (const index of indexes) {
      const row = removed.get(index);
      if (row) row.add(key);
      else removed.set(index, /* @__PURE__ */ new Set([key]));
    }
    const specs = [];
    for (const index of indexes) {
      for (const candidate of books[index].texts) {
        if (nameKey(candidate) === key && !specs.some((spec) => spec.text === candidate.text)) specs.push(candidate);
      }
    }
    const bucketKey = osisList.join("|");
    const bucket = combined.get(bucketKey);
    if (bucket) {
      bucket.texts.push(...specs);
    } else {
      combined.set(bucketKey, {
        osis: osisList,
        texts: specs,
        groupKey: "",
        sourceId: nextSourceId,
        hasBefore: indexes.some((index) => books[index].hasBefore)
      });
      nextSourceId += 1;
    }
  }
  if (combined.size === 0) return books;
  const out = [];
  for (const [index, book] of books.entries()) {
    const drop = removed.get(index);
    if (!drop) {
      out.push(book);
      continue;
    }
    const texts = book.texts.filter((spec) => !drop.has(nameKey(spec)));
    if (texts.length > 0) out.push({ ...book, texts });
  }
  return [...out, ...combined.values()];
}

// src/book_regexps.ts
var BookPrefixIndex = class _BookPrefixIndex {
  static width = 4;
  lookup = /* @__PURE__ */ Object.create(null);
  groups = /* @__PURE__ */ new Map();
  add(spellings) {
    const prefixes = [...new Set(spellings.map(
      (name) => name.replace(/\s+/gu, "").toLowerCase().toUpperCase().slice(0, _BookPrefixIndex.width)
    ))].sort();
    const key = JSON.stringify(prefixes);
    const existing = this.groups.get(key);
    if (existing !== void 0) return existing;
    const group = this.groups.size + 1;
    this.groups.set(key, group);
    for (const prefix of prefixes) {
      const prior = this.lookup[prefix];
      if (prior === void 0) this.lookup[prefix] = group;
      else if (typeof prior === "number") this.lookup[prefix] = [prior, group];
      else prior.push(group);
    }
    return group;
  }
};
var testamentMap = makeValidOsises();
function normalizeExpandCharacters(options) {
  const out = {};
  if (!options) return out;
  const entries = Array.isArray(options.expand_characters) ? options.expand_characters : [];
  for (const entry of entries) {
    if (!entry || typeof entry !== "object") continue;
    const key = String(entry.character ?? "");
    const values = Array.isArray(entry.expand) ? entry.expand.map((v) => String(v)) : [];
    if (!key || values.length === 0) continue;
    const set = new Set(values);
    set.add(key);
    out[key] = Array.from(set);
  }
  const alternateApostrophes = Array.isArray(options.alternate_straight_apostrophe_characters) ? options.alternate_straight_apostrophe_characters.map((v) => String(v)) : [];
  if (alternateApostrophes.length > 0) {
    const set = new Set(out["'"] ?? ["'"]);
    for (const alt of alternateApostrophes) set.add(alt);
    out["'"] = Array.from(set);
  }
  return out;
}
function buildBookRegexps(processedBooks2, options = {}, normalize = "combining_characters", replaceSpacesWith2 = null, strictLiterals = false, prefixIndex2) {
  const bookRegexps2 = [];
  const expandCharacters2 = strictLiterals ? {} : normalizeExpandCharacters(options);
  const indexNames = !replaceSpacesWith2 || replaceSpacesWith2.regexp === "\\s" && ["\\s*", "\\s+"].includes(replaceSpacesWith2.replacement);
  const orderedBooks = reorderNumberedBooks(processedBooks2);
  const markSensitiveNames = strictLiterals || normalize === "none" ? /* @__PURE__ */ new Set() : findMarkSensitiveNames(orderedBooks);
  const builtNames = [];
  const allNamesByOsis = /* @__PURE__ */ new Map();
  const numberedSuffixes = /* @__PURE__ */ new Set();
  for (const book of orderedBooks) {
    const osisKey2 = Array.isArray(book.osis) ? book.osis.join(",") : book.osis;
    for (const spec of book.texts) {
      const key = spec.text.normalize("NFC").toLowerCase();
      if (!allNamesByOsis.has(key)) allNamesByOsis.set(key, osisKey2);
      if (strictLiterals && /^\d/.test(osisKey2)) {
        for (const match of key.matchAll(/\s+/gu)) numberedSuffixes.add(key.slice(match.index + match[0].length));
      }
    }
  }
  const extraCvSeparators = typeof options.extra_chapter_verse_separators === "string" ? options.extra_chapter_verse_separators.replace(/[\\\]\[^-]/g, "\\$&") : "";
  const notChapterVerse = `(?![\\s*]*[:.${extraCvSeparators}][\\s*]*\\d)`;
  const isChapterLikeName = (text) => {
    const match = /^(.*[^\s\d.])[\s.]*\d+$/u.exec(text);
    if (!match) return false;
    const stem = match[1].normalize("NFC").toLowerCase();
    return allNamesByOsis.has(stem) || numberedSuffixes.has(stem);
  };
  const strictSpaces = replaceSpacesWith2 ? {
    regexp: replaceSpacesWith2.regexp,
    replacement: replaceSpacesWith2.replacement.replace("\\s*", "\\s+")
  } : null;
  const expand = (names) => {
    if (Object.keys(expandCharacters2).length === 0) return names;
    return expandCharacterVariants(names, expandCharacters2);
  };
  const buildNamesPattern = (specs, requireSpaces = false) => {
    const normalNames = [];
    const noNormalizeNames = [];
    const markSensitive = [];
    for (const spec of specs) {
      if (spec.normalize === "none") {
        noNormalizeNames.push(spec.text);
      } else if (markSensitiveNames.has(spec.text)) {
        markSensitive.push(spec.text);
      } else {
        normalNames.push(spec.text);
      }
    }
    const expandedNormal = expand(normalNames);
    const expandedNoNormalize = expand(noNormalizeNames);
    const expandedMarkSensitive = expand(markSensitive);
    const names = [...expandedNormal, ...expandedNoNormalize, ...expandedMarkSensitive];
    if (names.length === 0) return { names, pattern: "" };
    let pattern = "";
    if (strictLiterals) {
      pattern = buildCrossPattern(names, requireSpaces ? strictSpaces : replaceSpacesWith2);
    } else {
      const parts = [];
      if (expandedNoNormalize.length > 0) {
        parts.push(buildBookPattern(expandedNoNormalize, options, "none", strictSpaces));
      }
      if (expandedNormal.length > 0) {
        parts.push(buildBookPattern(expandedNormal, options, normalize, replaceSpacesWith2));
      }
      if (expandedMarkSensitive.length > 0) {
        parts.push(buildBookPattern(expandedMarkSensitive, options, "none", replaceSpacesWith2));
      }
      if (parts.length === 1) {
        pattern = parts[0];
      } else {
        pattern = `(?:${parts.join("|")})`;
      }
      const shadowed = findShadowedNames(names, pattern, options.after_book_allowed_characters?.regexp);
      if (shadowed.length > 0 && shadowed.length < names.length) {
        const literal = buildLiteralAlternation(shadowed, replaceSpacesWith2);
        pattern = `(?:${literal}|${pattern})`;
      }
    }
    return { names, pattern };
  };
  for (const book of orderedBooks) {
    const chapterLikeSpecs = book.texts.filter((spec) => isChapterLikeName(spec.text));
    const regular = buildNamesPattern(chapterLikeSpecs.length > 0 ? book.texts.filter((spec) => !chapterLikeSpecs.includes(spec)) : book.texts, book.requireSpaces);
    const chapterLike = buildNamesPattern(chapterLikeSpecs, book.requireSpaces);
    const namesArray = [...chapterLike.names, ...regular.names];
    if (namesArray.length === 0) {
      const osisDisplay = Array.isArray(book.osis) ? book.osis.join(", ") : book.osis;
      console.warn(`Skipping book ${osisDisplay}: no texts found`);
      continue;
    }
    let patternString = regular.pattern;
    if (chapterLike.pattern) {
      const guarded = `${chapterLike.pattern}${notChapterVerse}`;
      patternString = regular.pattern ? `(?:${guarded}|${regular.pattern})` : `(?:${guarded})`;
    }
    const osisArray = Array.isArray(book.osis) ? book.osis : [book.osis];
    const testaments = /* @__PURE__ */ new Set();
    const testamentBooks = {};
    for (const osis of osisArray) {
      const testament = osis === "Ps" && osisArray.length > 1 ? "oa" : testamentMap[osis] || "o";
      for (const letter of testament) testaments.add(letter);
      testamentBooks[osis] = testament;
    }
    const testamentString = Array.from(testaments).sort().join("");
    const boundaries = book.boundaries ? { ...options, ...book.boundaries } : options;
    const beforeChars = boundaries.before_book_allowed_characters.regexp;
    const afterChars = options.after_book_allowed_characters.regexp;
    const beforeEveryBook = boundaries.before_every_book.regexp;
    const afterEveryBook = boundaries.after_every_book.regexp;
    const isNumberedOsis = osisArray.some((osis) => /^\d/.test(osis));
    const hasNumberLedName = namesArray.some((name) => /^\p{N}/u.test(name));
    const preBookPattern = buildPreBookPattern(beforeChars, isNumberedOsis || hasNumberLedName);
    const regexPattern = `${preBookPattern}(${beforeEveryBook}${patternString}${afterEveryBook})(?:(?=${afterChars})|$)`;
    const regexp = new RegExp(regexPattern, "giu");
    const regexpObject = {
      osis: osisArray,
      testament: testamentString,
      regexp
    };
    if (testaments.size > 1) {
      regexpObject.testament_books = testamentBooks;
    }
    if (prefixIndex2 && indexNames) {
      const spellings = strictLiterals ? namesArray : expandNormalizedStrings(namesArray, normalize);
      regexpObject.prefix_group = prefixIndex2.add(spellings);
    }
    bookRegexps2.push(regexpObject);
    builtNames.push(namesArray);
  }
  return strictLiterals ? bookRegexps2 : repairBookOrder(bookRegexps2, builtNames);
}
function findMarkSensitiveNames(books) {
  const stripMarks = (text) => text.normalize("NFD").replace(/\p{M}+/gu, "").toLowerCase();
  const byStripped = /* @__PURE__ */ new Map();
  for (const book of books) {
    const osisKey2 = Array.isArray(book.osis) ? book.osis.join(",") : book.osis;
    for (const spec of book.texts) {
      const stripped = stripMarks(spec.text);
      const existing = byStripped.get(stripped);
      if (existing) {
        existing.push({ osisKey: osisKey2, text: spec.text });
      } else {
        byStripped.set(stripped, [{ osisKey: osisKey2, text: spec.text }]);
      }
    }
  }
  const out = /* @__PURE__ */ new Set();
  for (const entries of byStripped.values()) {
    if (new Set(entries.map((entry) => entry.osisKey)).size < 2) continue;
    if (new Set(entries.map((entry) => entry.text.normalize("NFC").toLowerCase())).size < 2) continue;
    for (const entry of entries) out.add(entry.text);
  }
  return out;
}
function repairBookOrder(bookRegexps2, builtNames) {
  let order = bookRegexps2.map((book, index) => ({ book, names: builtNames[index], osisKey: book.osis.join(",") }));
  const matchLength = (entry, sample, nameLength) => {
    entry.book.regexp.lastIndex = 0;
    const match = entry.book.regexp.exec(sample);
    entry.book.regexp.lastIndex = 0;
    if (!match) return null;
    return match.index === 0 && match[0].length === nameLength ? "full" : "partial";
  };
  const findStolen = (entries) => {
    const stolen2 = [];
    for (const [index, entry] of entries.entries()) {
      for (const name of entry.names) {
        const sample = `${name} 1:1`;
        for (let i = 0; i < entries.length; i++) {
          const result = matchLength(entries[i], sample, name.length);
          if (result == null) continue;
          if (result === "full" && entries[i].osisKey === entry.osisKey) break;
          if (i < index) {
            stolen2.push({ rightful: index, thief: i });
          } else {
            const rightful = entries.findIndex((candidate, j) => j > i && candidate.osisKey === entry.osisKey && matchLength(candidate, sample, name.length) === "full");
            if (rightful > i) stolen2.push({ rightful, thief: i });
            else stolen2.push({ rightful: -1, thief: i });
          }
          break;
        }
      }
    }
    return stolen2;
  };
  const initial = order;
  let stolen = findStolen(order);
  const initialCount = stolen.length;
  const signature = (entries) => entries.map((entry) => initial.indexOf(entry)).join(",");
  const seen = /* @__PURE__ */ new Set([signature(order)]);
  let sidewaysInARow = 0;
  for (let pass = 0; stolen.length > 0 && pass < 200 && sidewaysInARow < 12; pass++) {
    let best = null;
    const pairs = /* @__PURE__ */ new Set();
    for (const { rightful, thief } of stolen) {
      if (rightful < 0 || rightful <= thief) continue;
      const pair = `${rightful}:${thief}`;
      if (pairs.has(pair)) continue;
      pairs.add(pair);
      const moveUp = order.slice();
      moveUp.splice(thief, 0, ...moveUp.splice(rightful, 1));
      const moveDown = order.slice();
      moveDown.splice(rightful, 0, ...moveDown.splice(thief, 1));
      for (const candidate of [moveUp, moveDown]) {
        const candidateSignature = signature(candidate);
        if (seen.has(candidateSignature)) continue;
        const candidateStolen = findStolen(candidate);
        if (candidateStolen.length > stolen.length) {
          seen.add(candidateSignature);
          continue;
        }
        if (!best || candidateStolen.length < best.stolen.length) {
          best = { order: candidate, stolen: candidateStolen };
        }
      }
    }
    if (!best) break;
    sidewaysInARow = best.stolen.length < stolen.length ? 0 : sidewaysInARow + 1;
    seen.add(signature(best.order));
    order = best.order;
    stolen = best.stolen;
  }
  if (stolen.length >= initialCount) return bookRegexps2;
  return order.map((entry) => entry.book);
}
function expandCharacterVariants(names, expandCharacters2) {
  const out = /* @__PURE__ */ new Set();
  const keys = Object.keys(expandCharacters2);
  for (const name of names) {
    if (keys.length === 0) {
      out.add(name);
      continue;
    }
    let variants = [""];
    for (const ch of name) {
      const alternates = expandCharacters2[ch];
      const next = [];
      if (alternates && alternates.length > 0) {
        for (const v of variants) {
          for (const alt of alternates) {
            next.push(v + alt);
          }
        }
      } else {
        for (const v of variants) next.push(v + ch);
      }
      variants = next;
    }
    for (const v of variants) out.add(v);
  }
  return [...out];
}
function buildCrossPattern(names, spaces) {
  if (names.length === 1) return escapeBookLiteral(names[0], spaces);
  const branches = /* @__PURE__ */ new Map();
  let optional = false;
  for (const name of names) {
    if (!name) {
      optional = true;
      continue;
    }
    const first = String.fromCodePoint(name.codePointAt(0));
    if (!branches.has(first)) branches.set(first, []);
    branches.get(first).push(name.slice(first.length));
  }
  const groups = /* @__PURE__ */ new Map();
  const patterns = [];
  for (const [first, rest] of branches) {
    const tail = buildCrossPattern(rest, spaces);
    if (!/^[\p{L}\p{N}]$/u.test(first)) {
      patterns.push(escapeBookLiteral(first, spaces) + tail);
      continue;
    }
    if (!groups.has(tail)) groups.set(tail, []);
    groups.get(tail).push(first);
  }
  for (const [tail, chars] of groups) {
    patterns.push((chars.length === 1 ? chars[0] : `[${chars.join("")}]`) + tail);
  }
  if (patterns.length === 1 && !optional) return patterns[0];
  return `(?:${patterns.join("|")})${optional ? "?" : ""}`;
}
function buildLiteralAlternation(names, replaceSpacesWith2) {
  const escaped = names.slice().sort((a, b) => b.length - a.length).map((name) => escapeBookLiteral(name, replaceSpacesWith2));
  return escaped.length === 1 ? escaped[0] : `(?:${escaped.join("|")})`;
}
function escapeBookLiteral(text, replaceSpacesWith2) {
  const escapeRegex2 = (value) => value.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");
  let out = "";
  for (const ch of text) {
    if (ch === " " && replaceSpacesWith2) {
      out += replaceSpacesWith2.replacement;
    } else {
      out += escapeRegex2(ch);
    }
  }
  return out;
}
function buildBookPattern(names, options, normalize, replaceSpacesWith2) {
  const patternString = buildRecursive(names, 1, normalize, replaceSpacesWith2);
  const bad = findShadowedNames(names, patternString, options.after_book_allowed_characters?.regexp);
  if (bad.length === 0 || bad.length === names.length) {
    return patternString;
  }
  const good = names.filter((name) => !bad.includes(name));
  return `(?:${buildLiteralAlternation(bad, replaceSpacesWith2)}|${buildBookPattern(good, options, normalize, replaceSpacesWith2)})`;
}
function findShadowedNames(names, patternString, afterCharsPattern) {
  if (!afterCharsPattern) return [];
  let afterChars = null;
  try {
    afterChars = new RegExp(afterCharsPattern, "u");
  } catch {
    return [];
  }
  const bad = /* @__PURE__ */ new Set();
  const candidates = [" ", "-", "–", "—", ".", ":", ";", "/", "؟"];
  const suffixes = candidates.filter((ch) => afterChars.test(ch));
  const testRegexp = new RegExp(`^(${patternString})(?:(?=${afterCharsPattern})|$)`, "iu");
  for (const name of names) {
    let matchedFull = false;
    const trySuffixes = suffixes.length > 0 ? suffixes : [" "];
    for (const suffix of trySuffixes) {
      const testStr = `${name}${suffix}`;
      const match = testRegexp.exec(testStr);
      if (match && match[1] === name) {
        matchedFull = true;
        break;
      }
    }
    if (!matchedFull) bad.add(name);
  }
  return [...bad];
}
function buildPreBookPattern(beforeChars, usePreNumberBook) {
  if (!usePreNumberBook) return `(?:^|(?<=${beforeChars}))`;
  const needsLookbehind = /\p\{L\}/.test(beforeChars);
  const expanded = expandNegatedCharClass(beforeChars, needsLookbehind);
  const lookbehind = needsLookbehind ? `(?<!\\d:(?=\\d))` : "";
  return `(?:^|(?<=${expanded})${lookbehind})`;
}
function expandNegatedCharClass(base, useUnicodeNumbers) {
  const match = base.match(/^\[\^([^\]]+)\]$/);
  if (!match) return base;
  const chars = match[1];
  if (useUnicodeNumbers && chars.includes("\\p{N}")) return base;
  if (!useUnicodeNumbers && chars.includes("0-9")) return base;
  const numberClass = useUnicodeNumbers ? "\\p{N}" : "0-9";
  return `[^${chars}${numberClass}]`;
}
function reorderNumberedBooks(books) {
  const entries = books.map((book, index) => {
    const osisArray = Array.isArray(book.osis) ? book.osis : [book.osis];
    const baseKeys = osisArray.map((osis) => osis.replace(/^\d+/, ""));
    const textValues = book.texts.map((spec) => spec.text);
    const textSet = new Set(textValues);
    const maxTextLength = textValues.reduce((max, text) => Math.max(max, text.length), 0);
    return {
      book,
      index,
      osisArray,
      baseKeys,
      hasNumberedOsis: osisArray.some((osis) => /^\d/.test(osis)),
      texts: textValues,
      textSet,
      sourceId: book.sourceId,
      maxTextLength
    };
  });
  entries.sort((a, b) => {
    if (a.sourceId !== b.sourceId) {
      return a.index - b.index;
    }
    if (a.sourceId === b.sourceId && a.book.hasBefore !== b.book.hasBefore) {
      return a.book.hasBefore ? -1 : 1;
    }
    const sharesText = a.textSet && b.textSet && a.texts.some((text) => b.textSet.has(text));
    if (sharesText && a.maxTextLength !== b.maxTextLength) {
      return b.maxTextLength - a.maxTextLength;
    }
    const sharesBaseKey = a.baseKeys.some((key) => b.baseKeys.includes(key));
    const sameOsisList = a.osisArray.join("|") === b.osisArray.join("|");
    if (sameOsisList && a.book.hasBefore !== b.book.hasBefore) {
      return a.book.hasBefore ? -1 : 1;
    }
    if (sharesBaseKey && a.book.hasBefore !== b.book.hasBefore) {
      return a.book.hasBefore ? -1 : 1;
    }
    if (sharesText && a.hasNumberedOsis !== b.hasNumberedOsis) {
      return a.hasNumberedOsis ? -1 : 1;
    }
    if (a.hasNumberedOsis !== b.hasNumberedOsis) {
      const aBefore = a.hasNumberedOsis && a.baseKeys.some((key) => b.osisArray.includes(key));
      const bBefore = b.hasNumberedOsis && b.baseKeys.some((key) => a.osisArray.includes(key));
      if (aBefore || bBefore) return aBefore ? -1 : 1;
    }
    return a.index - b.index;
  });
  return entries.map((entry) => entry.book);
}
function makeValidOsises() {
  const validOsises = [
    "Gen",
    "Exod",
    "Lev",
    "Num",
    "Deut",
    "Josh",
    "Judg",
    "Ruth",
    "1Sam",
    "2Sam",
    "1Kgs",
    "2Kgs",
    "1Chr",
    "2Chr",
    "Ezra",
    "Neh",
    "Esth",
    "Job",
    "Ps",
    "Prov",
    "Eccl",
    "Song",
    "Isa",
    "Jer",
    "Lam",
    "Ezek",
    "Dan",
    "Hos",
    "Joel",
    "Amos",
    "Obad",
    "Jonah",
    "Mic",
    "Nah",
    "Hab",
    "Zeph",
    "Hag",
    "Zech",
    "Mal",
    "Matt",
    "Mark",
    "Luke",
    "John",
    "Acts",
    "Rom",
    "1Cor",
    "2Cor",
    "Gal",
    "Eph",
    "Phil",
    "Col",
    "1Thess",
    "2Thess",
    "1Tim",
    "2Tim",
    "Titus",
    "Phlm",
    "Heb",
    "Jas",
    "1Pet",
    "2Pet",
    "1John",
    "2John",
    "3John",
    "Jude",
    "Rev",
    "Tob",
    "Jdt",
    "GkEsth",
    "Wis",
    "Sir",
    "Bar",
    "PrAzar",
    "Sus",
    "Bel",
    "SgThree",
    "EpJer",
    "1Macc",
    "2Macc",
    "3Macc",
    "4Macc",
    "1Esd",
    "2Esd",
    "PrMan",
    "AddEsth",
    "AddDan"
  ];
  const out = {};
  let type = "o";
  for (const osis of validOsises) {
    if (osis === "Matt") type = "n";
    if (osis === "Tob") type = "a";
    out[osis] = type;
  }
  return out;
}

// src/build_lang.ts
import { mkdir, readFile as readFile3, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import YAML3 from "yaml";
import { build } from "esbuild";
var __filename = fileURLToPath(import.meta.url);
var __dirname = dirname(__filename);
var langDir = resolve(__dirname, "../data");
var translationsDir = resolve(__dirname, "../translation_systems");
var namesDir = resolve(__dirname, "../book_names/all");
var langOutputDir = resolve(__dirname, "../lang");
var buildArgs = await getLanguageArgs(langDir);
var langs = buildArgs.langs;
var { profile } = buildArgs;
var yamlData = await getYamlData(langs, langDir, !!profile);
var grammarSources = profile === "ascii" ? yamlData.sources.slice(0, 1) : yamlData.sources;
var grammarData = profile === "ascii" ? structuredClone(yamlData.sources[0]) : yamlData;
function isRecord3(value) {
  return Boolean(value) && typeof value === "object";
}
var rawOptions = grammarData.options;
var numberPrefix = (typeof rawOptions.number_prefix === "string" ? rawOptions.number_prefix : "").replace(/[\\\]\[^-]/g, "\\$&");
var extraCvSeparatorsClass = (typeof rawOptions.extra_chapter_verse_separators === "string" ? rawOptions.extra_chapter_verse_separators : "").replace(/[\\\]\[^-]/g, "\\$&");
var afterBookExtras = extraCvSeparatorsClass + numberPrefix;
if (afterBookExtras) {
  const afterBook = rawOptions.after_book_allowed_characters;
  if (!isRecord3(afterBook) || typeof afterBook.regexp !== "string" || !/^\[(?!\^)/.test(afterBook.regexp)) {
    throw new Error("number_prefix and extra_chapter_verse_separators require after_book_allowed_characters to be a non-negated character class");
  }
  afterBook.regexp = `[${afterBookExtras}${afterBook.regexp.slice(1)}`;
}
var rawVariables = isRecord3(grammarData.variables) ? grammarData.variables : {};
var translationRows = Array.isArray(grammarData.translations) ? grammarData.translations : [];
var normalizeMode = rawOptions.normalize ?? "combining_characters";
var trailingDotsMode = rawOptions.trailing_dots_in_variables ?? "as_is";
var getVariable = (name) => {
  const value = rawVariables[name];
  return Array.isArray(value) ? value : [];
};
var getOptionRegexp = (name) => {
  const value = rawOptions[name];
  if (isRecord3(value) && typeof value.regexp === "string") return value.regexp;
  throw new Error(`Missing required option regexp: ${name}`);
};
var replaceSpacesWith = (() => {
  const value = rawOptions.replace_characters_with;
  if (!value) return null;
  if (Array.isArray(value)) {
    const first = value[0];
    const regexp = isRecord3(first) ? first.regexp : first;
    const replacement = value[1];
    if (typeof regexp === "string" && typeof replacement === "string") {
      return { regexp, replacement };
    }
    return null;
  }
  if (isRecord3(value)) {
    const regexp = value.regexp;
    const replacement = value.replacement;
    if (typeof regexp === "string" && typeof replacement === "string") {
      return { regexp, replacement };
    }
  }
  return null;
})();
function expandNegatedCharClass2(base, useUnicodeNumbers) {
  const match = base.match(/^\[\^([^\]]+)\]$/);
  if (!match) return base;
  const chars = match[1];
  if (useUnicodeNumbers && chars.includes("\\p{N}")) return base;
  if (!useUnicodeNumbers && chars.includes("0-9")) return base;
  const numberClass = useUnicodeNumbers ? "\\p{N}" : "0-9";
  return `[^${chars}${numberClass}]`;
}
function buildPreBook(beforeChars) {
  return new RegExp(`(?:^|(?<=${beforeChars}))`, "gu");
}
function buildPreNumberBook(beforeChars) {
  const needsLookbehind = /\p\{L\}/.test(beforeChars);
  const expanded = expandNegatedCharClass2(beforeChars, needsLookbehind);
  const lookbehind = needsLookbehind ? `(?<!\\d:(?=\\d))` : "";
  return new RegExp(`(?:^|(?<=${expanded})${lookbehind})`, "gu");
}
function unicodeAwareRegExp(source, flags = "") {
  const needsUnicode = /\\[pP]\{/.test(source) && !/[uv]/.test(flags);
  return new RegExp(source, needsUnicode ? `${flags}u` : flags);
}
function buildPostBook(afterChars) {
  return new RegExp(`(?:(?=${afterChars})|$)`, "gu");
}
function normalizeExpandCharacters2(options) {
  const out = {};
  if (!options) return out;
  const entries = Array.isArray(options.expand_characters) ? options.expand_characters : [];
  for (const entry of entries) {
    if (!entry || typeof entry !== "object") continue;
    const key = String(entry.character ?? "");
    const values = Array.isArray(entry.expand) ? entry.expand.map((v) => String(v)) : [];
    if (!key || values.length === 0) continue;
    const set = new Set(values);
    set.add(key);
    out[key] = Array.from(set);
  }
  const alternateApostrophes = Array.isArray(options.alternate_straight_apostrophe_characters) ? options.alternate_straight_apostrophe_characters.map((v) => String(v)) : [];
  if (alternateApostrophes.length > 0) {
    const set = new Set(out["'"] ?? ["'"]);
    for (const alt of alternateApostrophes) set.add(alt);
    out["'"] = Array.from(set);
  }
  return out;
}
var expandCharacters = normalizeExpandCharacters2(rawOptions);
function expandTextVariantsForYaml(text, allowOptionalSpaces, allowOptionalDots, expandCharacters2 = {}, maxVariants = 4096) {
  const dotChars = /* @__PURE__ */ new Set([".", "۔", "．"]);
  let variants = [""];
  for (const ch of text) {
    const next = [];
    const isSpace = ch === " ";
    const isDot = dotChars.has(ch);
    const alternates = expandCharacters2[ch];
    for (const v of variants) {
      next.push(v + ch);
      if (isSpace && allowOptionalSpaces) {
        next.push(v);
      }
      if (isDot && allowOptionalDots) {
        next.push(v);
      }
      if (alternates && alternates.length > 0) {
        for (const alt of alternates) {
          if (alt !== ch) {
            next.push(v + alt);
          }
        }
      }
      if (next.length > maxVariants) return [text];
    }
    variants = next;
  }
  return variants;
}
function normalizeVariableItems2(variable) {
  return variable.map((item) => {
    if (typeof item === "string") return { text: item };
    return item;
  });
}
function expandVariableCharacters(variable) {
  if (!variable || variable.length === 0) return variable;
  const items = normalizeVariableItems2(variable);
  const out = [];
  for (const item of items) {
    if (!item.text) {
      out.push(item);
      continue;
    }
    for (const text of expandTextVariantsForYaml(String(item.text), false, false, expandCharacters)) {
      out.push({ ...item, text });
    }
  }
  if (buildArgs.cross) out.sort((a, b) => (b.text?.length ?? 0) - (a.text?.length ?? 0));
  return out;
}
var defaultSystem = parseTranslationSystemsYaml(await readFile3(resolve(translationsDir, "default.yaml"), "utf8")).default;
var tokenConflicts = [];
function crossLanguageBooks() {
  const excludedNames = new Set(excludedSpellings.map(tokenKey));
  const names = /* @__PURE__ */ new Map();
  const boundaries = /* @__PURE__ */ new Map([["{}", {}]]);
  for (const [language, source] of yamlData.sources.entries()) {
    const expansions = normalizeExpandCharacters2(source.options);
    if (profile === "full" && langs[language] === "grc") (expansions["ʹ"] ??= []).push("ʹ");
    const books = mergeBooks(source);
    const sensitive = findMarkSensitiveNames(books);
    protectWordBoundaries(source.options.before_book_allowed_characters, books);
    const { before_book_allowed_characters, before_every_book, after_every_book } = source.options;
    const rules = { before_book_allowed_characters, before_every_book, after_every_book };
    const boundary = JSON.stringify(rules);
    boundaries.set(boundary, rules);
    const latinRules = { before_book_allowed_characters: { regexp: "[^\\p{L}\\p{M}]" }, before_every_book, after_every_book };
    const latinBoundary = JSON.stringify(latinRules);
    boundaries.set(latinBoundary, latinRules);
    for (const book of books) {
      const candidates = [book.osis].flat().filter((osis) => !profile || defaultSystem.chapters[osis]);
      if (!candidates.length) continue;
      for (const spec of book.texts) {
        const mode = sensitive.has(spec.text) || spec.normalize === "none" || source.options.normalize === "none" ? "none" : "combining_characters";
        const variants = expandTextVariantsForYaml(spec.text, false, false, expansions);
        for (const text of expandNormalizedStrings(variants, mode)) {
          const key = tokenKey(text);
          if (!key || profile && (!includeName(profile, text) || excludedNames.has(key) || Object.hasOwn(spacedNames, text.toLowerCase()))) continue;
          let name = names.get(key);
          if (!name) {
            name = { language, osis: /* @__PURE__ */ new Set(), spellings: /* @__PURE__ */ new Set(), boundaries: /* @__PURE__ */ new Set(), hasBefore: false };
            names.set(key, name);
          }
          name.spellings.add(text);
          if (profile === "ascii") {
            name.boundaries.add("{}");
          } else if (/^[\x00-\x7f]+$/u.test(text)) {
            name.boundaries.add(latinBoundary);
          } else {
            name.boundaries.add(profile && !/\p{Script=Han}/u.test(text) ? "{}" : boundary);
          }
          if (buildArgs.conflicts === "first" && name.language !== language) continue;
          for (const osis of candidates) name.osis.add(osis);
          name.hasBefore ||= book.hasBefore;
        }
      }
    }
  }
  if (profile) {
    for (const [text, osis] of Object.entries(spacedNames)) {
      names.set(text, { language: 0, osis: /* @__PURE__ */ new Set([osis]), spellings: /* @__PURE__ */ new Set([text]), boundaries: /* @__PURE__ */ new Set(["{}"]), hasBefore: false, requireSpaces: true });
    }
    for (const [osis, texts] of Object.entries(preferredNames)) {
      for (const text of texts) {
        if (!includeName(profile, text)) continue;
        const key = tokenKey(text);
        const spellings = names.get(key)?.spellings ?? /* @__PURE__ */ new Set();
        spellings.add(text);
        const rules = names.get(key)?.boundaries ?? /* @__PURE__ */ new Set(["{}"]);
        names.set(key, { language: 0, osis: /* @__PURE__ */ new Set([osis]), spellings, boundaries: rules, hasBefore: false });
      }
    }
  }
  const tokens = crossTokens(grammarSources, langs, names);
  tokenConflicts = tokens.conflicts;
  Object.assign(rawVariables, tokens.variables);
  translationRows = tokens.translations;
  const buckets = /* @__PURE__ */ new Map();
  const tiers = /* @__PURE__ */ new Map();
  const ranked = [...names].map(([key, name]) => ({ key: tokenKey(key), name }));
  for (const { key, name } of ranked.sort((a, b) => a.key.length - b.key.length)) {
    let tier = 0;
    for (let i = 0; i < key.length; i++) {
      for (let j = i + 1; j <= key.length; j++) {
        const shorter = tiers.get(key.slice(i, j));
        if (shorter != null) tier = Math.max(tier, shorter + 1);
      }
    }
    tiers.set(key, tier);
    const osis = [...name.osis];
    for (const boundary of name.boundaries) {
      const id = JSON.stringify([tier, osis, boundary, name.requireSpaces]);
      let bucket = buckets.get(id);
      if (!bucket) {
        bucket = { osis, texts: [], tier, requireSpaces: name.requireSpaces, boundaries: boundaries.get(boundary), groupKey: "", sourceId: buckets.size, hasBefore: false };
        buckets.set(id, bucket);
      }
      bucket.hasBefore ||= name.hasBefore;
      for (const text of name.spellings) bucket.texts.push({ text });
    }
  }
  return [...buckets.values()].sort((a, b) => b.tier - a.tier);
}
var processedBooks = buildArgs.cross ? crossLanguageBooks() : combineAmbiguousNames(mergeBooks(yamlData.sources[0]));
function protectWordBoundaries(option, books) {
  if (!isRecord3(option) || typeof option.regexp !== "string" || !/^\[\^[^\]]*\\p\{L\}[^\]]*\]$/.test(option.regexp)) return;
  let pattern = option.regexp;
  if (!pattern.includes("\\p{M}") && books.some((book) => book.texts.some((spec) => /\p{M}/u.test(spec.text.normalize("NFC"))))) {
    pattern = `${pattern.slice(0, -1)}\\p{M}]`;
  }
  if (!pattern.includes("\\u200c") && books.some((book) => book.texts.some((spec) => /[\u200c\u200d]/u.test(spec.text)))) {
    pattern = `${pattern.slice(0, -1)}\\u200c\\u200d]`;
  }
  option.regexp = pattern;
}
if (!buildArgs.cross || profile) protectWordBoundaries(rawOptions.before_book_allowed_characters, processedBooks);
var prefixIndex = buildArgs.bookPrefixes ? new BookPrefixIndex() : void 0;
var bookRegexps = buildBookRegexps(
  processedBooks,
  rawOptions,
  normalizeMode,
  replaceSpacesWith,
  buildArgs.cross,
  prefixIndex
);
var { texts: translationTexts, aliases: translationAliases } = parseTranslationRows(translationRows);
var translationPattern = buildTranslationPattern(translationTexts, normalizeMode, replaceSpacesWith);
var translationMatch = buildArgs.cross ? `(?<![\\p{L}\\p{M}])(?:${translationPattern})(?![\\p{L}\\p{M}\\p{N}_])` : `${translationPattern}\\b`;
var translationsRegexps = translationPattern ? [unicodeAwareRegExp(translationMatch, "gi")] : [];
async function loadTranslationSystems() {
  const systems = {};
  systems.default = defaultSystem;
  const neededSystems = /* @__PURE__ */ new Set();
  for (const row of translationRows) {
    if (!row) continue;
    if (typeof row === "string") {
      const parts = row.split(",");
      const system = (parts[2] || "").trim();
      if (system) neededSystems.add(system);
      continue;
    }
    if (typeof row === "object") {
      const system = row.system?.trim();
      if (system) neededSystems.add(system);
    }
  }
  const languageSystems = {};
  const languageSystemsDir = resolve(__dirname, "../translations");
  for (const lang of profile ? [] : [...langs].reverse()) {
    for (const path of [resolve(languageSystemsDir, "gen", `${lang}.js`), resolve(languageSystemsDir, `${lang}.js`)]) {
      try {
        Object.assign(languageSystems, parseTranslationSystemsLiteral(await readFile3(path, "utf8")));
      } catch {
      }
    }
  }
  for (const system of neededSystems) {
    if (system === "default" || system === "current") continue;
    if (system in languageSystems) continue;
    const systemPath = resolve(translationsDir, `${system}.yaml`);
    try {
      const systemSource = await readFile3(systemPath, "utf8");
      const systemObj = parseTranslationSystemsYaml(systemSource);
      if (!systemObj || typeof systemObj !== "object" || !(system in systemObj)) {
        throw new Error(`Missing translation system "${system}" in ${systemPath}`);
      }
      Object.assign(systems, systemObj);
    } catch (err) {
      if (err?.code === "ENOENT") {
        throw new Error(`Missing translation system file for "${system}" at ${systemPath}`);
      }
      throw err;
    }
  }
  Object.assign(systems, languageSystems);
  return systems;
}
var translationSystems = await loadTranslationSystems();
var translationsClass = {
  aliases: {
    ...translationAliases,
    current: { system: "current", osis: "" },
    default: { system: "default", osis: "" }
  },
  current_system: "default",
  systems: {
    current: {},
    ...translationSystems
  }
};
var disabledToken = "\\x1f\\x1f\\x1f";
var fallback = (token) => buildArgs.cross ? disabledToken : token;
var nextVariable = getVariable("next");
var nextPattern = nextVariable.length > 0 ? buildVariablePatternsForRegexp(
  expandVariableCharacters(nextVariable),
  normalizeMode,
  replaceSpacesWith,
  trailingDotsMode
) : "";
function counterPattern(key) {
  const names = getVariable(key);
  if (!names.length) return "";
  return buildVariablePatternsForRegexp(expandVariableCharacters(names), normalizeMode, replaceSpacesWith, "as_is");
}
var chapterSuffix = counterPattern("chapter_suffix");
var psalmSuffix = counterPattern("psalm_suffix");
var verseSuffix = counterPattern("verse_suffix");
var counterSuffix = [chapterSuffix, psalmSuffix, verseSuffix].filter(Boolean).join("|");
var grammarSpaces = { regexp: " ", replacement: "\\s+" };
var abPatternRaw = decodeAsciiHex(
  buildVariablePatternsForRegexp(
    expandVariableCharacters(stripRegexpAfter(getVariable("ab"))),
    normalizeMode,
    grammarSpaces,
    "as_is"
  ) || fallback("[a-e]")
);
var markedPart = verseSuffix ? `(?:${abPatternRaw})[\\s*]*(?:${verseSuffix})` : "";
function buildMatchEndSplitPattern() {
  const matchEndMode = "as_is";
  const title = buildVariablePattern(
    expandVariableCharacters(getVariable("title")),
    normalizeMode,
    replaceSpacesWith,
    matchEndMode
  );
  const ff = buildVariablePatternsForRegexp(
    expandVariableCharacters(getVariable("ff")),
    normalizeMode,
    replaceSpacesWith,
    matchEndMode
  );
  const ab = buildVariablePatternsForRegexp(
    expandVariableCharacters(getVariable("ab")),
    normalizeMode,
    replaceSpacesWith,
    matchEndMode
  );
  const control = buildVariablePatternsForRegexp(
    expandVariableCharacters(getVariable("match_end_split_control")),
    normalizeMode,
    replaceSpacesWith,
    matchEndMode
  );
  const final = buildVariablePatternsForRegexp(
    expandVariableCharacters(getVariable("match_end_split_final")),
    normalizeMode,
    replaceSpacesWith,
    matchEndMode
  );
  const parts = [];
  if (counterSuffix) {
    const counters = [counterSuffix, markedPart].filter(Boolean).join("|");
    const following = [nextPattern, ff].filter(Boolean).join("|");
    const tail = following ? `(?:[\\s*]*(?:${following})(?:[\\s*]*\\.)?)?` : "";
    parts.push(`\\d[\\s*]*(?:${counters})${tail}`);
  }
  if (title) parts.push(`\\d\\W*(?:${title})`);
  if (nextPattern) {
    parts.push(`\\d\\W*(?:${nextPattern})(?:[\\s*]*\\.)?`);
  }
  if (ff) parts.push(`\\d\\W*(?:${ff})(?:[\\s*]*\\.)?`);
  if (ab) parts.push(`\\d[\\s*]*(?:${ab})`);
  parts.push(control, final);
  return parts.join("|");
}
function buildBookRegexpFromPattern(patternString) {
  const beforeChars = getOptionRegexp("before_book_allowed_characters");
  const afterChars = getOptionRegexp("after_book_allowed_characters");
  const beforeEveryBook = getOptionRegexp("before_every_book");
  const afterEveryBook = getOptionRegexp("after_every_book");
  const regexPattern = `(?:^|(?<=${beforeChars}))${beforeEveryBook}(${patternString})${afterEveryBook}(?:(?=${afterChars})|$)`;
  return new RegExp(regexPattern, "giu");
}
function buildOrdinalPsalmsRegexp(ordinals) {
  let texts = [];
  let betweenRegexp = "\\s+";
  const ordinalSpecs = [];
  let defaultAfter = [];
  let allowRange = false;
  for (const item of ordinals) {
    if (!isRecord3(item)) continue;
    if (item.range === true) allowRange = true;
    const textsRaw = item.texts;
    if (Array.isArray(textsRaw)) {
      texts = textsRaw.map((text) => String(text));
    }
    const between = item.between;
    if (isRecord3(between) && typeof between.regexp === "string") {
      betweenRegexp = between.regexp;
    }
    const afterRaw = item.after;
    if (afterRaw != null) {
      const after = (Array.isArray(afterRaw) ? afterRaw : [afterRaw]).map((v) => String(v));
      const numbersRaw = item.numbers;
      if (numbersRaw != null) {
        const numbers = (Array.isArray(numbersRaw) ? numbersRaw : [numbersRaw]).map((v) => Number(v));
        ordinalSpecs.push({ numbers, after });
      } else {
        defaultAfter = after;
      }
    }
  }
  if (!texts.length || ordinalSpecs.length === 0 && defaultAfter.length === 0) return null;
  const numberSuffixes = /* @__PURE__ */ new Map();
  for (const spec of ordinalSpecs) {
    for (const num of spec.numbers) {
      numberSuffixes.set(num, spec.after);
    }
  }
  const digitRules = /* @__PURE__ */ new Map();
  for (const spec of ordinalSpecs) {
    const digits = new Set(spec.numbers.map((num) => Math.abs(num) % 10));
    if (digits.size !== 1) continue;
    const [digit] = digits;
    if (digit !== 1 && digit !== 2 && digit !== 3) continue;
    const teen = digit === 1 ? 11 : digit === 2 ? 12 : 13;
    if (spec.numbers.includes(teen)) continue;
    if (!digitRules.has(digit)) {
      digitRules.set(digit, spec.after);
    }
  }
  const ordinalStrings = [];
  for (let i = 1; i <= 151; i += 1) {
    let suffixes = numberSuffixes.get(i);
    if (!suffixes) {
      const mod100 = i % 100;
      const isTeen = mod100 === 11 || mod100 === 12 || mod100 === 13;
      const digitRule = !isTeen ? digitRules.get(i % 10) : void 0;
      suffixes = digitRule ?? defaultAfter;
    }
    if (!suffixes || suffixes.length === 0) continue;
    for (const suffix of suffixes) {
      ordinalStrings.push(`${i} ${suffix}`);
    }
  }
  if (ordinalStrings.length === 0) return null;
  const ordinalPattern = buildRecursive(ordinalStrings, 1, normalizeMode, replaceSpacesWith);
  const textPattern = buildRecursive(texts, 1, normalizeMode, replaceSpacesWith);
  const start = allowRange ? "(?<!\\d)(?:\\d{1,3}\\s*[-–—]\\s*)?" : "";
  const patternString = `${start}${ordinalPattern}${betweenRegexp}${textPattern}`;
  return buildBookRegexpFromPattern(patternString);
}
function buildPassageComponentsPattern() {
  const parts = [];
  const add = (pattern) => {
    if (pattern) parts.push(pattern);
  };
  add(buildVariablePatternsForRegexp(
    expandVariableCharacters(getVariable("chapter")),
    normalizeMode,
    replaceSpacesWith,
    trailingDotsMode
  ));
  add(buildVariablePatternsForRegexp(
    expandVariableCharacters(getVariable("verse")),
    normalizeMode,
    replaceSpacesWith,
    trailingDotsMode
  ));
  add(buildVariablePatternsForRegexp(
    expandVariableCharacters(getVariable("ff")),
    normalizeMode,
    replaceSpacesWith,
    trailingDotsMode
  ));
  add(counterSuffix);
  add(markedPart);
  if (nextPattern) {
    add(nextPattern);
  }
  add(buildVariablePatternsForRegexp(
    expandVariableCharacters(getVariable("and")),
    normalizeMode,
    replaceSpacesWith,
    trailingDotsMode
  ));
  add(buildVariablePatternsForRegexp(
    expandVariableCharacters(getVariable("to")),
    normalizeMode,
    replaceSpacesWith,
    trailingDotsMode
  ));
  if (parts.length === 0) return "";
  return `(?:${parts.join("|")})`;
}
function buildEscapedPassagePattern() {
  const prePassageAllowed = getOptionRegexp("before_passage_allowed_characters");
  const validCharacters = getOptionRegexp("after_book_allowed_characters");
  const title = buildVariablePattern(
    expandVariableCharacters(getVariable("title")),
    normalizeMode,
    replaceSpacesWith,
    trailingDotsMode
  );
  const ab = buildVariablePatternsForRegexp(
    expandVariableCharacters(getVariable("ab")),
    normalizeMode,
    replaceSpacesWith,
    trailingDotsMode
  );
  const passageComponents = buildPassageComponentsPattern();
  const pattern = String.raw`
	(?:^|${prePassageAllowed})
		(
			(?:
				  (?: ch (?: apters? | a?pts?\.? | a?p?s?\.? )? \s*
					\d+ \s* (?: [\u2013\u2014\-] | through | thru | to) \s* \d+ \s*
					(?: from | of | in ) (?: \s+ the \s+ book \s+ of )?\s* )
				| (?: ch (?: apters? | a?pts?\.? | a?p?s?\.? )? \s*
					\d+ \s*
					(?: from | of | in ) (?: \s+ the \s+ book \s+ of )?\s* )
				| (?: \d+ (?: th | nd | st ) \s*
					ch (?: apter | a?pt\.? | a?p?\.? )? \s*
					(?: from | of | in ) (?: \s+ the \s+ book \s+ of )? \s* )
			)?
			\x1f(\d+)(?:/\d+)?\x1f
				(?:
				    /\d+\x1f
				  | ${validCharacters}
				  | ${title} (?![a-z])
				  | ${passageComponents}
				  | ${ab} (?!\w)
				  | $
				 )+
		)
	`.replace(/\s+/g, "");
  return decodeAsciiHex(pattern);
}
var ordinalPatterns = grammarSources.map((source) => buildOrdinalPsalmsRegexp(source.ordinals)).filter((pattern) => pattern !== null);
var firstPattern = decodeAsciiHex(buildVariablePattern(
  expandVariableCharacters(getVariable("first")),
  normalizeMode,
  replaceSpacesWith,
  trailingDotsMode
));
var secondPattern = decodeAsciiHex(buildVariablePattern(
  expandVariableCharacters(getVariable("second")),
  normalizeMode,
  replaceSpacesWith,
  trailingDotsMode
));
var thirdPattern = decodeAsciiHex(buildVariablePattern(
  expandVariableCharacters(getVariable("third")),
  normalizeMode,
  replaceSpacesWith,
  trailingDotsMode
));
var andPattern = decodeAsciiHex(buildVariablePattern(
  expandVariableCharacters(getVariable("and")),
  normalizeMode,
  replaceSpacesWith,
  trailingDotsMode
));
var toPatternRegexp = decodeAsciiHex(buildVariablePattern(
  expandVariableCharacters(getVariable("to")),
  normalizeMode,
  replaceSpacesWith,
  trailingDotsMode
));
var regexClass = {
  languages: profile ? combinedPrefixes : langs,
  translations: translationsRegexps,
  first: unicodeAwareRegExp(`${firstPattern}`),
  second: unicodeAwareRegExp(`${secondPattern}`),
  third: unicodeAwareRegExp(`${thirdPattern}`),
  range_and: unicodeAwareRegExp(
    `(?:[&\\u2013\\u2014-]|${andPattern || disabledToken}|${toPatternRegexp || disabledToken})`
  ),
  range_only: unicodeAwareRegExp(
    `(?:[\\u2013\\u2014-]|${toPatternRegexp || disabledToken})`
  ),
  match_end_split: unicodeAwareRegExp(decodeAsciiHex(buildMatchEndSplitPattern()), "gi"),
  control: /[\x1e\x1f]/g,
  escaped_passage: unicodeAwareRegExp(buildEscapedPassagePattern(), "giu"),
  pre_book: buildPreBook(getOptionRegexp("before_book_allowed_characters")),
  pre_number_book: buildPreNumberBook(getOptionRegexp("before_book_allowed_characters")),
  post_book: buildPostBook(getOptionRegexp("after_book_allowed_characters")),
  all_books: [
    {
      osis: ["Ps"],
      testament: "a",
      extra: "2",
      regexp: /\b(Ps151)(?=\.1\b)/g
    },
    ...(() => {
      const ordered = [];
      let addedOrdinals = false;
      for (const book of bookRegexps) {
        const osis = Array.isArray(book.osis) ? book.osis : [book.osis];
        if (osis.length === 1 && osis[0] === "Ps") {
          for (const psOrdinalRegexp of addedOrdinals ? [] : ordinalPatterns) {
            ordered.push({
              osis: ["Ps"],
              testament: "oa",
              testament_books: { Ps: "oa" },
              extra: "1",
              regexp: psOrdinalRegexp
            });
          }
          addedOrdinals = true;
          ordered.push({
            osis: ["Ps"],
            testament: "oa",
            testament_books: { Ps: "oa" },
            ...book.prefix_group !== void 0 && { prefix_group: book.prefix_group },
            regexp: book.regexp
          });
          continue;
        }
        ordered.push(book);
      }
      return ordered;
    })()
  ]
};
function expandTrailingDotVariants2(variable) {
  if (!variable || variable.length === 0) return variable;
  const items = normalizeVariableItems2(variable);
  const out = [];
  for (const item of items) {
    out.push(item);
    if (item.text) {
      const value = String(item.text);
      if (value.endsWith(".")) {
        out.push({ ...item, text: value.slice(0, -1) });
      }
    }
  }
  return out;
}
function stripRegexpAfter(variable) {
  if (!variable || variable.length === 0) return variable;
  return normalizeVariableItems2(variable).map((item) => {
    const { regexp_after, ...rest } = item;
    return rest;
  });
}
function buildGrammarPattern(variable, includeTrailingDotVariants = false, includeRegexpAfter = true) {
  let normalized = variable;
  if (includeTrailingDotVariants) {
    normalized = expandTrailingDotVariants2(normalized);
  }
  if (!includeRegexpAfter) {
    normalized = stripRegexpAfter(normalized);
  }
  return buildVariablePatternsForRegexp(
    expandVariableCharacters(normalized),
    normalizeMode,
    grammarSpaces,
    trailingDotsMode
  );
}
function decodeAsciiHex(pattern) {
  return pattern.replace(/\\x([0-9a-fA-F]{2})/g, (match, hex) => {
    const code = Number.parseInt(hex, 16);
    const isDigit = code >= 48 && code <= 57;
    const isUpper = code >= 65 && code <= 90;
    const isLower = code >= 97 && code <= 122;
    if (isDigit || isUpper || isLower) {
      return String.fromCharCode(code);
    }
    return match;
  });
}
var andPatternBase = decodeAsciiHex(buildGrammarPattern(getVariable("and"), true));
var andPatternWithAmp = andPatternBase ? `(?:${andPatternBase}|&)` : "&";
var chapterPattern = decodeAsciiHex(buildGrammarPattern(getVariable("chapter"), true) || fallback("chapter"));
var versePattern = decodeAsciiHex(buildGrammarPattern(getVariable("verse"), true) || fallback("verse"));
var ffPattern = decodeAsciiHex(buildGrammarPattern(getVariable("ff")) || fallback("ff"));
var titlePattern = decodeAsciiHex(buildGrammarPattern(getVariable("title")) || fallback("title"));
var toPattern = decodeAsciiHex(buildGrammarPattern(getVariable("to")) || fallback("-"));
var nextPatternGrammar = nextVariable.length > 0 ? decodeAsciiHex(buildGrammarPattern(nextVariable)) : disabledToken;
var partBoundary = verseSuffix ? `(?:(?=${verseSuffix})|(?!\\p{L}))` : "(?!\\p{L})";
var grammarOptions = {
  ...numberPrefix ? { number_prefix: unicodeAwareRegExp(`^[${numberPrefix}](?=[\\s*]*\\d)[\\s*]*`, "u") } : {},
  ...chapterSuffix ? { chapter_suffix: unicodeAwareRegExp(`^[\\s*]*(?:${chapterSuffix})`, "iu") } : {},
  ...psalmSuffix ? { psalm_suffix: unicodeAwareRegExp(`^(?:${psalmSuffix})`, "iu") } : {},
  ...verseSuffix ? { verse_suffix: unicodeAwareRegExp(`^[\\s*]*(?:${verseSuffix})`, "iu") } : {},
  ab: unicodeAwareRegExp(`^(?:${abPatternRaw})${partBoundary}`, "iu"),
  and: unicodeAwareRegExp(`^(?:${andPatternWithAmp})`, "i"),
  c_explicit: unicodeAwareRegExp(`^[\\s*]*(?:${chapterPattern})[\\s*]*`, "i"),
  c_sep_eu: /^\x1f\x1f\x1f/i,
  c_sep_us: /^\x1f\x1f\x1f/i,
  cv_sep_weak: /^(?:[\s*]*["'][\s*]*|[\s*])+/i,
  cv_sep_eu: /^[\s*]*,+[\s*]*/i,
  cv_sep_us: extraCvSeparatorsClass ? unicodeAwareRegExp(`^[\\s*]*(?:[:${extraCvSeparatorsClass}]+|\\.(?!\\s*\\.\\s*\\.))[\\s*]*`, "i") : /^[\s*]*(?::+|\.(?!\s*\.\s*\.))[\s*]*/i,
  ff: unicodeAwareRegExp(`^[\\s*]*(?:${ffPattern})(?![\\p{L}\\p{N}])(?:\\.(?!\\s*\\.))?`, "iu"),
  in_book_of: /^[\s*]*(?:from|of|in)[\s*]*(?:the[\s*]*book[\s*]*of[\s*]*)?/i,
  next: unicodeAwareRegExp(`^(?:${nextPatternGrammar})`, "i"),
  ordinal: /^(?:th|st|nd|rd)/i,
  range: unicodeAwareRegExp(`^[\\s*]*(?:[\\-–—]|${toPattern})+[\\s*]*`, "i"),
  sequence_eu: unicodeAwareRegExp(
    `^(?:[;/:&\\-–—~\\s*]|\\.(?!\\s*\\.\\s*\\.)${andPatternBase ? `|${andPatternBase}` : ""})+`,
    "i"
  ),
  sequence_us: unicodeAwareRegExp(
    `^(?:[,;/:&\\-–—~\\s*]|\\.(?!\\s*\\.\\s*\\.)${andPatternBase ? `|${andPatternBase}` : ""})+`,
    "i"
  ),
  space: /^[\s*]+/,
  title: unicodeAwareRegExp(`^[\\s*]*(?:${titlePattern})(?!\\p{L})[\\s*]*`, "iu"),
  v_explicit: unicodeAwareRegExp(`^[\\s*]*(?:${versePattern})[\\s*]*(?!\\p{L})`, "iu")
};
function formatValue(value, indentLevel = 0) {
  const indent = "  ".repeat(indentLevel);
  const nextIndent = "  ".repeat(indentLevel + 1);
  if (value instanceof RegExp) {
    return value.toString();
  }
  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    const items = value.map((item) => formatValue(item, indentLevel + 1));
    if (items.every((item) => !item.includes("\n"))) {
      return `[${items.join(", ")}]`;
    }
    return `[
${nextIndent}${items.join(`,
${nextIndent}`)}
${indent}]`;
  }
  if (typeof value === "object" && value !== null) {
    if (value.prefix_group !== void 0 && value.regexp instanceof RegExp) {
      const { regexp, ...book } = value;
      return `lazyBook(${formatValue(book, indentLevel)}, ${JSON.stringify(regexp.source)}, "${regexp.flags}")`;
    }
    const entries = Object.entries(value);
    if (entries.length === 0) return "{}";
    const lines = entries.map(([key, val]) => {
      const safeKey = /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(key) ? key : JSON.stringify(key);
      return `${nextIndent}${safeKey}: ${formatValue(val, indentLevel + 1)}`;
    });
    if (entries.length <= 2 && lines.every((line) => !line.includes("\n"))) {
      const inlineLines = lines.map((line) => line.trim());
      return `{ ${inlineLines.join(", ")} }`;
    }
    return `{
${lines.join(",\n")}
${indent}}`;
  }
  if (typeof value === "string") {
    return JSON.stringify(value);
  }
  return String(value);
}
function formatClass(className, props, postInitLines = [], methods = "") {
  const lines = [];
  lines.push(`var ${className} = class {`);
  lines.push("  constructor() {");
  for (const [key, value] of Object.entries(props)) {
    const formatted = formatValue(value, 2);
    const formattedLines = formatted.split("\n");
    if (formattedLines.length === 1) {
      lines.push(`    this.${key} = ${formattedLines[0]};`);
    } else {
      lines.push(`    this.${key} = ${formattedLines[0]}`);
      for (let i = 1; i < formattedLines.length; i++) {
        lines.push(`    ${formattedLines[i]}`);
      }
      lines[lines.length - 1] = `${lines[lines.length - 1]};`;
    }
  }
  for (const line of postInitLines) {
    lines.push(`    ${line}`);
  }
  lines.push("  }");
  if (methods) lines.push(methods);
  lines.push("};");
  return lines.join("\n");
}
var indexed = prefixIndex && bookRegexps.some((book) => book.prefix_group !== void 0);
var lazyBookOutput = indexed ? `const bookPrefixes = ${JSON.stringify(prefixIndex.lookup)};

function lazyBook(book, source, flags) {
  return Object.defineProperty(book, "regexp", {
    enumerable: true, configurable: true,
    get() {
      const value = new RegExp(source, flags);
      Object.defineProperty(this, "regexp", { value, writable: true });
      return value;
    }
  });
}
` : "";
var candidateMethod = indexed ? String.raw`  // Scan every offset for prefixes, including short names like "Jn".
  // Fold case and remove spaces just as the builder does ("1 John" -> "1JOH").
  // A hit only selects patterns to try. The original regexps still decide
  // case, spacing, boundaries and precedence on the unmodified input.
  book_candidates(text) {
    const found = new Set();
    const compact = text.replace(/\s+/gu, "").toLowerCase().toUpperCase();
    for (let i = 0; i < compact.length; i++) {
      for (let n = 1; n <= ${BookPrefixIndex.width} && i + n <= compact.length; n++) {
        const groups = bookPrefixes[compact.slice(i, i + n)];
        if (typeof groups === "number") found.add(groups);
        else if (Array.isArray(groups)) for (const group of groups) found.add(group);
      }
    }
    return found;
  }` : "";
var regexpsClassOutput = lazyBookOutput + formatClass("bcv_regexps", {
  books: [],
  ...regexClass
}, [], candidateMethod);
var translationsClassOutput = formatClass("bcv_translations", translationsClass, [
  "this.systems.current = structuredClone(this.systems.default);"
]);
var grammarOptionsOutput = `var bcv_grammar_options_default = ${formatValue(grammarOptions, 0)};
`;
var bundleOutput = `var regexps = bcv_regexps;
var translations = bcv_translations;
var grammar_options = bcv_grammar_options_default;
export {
  grammar_options,
  regexps,
  translations
};`;
var outputNormalizeWhitespace = (value) => value.replace(/\s+/gu, " ").trim();
var normalizeComposed = (value) => value.normalize("NFC");
var crossNames = /* @__PURE__ */ new Set();
var bookVariants = processedBooks.map((book) => {
  const seen = buildArgs.cross ? crossNames : /* @__PURE__ */ new Set();
  const texts = [];
  for (const item of book.texts) {
    const base = outputNormalizeWhitespace(normalizeComposed(String(item.text)));
    if (seen.has(base)) continue;
    seen.add(base);
    texts.push(base);
  }
  return {
    osis: book.osis,
    texts
  };
}).filter((book) => book.texts.length > 0);
var yamlOutput = YAML3.stringify(bookVariants, { lineWidth: 0 });
var outputLang = buildArgs.outputLang;
var outputFileBase = langCodeToFileBase(outputLang);
var conflictOutput = buildArgs.cross && !profile ? `
export const token_conflicts = ${JSON.stringify(tokenConflicts)};` : "";
var jsOutput = `${regexpsClassOutput}

${translationsClassOutput}

${grammarOptionsOutput}${bundleOutput}${conflictOutput}`;
if (buildArgs.cross || buildArgs.core) {
  const core = buildArgs.core ? resolve(buildArgs.core) : "bible-passage-reference-parser/esm/bcv_parser.js";
  const parser = `
import { bcv_parser as BaseParser } from ${JSON.stringify(core)};
class bcv_parser extends BaseParser {
	constructor() { super({ regexps, translations, grammar_options }); }
}
export { bcv_parser, bcv_parser as default };`;
  await build({
    stdin: { contents: jsOutput + parser, resolveDir: __dirname, sourcefile: outputFileBase + ".js" },
    bundle: true,
    format: "esm",
    target: "es2022",
    charset: "utf8",
    minifyWhitespace: true,
    outfile: resolve(__dirname, "../dist", outputFileBase + ".mjs")
  });
  console.log(`Built dist/${outputFileBase}.mjs (${langs.join(", ")}, conflicts: ${buildArgs.conflicts})`);
}
await mkdir(namesDir, { recursive: true });
await mkdir(langOutputDir, { recursive: true });
await writeFile(resolve(namesDir, `${outputFileBase}.yaml`), yamlOutput, "utf8");
await writeFile(resolve(langOutputDir, `${outputFileBase}.js`), jsOutput, "utf8");
