# Language Data for the Bible Passage Reference Parser

The code in this repository is mostly AI-generated, though the source data is not.

This repository contains the YAML to Javascript build pipeline for [Bible Passage Reference Parser](https://github.com/openbibleinfo/Bible-Passage-Reference-Parser) language data.

## Structure
- `data/_defaults.yaml`: shared defaults for variables/options.
- `data/*.yaml`: per-language data (ISO 639-3 codes like `eng`, `zho`).
- `data/overrides/*.yaml`: optional hand-maintained changes applied on top of a language file when it is built.
- `translation_systems/*.yaml`: versification systems and translation aliases.
- `src/`: TypeScript source for building language output.
- `bin/compile.sh`: bundles TypeScript CLI tools in `src/` to `bin/*.js`.
- `bin/build_spec.js`: builds localized-book tests from `book_names/all/`.
- `bin/build_all_langs.js`: builds all languages in parallel and runs specs for each language.
- `lang/`: generated output files (optional; regenerate as needed).
- `book_names/all/`: generated book-name lists used to build tests.
- `book_names/preferred/`: preferred display names (default + optional translation overrides).
- `test/`: generated localized-book specs.

## Quick start

Use Node.js 24 or later for development and version 4.1.0 or later of `bible-passage-reference-parser`. The tests use the built-in Node.js test runner.
```
npm install
sh bin/compile.sh
npm run build -- eng
```

## Build a custom parser

Pass ISO 639-3 codes in priority order, separated by spaces or commas.

```sh
node bin/build_lang.js spa eng
```

This creates a standalone ES module in `dist/spa_eng.mjs`. Copy that file into a browser or Node project. It contains the parser core and language data.

```js
import Parser from "./dist/spa_eng.mjs";
const parser = new Parser();
parser.parse("Juan 3:16, John 3:18").osis(); // "John.3.16,John.3.18"
parser.parse("So 1:1").osis(); // "Zeph.1.1"
parser.parse("So 4:1").osis(); // "Song.4.1"
```

Spanish uses `So` for Zephaniah and English uses it for Song of Songs. The default `--conflicts all` keeps the distinct book readings in language order. The parser picks the first valid reading. Since Zephaniah has only three chapters, the second example with `So` falls back to Song of Songs. Reversing the language order gives Song of Songs priority. Other readings are available in the usual `alternates` field in `parsed_entities()`.

Use `--conflicts first` to keep only the readings from the first language that recognizes each name. A name with multiple readings in that language retains all of them. With the following build, `So 4:1` has no valid reading.

```sh
node bin/build_lang.js spa,eng --conflicts first --out bilingual
node bin/build_spec.js bilingual
node --test test/bilingual.spec.js
```

### Conflicting words and abbreviations

The parser shares the selected languages' vocabulary across the input. A Spanish book can take English `ff`, for example. When a spelling has incompatible uses in different languages, the first language defining it wins at build time. The order applies to grammar tokens, book abbreviations and translation codes. The `--conflicts` setting controls only multiple book readings. Within a single language the parser retains its existing rules.

| Language order | Input | OSIS |
| --- | --- | --- |
| `eng deu` | `John 3:16f` | `John.3.16-John.3.36` |
| `deu eng` | `John 3:16f` | `John.3.16-John.3.17` |
| Either order | `John 3:16ff` | `John.3.16-John.3.36` |

An earlier grammar token can displace a later book abbreviation. For example, with Italian first, `ss` means “and following”. With English first, `SS` is Song of Songs. Inspect the `token_conflicts` export in either combined module for these decisions.

```js
import { token_conflicts } from "./dist/spa_eng.mjs";
console.table(token_conflicts);
```

Each entry identifies the spelling, the definition kept and the definition ignored. A label such as `deu:next` gives the ISO code and token type. Each language's vocabulary includes its defaults. Ordinary book alternatives appear in the parser's results. Literal spellings are compared case-insensitively after normalization. Regular expressions can only be compared for identical pattern text.

### Build options

- The builder also writes `lang/bilingual.js` for use with an existing core and `book_names/all/bilingual.yaml` for test generation. A single code keeps the normal single-language build. The `--core` option also enables a standalone bundle for a single language.
- The standalone bundle uses the installed parser by default. Pass `--core path/to/esm/bcv_parser.js` to select another build. Version 4.1.0 adds support for number markers such as Korean `편` and `절`.
- The builder combines book names, grammar tokens, ordinal Psalm rules and translations. Matching is case-insensitive by default and a longer name such as `1 John` takes precedence over an embedded name. Shared translation codes use the first language's definition. Punctuation strategy and other parser-wide settings apply to the whole input.
- Duplicate ISO codes are ignored after the first occurrence. The default output name joins the codes with underscores. If that exceeds 30 characters (eight or more distinct languages), the builder uses the first code, the language count and a 16-character hash of the ordered list. Use `--out` or `-o` to choose a base name containing letters, digits or underscores. The builder preserves its length. Filesystem limits apply to the complete filename, including the extension. Three-character names are reserved for language modules.
- The earlier `--cross` syntax keeps its original first-language priority by default. `--merge-mode smart` selects `all` and `--merge-mode append` selects `first`. A list of languages without flags now builds a combined module and preserves the individual modules.

### Book name prefixes

All multilingual builds include a book name prefix index by default, including lists of ISO codes and the `full` and `ascii` presets. Single-language builds omit it by default. Use `--book-prefixes` with any language to opt in, or `--no-book-prefixes` to omit the index from a combined build.

```sh
node bin/build_lang.js fra --book-prefixes --out fra_indexed
node bin/build_lang.js spa eng --no-book-prefixes --out bilingual_small
```

The index increases the size of the language module. It can speed up parsing by letting the core skip most book patterns, especially when many languages share a parser. To compare builds, use the same input and a core that supports the index.

The builder records up to four UTF-16 code units from the start of each spelling after removing whitespace and folding case. For example, `1 John` contributes `1JOH`, and `Jn` contributes `JN`. The language module stores each prefix once in a lookup object shared by all parser instances. A prefix can select several groups of patterns.

The parser calls the module's `book_candidates()` once per input to find matching groups. It then checks the selected regular expressions in their original order. Patterns without a group, including ordinal Psalms and books added with `add_books()`, remain eligible on every parse. Filtering by testament or inserting a book leaves the lookup intact.

### Rebuild the combined parsers

```sh
node bin/build_lang.js --cross full
node bin/build_lang.js --cross ascii
```

These presets use the same 50 languages as the original combined parsers, including Wolaytta and excluding Turkish. The book names come from current language data. English takes priority, followed by the preset language order and a small set of explicit abbreviation choices. Both presets retain the original language prefixes in `regexps.languages`.

`full` combines local passage vocabulary, number markers and translation codes. `ascii` uses English passage vocabulary and translation codes and filters book names after expanding spelling variants. It allows ASCII and General Punctuation (U+2000–U+206F). For a different language order, pass ISO codes directly.

## Other commands

Load a language module programmatically:
```js
import load_language_code from "bible-passage-reference-parser-languages";
const lang = await load_language_code("eng");
// Reserved Windows code example:
const con = await load_language_code("con");
```

Generate specs:
```
node bin/build_spec.js        # all languages
node bin/build_spec.js eng    # single language
node --test test/eng.spec.js  # run the generated tests
npm run test:src              # test the build tools
```
Build all languages separately:
```sh
node bin/build_all_langs.js          # parallel build + specs + tests
node bin/build_all_langs.js -j 4     # set worker count
node bin/build_all_langs.js --test-only   # skip lang rebuild, build specs + run tests
```

## Output format

The build outputs three JS classes:
- `bcv_regexps`
- `bcv_translations`
- `bcv_grammar_options_default`

The output matches the expected format in Bible-Passage-Reference-Parser.

## Creating a new language YAML

1) Pick an existing language as a starting point (for example `data/eng.yaml`) and copy it to a new ISO 639-3 code, like `data/isl.yaml`.
2) Update the language file contents:
   - `variables`: text tokens and patterns used by the parser (titles, next, ff, etc.).
   - `options`: language-specific parsing options; any missing options fall back to `data/_defaults.yaml`.
   - `books`: list of Bible book names/abbreviations and regex-related data for the language.
   - `ordinals` and `translations` are optional; include them if needed for the language.
