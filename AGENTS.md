# Using Bible Passage Reference Parser Languages

## Load one language

Install `bible-passage-reference-parser` 4.1.0 or later and `bible-passage-reference-parser-languages`. The loader takes a lowercase ISO 639-3 code such as `spa` for Spanish and returns a language module for the parser.

```js
import { bcv_parser } from "bible-passage-reference-parser/esm/bcv_parser.js";
import loadLanguage from "bible-passage-reference-parser-languages";

const parser = new bcv_parser(await loadLanguage("spa"));
parser.parse("Juan 3:16").osis(); // "John.3.16"
```

The parser expects NFC. If you normalize text before parsing, use that same string when slicing matches with `.osis_and_indices()`.

## Combine languages

From a checkout, run `npm install`, then `node bin/build_lang.js spa eng`. The resulting module includes the parser and both languages.

```js
import Parser from "./dist/spa_eng.mjs";

const parser = new Parser();
parser.parse("Juan 3:16, John 3:18").osis(); // "John.3.16,John.3.18"
```

List languages in priority order. The default keeps alternative book readings and selects the first valid one. Use `--conflicts first` to keep only readings from the first language that recognizes a spelling. See [custom parsers](README.md#build-a-custom-parser) for examples and [build options](README.md#build-options) for choosing a parser core.

## Change language data

- Edit [hand-maintained languages](README.md#hand-maintained-languages) directly in `data/`. For generated languages, use `data/overrides/<code>.yaml` so corrections survive regeneration.
- Keep spellings in NFC. Put regression cases in the YAML [`tests` list](README.md#tests). The builder generates `lang/`, `book_names/all/`, and `test/*.spec.js`.
- After changing TypeScript in `src/`, run `sh bin/compile.sh`, `npm run typecheck`, and `npm run test:src`.

Rebuild and test the affected language from the repository root.

```sh
node bin/build_lang.js spa
node bin/build_spec.js spa
node --test test/spa.spec.js
```
