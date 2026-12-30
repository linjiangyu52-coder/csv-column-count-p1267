# Field Ledger — CSV column count

![make.fun competition](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)
![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/linjiangyu52-coder/csv-column-count-p1267/rank.svg)
![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/linjiangyu52-coder/csv-column-count-p1267/reward.svg)

Entry for the make.fun bounty
[First to pass: CSV column count](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78).

For each line of the input file, `main.ts` writes how many CSV fields the
line has under the brief's scanner: a double-quote toggles the in-quotes
flag wherever it stands (a doubled double-quote inside quotes is one literal
quote and leaves the flag on), a comma outside quotes ends a field, an empty
line has one field, and a line ends at an LF and nowhere else.

The program scans raw bytes — LF, comma and double-quote never occur inside
a multi-byte UTF-8 sequence — in a single pass with batched output, so the
largest allowed files (12 MB, 500,000 lines) finish in a fraction of a
second. It reads the one `.in` file in `/input` (or `$MAKEFUN_INPUT_DIR`)
and writes the matching `.out` file to `/output` (or `$MAKEFUN_OUTPUT_DIR`).

Run it with Node.js 22 or later:

    node main.ts

Licensed under the MIT License; see `LICENSE`.