3) Build and verify:
```
sh bin/compile.sh
node bin/build_lang.js isl
```

Notes for new languages:
- In a combined build the first language supplies defaults for parser-wide options. Each language contributes its own book spellings, boundaries and tokens.
- `data/_defaults.yaml` provides required defaults for `variables` and `options`, so you only need to override what differs.

## YAML structure (`data/*.yaml`)

### variables

Languages with markers after numbers can set `chapter_suffix`, `psalm_suffix` and `verse_suffix`. Each is a list of strings or regexp entries. The Psalm suffix applies only to `Ps` and must immediately follow the number by default. Chinese uses a spaced `篇` for a Psalm title. To allow spaces before a Psalm suffix, include them in the pattern as in Korean. Keep `chapter` and `verse` for markers before a number.

For example, Korean `시편 23편 1절` uses a Psalm marker after 23 and a verse marker after 1. The same language uses a different chapter marker in `요한복음 3장 16절`.


Used to build the core grammar and separator patterns. Values can be:
- simple strings: `- "cap."`
- objects for fine control:
  - `text`: string value
  - `regexp`: raw regex (no escaping)
  - `regexp_after`: appended raw regex after the text/regexp
  - `normalize: none` to skip combining-character normalization for that item

Example:
```yaml
variables:
  and:
    - text: a
      regexp_after: (?!\p{L})
    - vedi
  to:
    - "-"
    - "a"
```

### options

Common options (see `data/_defaults.yaml` for full list):
- `normalize`: `combining_characters` (default) or `none`
- `trailing_dots_in_variables`: `optional` or `as_is`
- `expand_characters`: array of `{ character, expand: [ ... ] }` to allow alternates anywhere that character appears in book names or variables. Example:
  ```yaml
  expand_characters:
    - character: "'"
      expand: ["'", "’"]
  ```
- `replace_characters_with`: `{ regexp, replacement }` (default converts spaces to `\s*`)
- `before_book_allowed_characters`, `after_book_allowed_characters`: regex character classes used to enforce valid boundaries before/after a matched book name.
- `before_passage_allowed_characters`: regex character class allowed immediately before a whole passage. The default excludes letters and numbers; languages written without spaces between words (see zho.yaml) can loosen it so that a reference can directly follow another word.
- `number_prefix` accepts a string of individual prefix characters such as `第` or `제` before chapter or verse numbers.
- `extra_chapter_verse_separators`: string of extra characters, beyond `:` and `.`, allowed between a chapter and a verse (default: none). CJK languages use it for the full-width colon. The characters are also added to `after_book_allowed_characters`.
- `before_every_book`, `after_every_book`: regex patterns inserted immediately before/after every book match. Use these to add language-specific required prefixes/suffixes around **all** books (rare). These are applied in addition to the before/after allowed character boundaries.
- `join_before`, `join_after`: default join strings used when expanding `before`/`after` book patterns (for example the default space between an ordinal and the book name). Override to control whether the joiner is a space, empty string, punctuation, etc.

### books

Each entry declares OSIS code(s) and the localized texts. Forms:
- `osis: "Gen"` or `osis: ["Jonah","Job"]`
- `osis` objects with `before`, `after`, `join` for numbered books:
  ```yaml
  - osis:
      - osis: 1Sam
        before: *first
      - osis: 2Sam
        before: *second
    texts:
      - Samuel
  ```
- `texts` can be strings or objects with `text` and optional `normalize: none`, which prevents diacritics and spacing from changing.

### ordinals

Defines ordinal suffixes and optional Psalm handling:
```yaml
ordinals:
  - after: ["st"]
    numbers: [1, 21, 31]
  - after: ["nd"]
    numbers: [2, 22, 32]
  - between:
      regexp: \s*
    texts: ["Psalm"]
```

Set `range: true` on an ordinal entry to accept a range with one suffix after the second number, as in Hungarian `22–23. zsoltár`.

## book_names/all

`node bin/build_lang.js <lang>` writes `book_names/all/<lang>.yaml`, which is a normalized list of book texts used by `bin/build_spec.js`.
The names file collapses whitespace to single spaces and normalizes to NFC. Combined builds include spelling variants used to resolve cross-language conflicts. Generated book tests check the first candidate and the full matched span for every supported name in that file.

The legacy tags `amf`, `ckw`, `dop`, `mvc`, `mvj`, `nds`, `ppl`, `que`, `qut` and `tmz` use older display lists. Coverage varies by translation. Some lists use Spanish book names or OSIS identifiers as fallbacks.

## book_names/preferred

`book_names/preferred/<lang>.yaml` documents preferred book names for display and UI. Each file has:
- `default`: preferred names by OSIS code.
- `translations` (optional): overrides by lowercase translation abbreviation.

Use a qualified abbreviation when translations share a name. A missing field inherits the default independently of the other fields.

Example (`book_names/preferred/eng.yaml`):
```yaml
default:
  Gen:
    long: Genesis
    short: Gen
    shorter: Ge
  Ps:
    long: Psalms
    long_single: Psalm
    short: Ps
    shorter: Ps
translations:
  niv:
    Ps:
      short_plural: Pss
    1Sam:
      shorter: 1Sa
```

Keys used in preferred names can include:
- `long`: full name
- `long_single`: singular form (e.g., Psalm vs Psalms)
- `short`: common short form
- `shorter`: shortest form
- `short_plural`: translation-specific plural short form

### tests

Optional per-language tests can be added to `data/<lang>.yaml` (see pol.yaml for an example):
```yaml
tests:
  - text: "Rdz 1:1"
    osis: "Gen.1.1"
  - it: "should handle odd spacing"
    text: "Rdz   1:1"
    osis: "Gen.1.1"
```
`bin/build_spec.js` will emit these into `test/<lang>.spec.js`. Entries with `it` get their own `it(<label>)` block; entries without `it` are grouped under `it("should handle custom tests")`. An entry can also give `indices`, a list with the `[start, end]` position of each reference the text should produce (for example `indices: [[0, 8]]`).

The spec for each language also tests the tokens in `variables` (`to`, `and`, `chapter`, `verse`, `title`, `ff`, `next`) with fixed sample sentences. A sample the built language doesn't pass is left out when the token comes from `data/_defaults.yaml`, since those tokens are English. When the language's own file declares the token, its samples are always written, so a build that breaks the token fails the spec. A token that is also a book abbreviation in another case (Italian `ecc` / `Ecc`) is tested with `case_sensitive: "books"`.

Every book name is tested twice: that `<name> 1:1` gives the right OSIS, and that the position reported for it covers the whole text. The second test catches a name that is only partly matched, which can still give the right OSIS.

### overrides (`data/overrides/<lang>.yaml`)

The npm package contains the resulting language modules. The YAML files are only needed to rebuild them from this repository.

Most `data/<lang>.yaml` files are generated from external book-name data and are replaced wholesale when that data is refreshed, so they shouldn't be edited by hand. Manual changes to such a language go in `data/overrides/<lang>.yaml`, which the build applies on top of the language file:

```yaml
# Drop every entry for these books from the language file (the value must match the entry's `osis` exactly).
remove_books:
  - Ps151
# Extra book entries, added after the language file's own.
books:
  - osis: Gen
    texts:
      - "Gn"
# Merged over the language file's `options` and `variables`, key by key.
options:
  before_every_book:
    regexp: '(?<!\p{L}-)'
# Extra tests, in the same format as `tests` above.
tests:
  - text: "Gn 1:1"
    osis: "Gen.1.1"
```

The optional `ordinals` list replaces the language’s ordinal Psalm rules. See `data/overrides/eus.yaml` for a number before the Psalm title and one suffix shared by the ends of a range.

All keys are optional; any other key is an error, as is a `remove_books` entry that matches nothing.

### Hand-maintained languages

Edit `data/<code>.yaml` directly for these languages. For other existing languages, put corrections in `data/overrides/<code>.yaml` so they survive regeneration.

```text
amf ara bul ceb ces ckw cym dan deu dop
eng fas fin fra grc hat heb hin hrv hun
ind isl ita jav jpn kor lat mar mkd mvc
mvj nds nep nld nor ori pan pol por ppl
que qut ron rus slk som spa sqi srp swa
swe tam tgl tha tmz tur ukr urd vie zho
```

## Notes

- `lang/` can be regenerated at any time; it is not a source of truth.
- Language codes are ISO 639-3 (e.g., `eng`, `zho`).
- Windows-reserved 3-letter basenames (`con`, `prn`, `aux`, `nul`) are stored on disk with a trailing underscore (for example, logical code `con` maps to `con_.yaml` / `con_.js` / `con_.spec.js`).

## Legacy prefixes and ISO 639-3 codes

Use the ISO 639-3 code in the language loader and build commands. The first column lists older parser abbreviations.

| Legacy prefix | ISO 639-3 | English name |
| --- | --- | --- |
| ar | ara | Arabic |
| bg | bul | Bulgarian |
| cs | ces | Czech |
| cy | cym | Welsh |
| da | dan | Danish |
| de | deu | German |
| el | grc | Greek |
| en | eng | English |
| es | spa | Spanish |
| fa | fas | Persian |
| fi | fin | Finnish |
| fr | fra | French |
| he | heb | Hebrew |
| hi | hin | Hindi |
| hr | hrv | Croatian |
| ht | hat | Haitian Creole |
| hu | hun | Hungarian |
| id | ind | Indonesian |
| is | isl | Icelandic |
| it | ita | Italian |
| ja | jpn | Japanese |
| jv | jav | Javanese |
| kn | kan | Kannada |
| ko | kor | Korean |
| la | lat | Latin |
| lg | lug | Ganda |
| mk | mkd | Macedonian |
| mr | mar | Marathi |
| ne | nep | Nepali |
| nl | nld | Dutch |
| no | nor | Norwegian |
| ny | nya | Nyanja |
| or | ori | Odia |
| pa | pan | Punjabi |
| pl | pol | Polish |
| pt | por | Portuguese |
| ro | ron | Romanian |
| ru | rus | Russian |
| sk | slk | Slovak |
| sl | slv | Slovenian |
| so | som | Somali |
| sq | sqi | Albanian |
| sr | srp | Serbian |
| sv | swe | Swedish |
| sw | swa | Swahili |
| ta | tam | Tamil |
| te | tel | Telugu |
| th | tha | Thai |
| tl | tgl | Tagalog |
| tr | tur | Turkish |
| uk | ukr | Ukrainian |
| ur | urd | Urdu |
| vi | vie | Vietnamese |
| yo | yor | Yoruba |
| zh | zho | Chinese |

## Todo

1. Move spec building process into the main build_lang script so that it's a one-step process.
2. Add more translation-specific versification.
3. Improve English translation representation.

## Changelog

December 14, 2026 (0.3.0). Updated more base languages with corrected data.

December 4, 2026 (0.2.0). Fixed language regressions from version 3 of the parser: "and following" in German, Polish, and Czech; a verse number being read as the start of the next book's name; positions for Chinese references in title marks; Greek verse letters; and Czech and Slovak names for Greek Esther. Cleaned up imported book names in 83 languages (zero-width spaces, lookalike letters from the wrong alphabet, and names shared by numbered books). Book names are NFC only. Tests now check the reported position of every book name, always test the tokens a language declares, and run against version 4 of the parser. Added `data/overrides/` for manual changes to generated language files.

February 7, 2026. Add a loader function to handle file renaming for the "con" language so that this repo works on Windows.

January 31, 2026. Rework folder naming and include preferred book names from source data. Add an additional 2,100 languages from YouVersion data.

January 29, 2026. First release.
